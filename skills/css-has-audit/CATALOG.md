# CSS `:has()` storm catalog

Shapes of `:has()` rule that turn one DOM change into a page-wide restyle in Chromium, grouped by where they come from. Each row says how the rule shows up in the audit, why it storms, and the fix. Every fix follows the same rule: the state lives on an element the rule can select directly, and the rule's target is the smallest set of elements that actually change.

The audit names the rules in each culprit set. A set often pairs a rule with a wide target and a rule whose argument mentions the change you made: the storm needs both, and the fix usually goes on the wide target.

---

## Page anchors

| You see | Cause | Fix |
| --- | --- | --- |
| `:root:has(.menu-open) .card`, `body:has(dialog[open]) *` in a culprit set | A page-level anchor re-checked on every change anywhere, applying its targets to the whole page | The component that owns the state writes an attribute on `<html>`: `html[data-menu-open] .card` |
| `:root:has([data-slot$="-overlay"]) …` pausing animations, locking scroll, dimming the page | Same, keyed on the presence of an element (a modal's backdrop) | Each such element registers while it is in the DOM, and the last one out clears the attribute (see below) |
| `:root:has(#main-content)` with a target of `:root` only | A page anchor that styles only itself | Usually cheap: confirm with the audit, and leave it when the storm is 0 |
| `html:has(.drawer[open])` setting `overflow: hidden` | Scroll lock by `:has()` | Cheap when the target is `html` itself. When it also styles descendants, move those to an attribute |

## Hidden `*` targets

| You see | Cause | Fix |
| --- | --- | --- |
| `.x:is(:where(.group\/name):has(…) *)` | Tailwind v4 `group-has-*`: the variant always compiles to a trailing `*` | `in-[<group>:has(<argument>)]:<utility>`, which compiles to `:where(<group>:has(<argument>)) .<own-class>`. Name the group by an attribute (`[data-slot=field]`) |
| `.x:is(:where(.peer\/name):has(…) ~ *)` | Tailwind v4 `peer-has-*`: a trailing `~ *` | The state as an attribute on the peer, read with `peer-data-[state=open]:<utility>`, or `in-[…]` on a shared parent |
| The same shapes in files you never wrote | A component kit (shadcn and similar) ships `group-has-*` in its primitives | Rewrite them in your copy of the kit, and check them again after each kit update |
| `.card:has(…) *`, `.list:has(…) li *` written by hand | A wide descendant target | Target the one element that changes, or style the anchor and let the change inherit through a custom property |
| `…:has(…) ::before`, `…:has(…) ::after` with a space before | Pseudo-elements on every descendant | The pseudo-element on the anchor itself (`…:has(…)::after`, no space), or on one named descendant |

## Arguments that change often

| You see | Cause | Fix |
| --- | --- | --- |
| The worst change is `insert`, the storm shows on every render | Any node inserted under a re-checked anchor triggers the check, whatever the argument | Remove the wide targets: an insertion stays cheap when no rule restyles a subtree |
| The worst change is an attribute your components flip all the time (`data-state`, `data-checked`, `aria-expanded`, `data-slot`) | Every component that writes it triggers the re-check of every anchor above it | Same: the storm comes from the targets, and the argument only decides how often it fires |
| `:has(:hover)`, `:has(:focus-visible)`, `:has(:active)` | State pseudo-classes in the argument | Measure them: Chromium filters many pseudo-class changes well. A small anchor (the card, the field) keeps them cheap |

## Fix patterns

A page state written by whoever owns it, with a count so overlapping owners (two modals, a modal over a drawer) close cleanly:

```js
let open = 0
const sync = () => document.documentElement.toggleAttribute('data-overlay-open', open > 0)

// React 19: a ref callback that returns its cleanup follows the element's life
// in the DOM, as the :has() did.
export const trackOverlay = (node) => {
  if (node === null) return
  open += 1
  sync()
  return () => {
    open -= 1
    sync()
  }
}
```

```css
html[data-overlay-open] .scene * {
  animation-play-state: paused;
}
```

Any other framework: call the same two halves when the overlay mounts and unmounts (a Vue `onMounted`/`onUnmounted`, a Svelte action, a web component's `connectedCallback`/`disconnectedCallback`). Keep one owner per state; a component that toggles the attribute on and off on every render restyles the page each time.

Tailwind, from a hidden `*` to a named target:

```diff
- group-has-[:focus-visible]/field-label:ring-0
+ in-[[data-slot=field-label]:has(:focus-visible)]:ring-0
```

Inside a JavaScript string, an escaped class name (`.group\/field`) differs between the source the scanner reads and the class the browser gets. An attribute selector has no escape.

Sibling and self state, with no anchor at all (from the article): `input:checked + label`, `:focus-within`, `details[open]`, `:checked`, `:empty`.
