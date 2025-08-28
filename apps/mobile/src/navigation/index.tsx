import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import { useGame } from '../context/GameContext';

// Screens
import StartScreen from '../screens/StartScreen';
import DataPackSelect from '../screens/DataPackSelect';
import ProfileSetup from '../screens/ProfileSetup';
import LeagueSelect from '../screens/LeagueSelect';
import ClubSelect from '../screens/ClubSelect';
import UniverseSetup from '../screens/UniverseSetup';
import Dashboard from '../screens/Dashboard';
import Squad from '../screens/Squad';
import Tactics from '../screens/Tactics';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function GameStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dashboard" component={Dashboard} />
      <Stack.Screen name="Squad" component={Squad} />
      <Stack.Screen name="Tactics" component={Tactics} />
    </Stack.Navigator>
  );
}

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Start" component={StartScreen} />
      <Stack.Screen name="DataPackSelect" component={DataPackSelect} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetup} />
      <Stack.Screen name="LeagueSelect" component={LeagueSelect} />
      <Stack.Screen name="ClubSelect" component={ClubSelect} />
      <Stack.Screen name="UniverseSetup" component={UniverseSetup} />
    </Stack.Navigator>
  );
}

export default function Navigation() {
  const { gameState } = useGame();

  return (
    <NavigationContainer>
      {gameState?.flow === 'singleplayer' ? (
        <Drawer.Navigator>
          <Drawer.Screen name="Game" component={GameStack} />
        </Drawer.Navigator>
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
}
