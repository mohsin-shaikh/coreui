# Agent demo

A local page that shows an agent driving CoreUI v2. The settings form is on the left. The panel on the right calls the same bridge as the console.

From the repo root:

```bash
pnpm --filter @coreui/agent-demo dev
```

Open http://localhost:5180/ and use the browser console. `window.agent` is ready after the page loads.

## See the page

```js
window.agent.snapshot()
```

Each entry has a `label`, a `component`, and `actions`. Use the label in the calls below.

## Change the project

```js
await window.agent.act({
  steps: [
    { ref: "Project name", action: "setValue", args: ["Atlas"] },
    { ref: "Visibility", action: "setValue", args: ["Public"] },
    { ref: "Email notifications", action: "setChecked", args: [true] },
    { ref: "Publish the changelog", action: "setChecked", args: [true] },
    { ref: "Storage reading", action: "setValue", args: [200] },
    { ref: "Save project", action: "press" },
  ],
})
```

The status line should read “Saved Atlas as public.” Storage used follows the slider. The meter itself has no actions.

## Read one control

```js
await window.agent.query({ text: "Visibility" })
await window.agent.query({ within: "Visibility" })
```

## Set a secret

```js
await window.agent.act({
  steps: [{ ref: "Access key", action: "setValue", args: ["local-demo-key"] }],
})

window.agent.snapshot().find((entry) => entry.label === "Access key").value
// "[redacted]"
```

## Press a button

Publish progress has no `setValue`. Advance it by pressing the button:

```js
await window.agent.act({
  steps: [{ ref: "Advance publish", action: "press" }],
})
```

## What the bridge skips

Legacy note is a plain input, so this fails:

```js
await window.agent.act({
  steps: [{ ref: "Legacy note", action: "setValue", args: ["from the agent"] }],
})
```

The divider is on the page and does not appear in `snapshot()`.

## A step that waits

Delete asks for a decision. Click Allow or Refuse in the panel. The call stays open until you do.

```js
await window.agent.act({
  steps: [{ ref: "Delete project", action: "press" }],
})
```
