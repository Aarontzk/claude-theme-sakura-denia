import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import type { Mood } from '../types'
import { makeColors } from './make-colors.js'
import { scene } from './scene'

const { theme, problems } = makeColors({
  label: 'Sakura Denia',
  roles: { accent: '#c2457d', danger: '#c22f3f', success: '#3d8a5f', warning: '#b0702a', pro: '#7d5bc0' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#fae6ee',
        'surface-1': '#fdf0f5',
        'surface-2': '#fff8fb',
        'text-primary': '#3a1a2c',
        'text-secondary': '#643f54',
        'text-muted': '#7a5468',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1c1220',
        'surface-1': '#25182a',
        'surface-2': '#2d1e32',
        'surface-3': '#35243b',
        'text-primary': '#fae8f0',
        'text-secondary': '#dcc0d0',
        'text-muted': '#b898ab',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  backdrop: { scene: 'sakura-denia', glass: { blur: 0, opacity: 0.82 } },
}

const ALT: Record<Mood, string> = {
  idle: 'Denia tersenyum di bawah pohon sakura',
  thinking: 'Denia sedang berpikir',
  working: 'Denia bersemangat bekerja',
  happy: 'Denia tertawa senang',
  sad: 'Denia sedih karena ada error',
  shy: 'Denia tersipu malu',
  wink: 'Denia mengedipkan mata',
}

const POKED: readonly Mood[] = ['shy', 'wink', 'happy']

const mood = atom({ plugin: 'sakura-denia', key: 'mood' } as const, 'idle')

// A write redraws the scene, so write only on a change.
async function feel($: EngineInterface, next: Mood): Promise<void> {
  if ((await read($, mood)) !== next) {
    await update($, mood, () => next)
  }
}

export const register: Register = on => {
  let pokes = 0

  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })

  on('turn.start', async ($, e, next) => {
    if (e.agentId === undefined) {
      await feel($, 'thinking')
    }

    return next(e)
  })

  on('tool.call', async ($, e, next) => {
    await feel($, 'working')
    const answer = await next(e)

    if (answer.isError) {
      await feel($, 'sad')
    }

    return answer
  })

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      await feel($, e.reason === 'answer' ? 'happy' : e.reason === 'aborted' ? 'idle' : 'sad')
    }

    return next(e)
  })

  on('ui.pointer', async ($, e, next) => {
    await feel($, POKED[pokes++ % POKED.length] ?? 'shy')

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)
    const now = await read($, mood)

    return <Svg source={scene(now)} alt={ALT[now]} isInteractive />
  })
}
