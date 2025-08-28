import { Server, Socket } from 'socket.io';
import { PrismaClient } from '@prisma/client';
import { DataPackSchema, MATCH_EVENT_TYPES } from '@proleague/shared';
import { MatchEngine } from '@proleague/sim';

export function setupSocketHandlers(io: Server, prisma: PrismaClient) {
  io.on('connection', (socket: Socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('join_room', async (roomId: string) => {
      try {
        const room = await prisma.room.findUnique({
          where: { id: roomId },
          include: { players: true }
        });

        if (!room) {
          socket.emit('error', 'Room not found');
          return;
        }

        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);

        // Add player to room if not already present
        if (!room.players.some(p => p.id === socket.id)) {
          await prisma.room.update({
            where: { id: roomId },
            data: {
              players: {
                connect: { id: socket.id }
              }
            }
          });
        }

        // Notify other users in the room
        socket.to(roomId).emit('user_joined', socket.id);

        // Send current room state
        const updatedRoom = await prisma.room.findUnique({
          where: { id: roomId },
          include: {
            players: true,
            dataPack: true
          }
        });

        socket.emit('room_state', updatedRoom);
      } catch (error) {
        console.error('Error joining room:', error);
        socket.emit('error', 'Failed to join room');
      }
    });

    socket.on('toggle_ready', async ({ roomId, ready }: { roomId: string; ready: boolean }) => {
      try {
        // Update user's ready status
        await prisma.user.update({
          where: { id: socket.id },
          data: { ready }
        });

        // Notify room of the change
        io.to(roomId).emit('player_ready', { playerId: socket.id, ready });
      } catch (error) {
        console.error('Error toggling ready status:', error);
        socket.emit('error', 'Failed to update ready status');
      }
    });

    socket.on('start_game', async (roomId: string) => {
      try {
        const room = await prisma.room.findUnique({
          where: { id: roomId },
          include: {
            players: true,
            dataPack: true
          }
        });

        if (!room) {
          socket.emit('error', 'Room not found');
          return;
        }

        // Check if all players are ready
        if (room.players.every(p => p.ready)) {
          // Create new universe for the game
          const universe = await prisma.universe.create({
            data: {
              roomId,
              startDate: room.startDate,
              status: 'active'
            }
          });

          // Notify all players to start the game
          io.to(roomId).emit('game_started', universe.id);

          // Update room status
          await prisma.room.update({
            where: { id: roomId },
            data: { status: 'in-progress' }
          });
        } else {
          socket.emit('error', 'Not all players are ready');
        }
      } catch (error) {
        console.error('Error starting game:', error);
        socket.emit('error', 'Failed to start game');
      }
    });

    socket.on('advance_calendar', async ({ roomId, days }: { roomId: string; days: number }) => {
      try {
        const universe = await prisma.universe.findFirst({
          where: { roomId }
        });

        if (!universe) {
          socket.emit('error', 'Universe not found');
          return;
        }

        // Calculate new date
        const newDate = new Date(universe.startDate);
        newDate.setDate(newDate.getDate() + days);

        // Update universe
        await prisma.universe.update({
          where: { id: universe.id },
          data: { startDate: newDate }
        });

        // Notify room of calendar advance
        io.to(roomId).emit('calendar_advanced', {
          newDate: newDate.toISOString(),
          daysAdvanced: days
        });
      } catch (error) {
        console.error('Error advancing calendar:', error);
        socket.emit('error', 'Failed to advance calendar');
      }
    });

    socket.on('simulate_match', async ({ fixtureId }: { fixtureId: string }) => {
      try {
        const fixture = await prisma.fixture.findUnique({
          where: { id: fixtureId },
          include: {
            homeTeam: {
              include: {
                players: true
              }
            },
            awayTeam: {
              include: {
                players: true
              }
            }
          }
        });

        if (!fixture) {
          socket.emit('error', 'Fixture not found');
          return;
        }

        // Initialize match engine
        const matchEngine = new MatchEngine(fixtureId);
        const events = matchEngine.simulate(fixture);

        // Update fixture with results
        await prisma.fixture.update({
          where: { id: fixtureId },
          data: {
            score: [events.filter(e => e.type === MATCH_EVENT_TYPES.GOAL && e.team === 'home').length,
                    events.filter(e => e.type === MATCH_EVENT_TYPES.GOAL && e.team === 'away').length],
            status: 'completed'
          }
        });

        // Notify room of match results
        io.to(fixture.roomId).emit('match_completed', {
          fixtureId,
          events,
          score: [
            events.filter(e => e.type === MATCH_EVENT_TYPES.GOAL && e.team === 'home').length,
            events.filter(e => e.type === MATCH_EVENT_TYPES.GOAL && e.team === 'away').length
          ]
        });
      } catch (error) {
        console.error('Error simulating match:', error);
        socket.emit('error', 'Failed to simulate match');
      }
    });

    socket.on('transfer_request', async (transferData: any) => {
      try {
        // Create new transfer request
        const transfer = await prisma.transfer.create({
          data: {
            playerId: transferData.playerId,
            fromClubId: transferData.fromClubId,
            toClubId: transferData.toClubId,
            type: transferData.type,
            fee: transferData.fee,
            expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
          }
        });

        // Notify both clubs
        io.to(transferData.fromClubId).emit('transfer_offer', transfer);
        io.to(transferData.toClubId).emit('transfer_offer', transfer);
      } catch (error) {
        console.error('Error creating transfer request:', error);
        socket.emit('error', 'Failed to create transfer request');
      }
    });

    socket.on('transfer_response', async ({ transferId, accepted }: { transferId: string; accepted: boolean }) => {
      try {
        const transfer = await prisma.transfer.findUnique({
          where: { id: transferId }
        });

        if (!transfer) {
          socket.emit('error', 'Transfer not found');
          return;
        }

        if (accepted) {
          // Complete the transfer
          await prisma.$transaction([
            prisma.player.update({
              where: { id: transfer.playerId },
              data: {
                clubId: transfer.toClubId,
                contract: {
                  ...transfer.player.contract,
                  salary: transfer.fee / 4 // 4-year contract
                }
              }
            }),
            prisma.transfer.update({
              where: { id: transferId },
              data: { status: 'completed' }
            }),
            prisma.club.update({
              where: { id: transfer.fromClubId },
              data: {
                finances: {
                  ...transfer.fromClub.finances,
                  balance: transfer.fromClub.finances.balance + transfer.fee
                }
              }
            }),
            prisma.club.update({
              where: { id: transfer.toClubId },
              data: {
                finances: {
                  ...transfer.toClub.finances,
                  balance: transfer.toClub.finances.balance - transfer.fee
                }
              }
            })
          ]);

          // Notify both clubs
          io.to(transfer.fromClubId).emit('transfer_completed', transfer);
          io.to(transfer.toClubId).emit('transfer_completed', transfer);
        } else {
          // Reject the transfer
          await prisma.transfer.update({
            where: { id: transferId },
            data: { status: 'rejected' }
          });

          // Notify both clubs
          io.to(transfer.fromClubId).emit('transfer_rejected', transfer);
          io.to(transfer.toClubId).emit('transfer_rejected', transfer);
        }
      } catch (error) {
        console.error('Error processing transfer response:', error);
        socket.emit('error', 'Failed to process transfer response');
      }
    });

    socket.on('scout_player', async ({ playerId, clubId }: { playerId: string; clubId: string }) => {
      try {
        const player = await prisma.player.findUnique({
          where: { id: playerId }
        });

        if (!player) {
          socket.emit('error', 'Player not found');
          return;
        }

        // Create scout report
        const report = await prisma.scoutReport.create({
          data: {
            playerId,
            clubId,
            scoutId: socket.id, // Assuming the scout is the current user
            report: {
              overall: player.attributes.overall,
              potential: player.attributes.potential || player.attributes.overall + 2,
              strengths: Object.entries(player.attributes)
                .filter(([_, value]) => value >= 16)
                .map(([key]) => key),
              weaknesses: Object.entries(player.attributes)
                .filter(([_, value]) => value <= 12)
                .map(([key]) => key),
              workRate: Math.floor(Math.random() * 10) + 1,
              consistency: Math.floor(Math.random() * 10) + 1,
              injuryProneness: Math.floor(Math.random() * 10) + 1,
              notes: "Comprehensive scout report based on recent performances and training sessions."
            }
          }
        });

        // Notify club of new scout report
        io.to(clubId).emit('scout_report', report);
      } catch (error) {
        console.error('Error creating scout report:', error);
        socket.emit('error', 'Failed to create scout report');
      }
    });

    socket.on('schedule_training', async (trainingData: any) => {
      try {
        // Create new training cycle
        const training = await prisma.trainingCycle.create({
          data: {
            clubId: trainingData.clubId,
            type: trainingData.type,
            intensity: trainingData.intensity,
            duration: trainingData.duration,
            players: trainingData.players,
            status: 'scheduled'
          }
        });

        // Notify club of new training session
        io.to(trainingData.clubId).emit('training_scheduled', training);
      } catch (error) {
        console.error('Error scheduling training:', error);
        socket.emit('error', 'Failed to schedule training');
      }
    });

    socket.on('disconnect', async () => {
      console.log(`User disconnected: ${socket.id}`);

      // Find rooms where this user is a player
      const rooms = await prisma.room.findMany({
        where: {
          players: {
            some: {
              id: socket.id
            }
          }
        }
      });

      // Remove user from all rooms
      for (const room of rooms) {
        await prisma.room.update({
          where: { id: room.id },
          data: {
            players: {
              disconnect: { id: socket.id }
            }
          }
        });

        // Notify other users in the room
        io.to(room.id).emit('user_left', socket.id);
      }
    });
  });
}
