import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import matchers from '@testing-library/jest-dom/matchers'

// Extend Vitest expect with jest-dom matchers
expect.extend(matchers)

// Runs after each test
afterEach(() => {
  cleanup()
})
