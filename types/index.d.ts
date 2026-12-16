export type Mode = 'think' | 'tool' | 'write'
export type Spot = { x: number; y: number }

declare module 'claude-code' {
  interface PluginState {
    'great-wave-papercraft': { pose: Mode }
  }
}
