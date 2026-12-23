export type Mood = 'idle' | 'thinking' | 'working' | 'happy' | 'sad' | 'shy' | 'wink'

declare module 'claude-code' {
  interface PluginState {
    'sakura-denia': { mood: Mood }
  }
}
