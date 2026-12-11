// Load in the page, in a Chromium: the content of this file as a script
// (Chrome DevTools MCP `evaluate_script` with `format: "script"`, the DevTools
// console, or Playwright's `page.addScriptTag`). It defines window.hasProbe and
// changes nothing until set() is called; set(() => true) restores every rule.
//
//   hasProbe.audit()               the whole page in one call: rules, storm, culprits
//   hasProbe.audit({ leaf: "main li a" })   mutations on a chosen element
//   hasProbe.inventory()           the :has() rules the page ships, classified
//   hasProbe.time(leaf, kind, name)          one mutation kind, median ms
//   hasProbe.set(keep)             keep(selector) decides which :has() rules stay live
window.hasProbe = (() => {
  const rules = []

  const collect = (parent) => {
    for (const rule of parent.cssRules) {
      if (rule.selectorText?.includes(':has(')) {
        rules.push({ parent, rule, cssText: rule.cssText, selector: rule.selectorText, live: true })
      } else if (rule.cssRules) {
        collect(rule)
      }
    }
  }

  let unreadableSheets = 0
  for (const sheet of document.styleSheets) {
    try {
      collect(sheet)
    } catch {
      unreadableSheets += 1
    }
  }

  const PAGE_ANCHOR = /(^|[\s,(>~+])(:root|html|body)(\[[^\]]*\]|\.[\w-]+)*:has\(/
  const SUBTREE_TARGET = /:has\(.*\)(\s+|\s*[>~+]\s*)(\*|::?(before|after))(?![\w-])/

  const inventory = () => {
    const features = new Set()
    for (const { selector } of rules) {
      for (const [, argument] of selector.matchAll(/:has\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g)) {
        for (const [feature] of argument.matchAll(/\[[\w-]+|\.[\w-]+|:[\w-]+/g)) {
          features.add(feature)
        }
      }
    }
    return {
      elements: document.getElementsByTagName('*').length,
      hasRules: rules.length,
      unreadableSheets,
      pageAnchors: rules.filter((r) => PAGE_ANCHOR.test(r.selector)).map((r) => r.selector),
      subtreeTargets: rules.filter((r) => SUBTREE_TARGET.test(r.selector)).map((r) => r.selector),
      argumentFeatures: [...features].sort()
    }
  }

  const set = (keep) => {
    for (const entry of rules) {
      const want = Boolean(keep(entry.selector))
      if (want === entry.live) continue
      if (want) {
        const index = entry.parent.insertRule(entry.cssText, entry.parent.cssRules.length)
        entry.rule = entry.parent.cssRules[index]
      } else {
        entry.parent.deleteRule([...entry.parent.cssRules].indexOf(entry.rule))
      }
      entry.live = want
    }
    return rules.filter((entry) => entry.live).length
  }

  const mutations = {
    insert: (leaf) => {
      let node = null
      return (i) => {
        if (i % 2) node.remove()
        else leaf.append((node = document.createElement('span')))
      }
    },
    attribute: (leaf, name) => (i) => leaf.toggleAttribute(name, i % 2 === 0),
    class: (leaf, name) => (i) => leaf.classList.toggle(name, i % 2 === 0)
  }

  // Median ms of the style recalc one mutation of `leaf` forces.
  // kind: 'insert', 'attribute' or 'class'; name: the attribute or class.
  const time = (leaf, kind = 'insert', name = 'data-has-probe', runs = 20) => {
    const mutate = mutations[kind](leaf, name)
    const samples = []
    for (let i = 0; i < runs; i++) {
      mutate(i)
      const start = performance.now()
      getComputedStyle(leaf).color
      document.body.offsetTop
      samples.push(performance.now() - start)
    }
    if (kind !== 'insert') mutate(1)
    samples.sort((a, b) => a - b)
    return Number(samples[runs >> 1].toFixed(1))
  }

  // Smallest set of the live rules that still costs at least `threshold` ms.
  // Leaves the rules as it found them.
  const minimalSet = (leaf, kind, name, threshold) => {
    const before = new Set(rules.filter((entry) => entry.live).map((entry) => entry.selector))
    const kept = new Set(before)
    for (const selector of [...kept]) {
      kept.delete(selector)
      set((s) => kept.has(s))
      if (time(leaf, kind, name, 10) < threshold) kept.add(selector)
    }
    set((s) => kept.has(s))
    const cost = time(leaf, kind, name)
    set((s) => before.has(s))
    return { cost, rules: [...kept] }
  }

  const describe = (el) => {
    let s = el.tagName.toLowerCase()
    if (el.id) s += '#' + el.id
    const classes = typeof el.className === 'string' ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2) : []
    if (classes.length) s += '.' + classes.join('.')
    return s
  }

  const deepest = (root) => {
    let best = root
    let bestDepth = 0
    const walk = (el, depth) => {
      for (const child of el.children) {
        if (/^(script|style|template|svg|noscript)$/i.test(child.tagName)) continue
        if (depth + 1 > bestDepth) {
          best = child
          bestDepth = depth + 1
        }
        walk(child, depth + 1)
      }
    }
    walk(root, 0)
    return best
  }

  // The whole page in one call. Times an insertion and a toggle of each
  // attribute and class the :has() arguments mention, with every rule and with
  // none. On the worst change, finds one smallest culprit set per independent
  // cause, until the page is clean. Leaves every rule live.
  const audit = ({ leaf: leafSelector, threshold = 3, maxChanges = 9 } = {}) => {
    const summary = inventory()
    const leaf = (leafSelector && document.querySelector(leafSelector)) || deepest(document.querySelector('main') || document.body)
    const kinds = [{ kind: 'insert', name: undefined }]
    for (const feature of summary.argumentFeatures) {
      if (kinds.length >= maxChanges) break
      if (feature.startsWith('[')) kinds.push({ kind: 'attribute', name: feature.slice(1) })
      else if (feature.startsWith('.')) kinds.push({ kind: 'class', name: feature.slice(1) })
    }
    const changes = kinds.map(({ kind, name }) => {
      set(() => true)
      const withHas = time(leaf, kind, name)
      set(() => false)
      const withoutHas = time(leaf, kind, name)
      set(() => true)
      return { change: name ? `${kind} ${name}` : kind, kind, name, withHas, withoutHas, storm: Number((withHas - withoutHas).toFixed(1)) }
    })
    const worst = changes.reduce((a, b) => (b.storm > a.storm ? b : a))
    const sets = []
    const excluded = new Set()
    let residual = worst.withHas
    while (residual - worst.withoutHas > threshold && sets.length < 5) {
      set((s) => !excluded.has(s))
      const found = minimalSet(leaf, worst.kind, worst.name, worst.withoutHas + (residual - worst.withoutHas) / 2)
      if (!found.rules.length) break
      sets.push(found.rules)
      for (const s of found.rules) excluded.add(s)
      set((s) => !excluded.has(s))
      residual = time(leaf, worst.kind, worst.name)
    }
    set(() => true)
    return {
      url: location.href,
      viewport: `${innerWidth}×${innerHeight}`,
      leaf: describe(leaf),
      elements: summary.elements,
      hasRules: summary.hasRules,
      unreadableSheets: summary.unreadableSheets,
      pageAnchors: summary.pageAnchors,
      subtreeTargets: summary.subtreeTargets,
      changes: changes.map(({ change, withHas, withoutHas, storm }) => ({ change, withHas, withoutHas, storm })),
      worst: worst.change,
      storm: worst.storm,
      culprits: sets.length ? { sets, withoutThem: residual } : null
    }
  }

  return { audit, inventory, set, time, minimalSet }
})()
