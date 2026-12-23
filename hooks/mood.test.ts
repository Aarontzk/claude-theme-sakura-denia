import { expect, test } from 'claude-code/testing'

test('Denia follows the turn, and answers a click', async ($, on) => {
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('turn.complete', () => ({ text: '' }))
  let isError = false
  on('tool.call', () => (isError ? { result: {}, isError: true } : { result: {} }))
  on('ui.pointer', () => ({}))

  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({ plugin: 'sakura-denia', component: 'Backdrop', requestId: 'b', surface, props: { scene: 'sakura-denia', plugin: 'sakura-denia', glass: false } })
    const alt = async () => String((await ui.find({ type: 'Svg' }))?.props.alt)
    await $.turn.start({ text: 'hi', turnId: 't' })
    expect(await alt()).toMatch(/berpikir/)
    isError = false
    await $.tool.call({ tool: 'Bash', command: 'ls' })
    expect(await alt()).toMatch(/bekerja/)
    isError = true
    await $.tool.call({ tool: 'Bash', command: 'ls' })
    expect(await alt()).toMatch(/sedih/)
    await $.turn.complete({ turnId: 't', reason: 'answer', text: '' } as never)
    expect(await alt()).toMatch(/senang/)
    await ui.unmount()
  }
})
