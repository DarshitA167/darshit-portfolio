# Animation Guide

## Motion Character

Motion should feel like a lens finding focus: quiet, deliberate, and exact. The system avoids glitch effects, noisy scans, and constant movement. Cybersecurity is expressed through verification, sequence, and reveal.

## Timing Tokens

| Token | Value | Use |
| --- | --- | --- |
| `duration-instant` | `120ms` | Pressed states, toggles |
| `duration-fast` | `180ms` | Hover feedback |
| `duration-base` | `260ms` | Buttons, cards, links |
| `duration-slow` | `480ms` | Drawers, menus, image masks |
| `duration-reveal` | `760ms` | Text and section reveals |
| `duration-page` | `1100ms` | Page transitions and hero entrances |

## Easing Tokens

| Token | Value | Use |
| --- | --- | --- |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default UI movement |
| `ease-entrance` | `cubic-bezier(0.16, 1, 0.3, 1)` | Reveals and entrances |
| `ease-exit` | `cubic-bezier(0.7, 0, 0.84, 0)` | Exits |
| `ease-editorial` | `cubic-bezier(0.77, 0, 0.175, 1)` | Line masks and title wipes |

## Core Patterns

Editorial rise:

```tsx
className="animate-editorial-rise"
```

Use for headings, lead copy, and cards entering the viewport. Start from `opacity: 0` and `translateY(24px)`.

Line reveal:

```tsx
className="origin-left animate-line-reveal"
```

Use for hairline dividers, section rules, and active navigation marks.

Signal scan:

```tsx
className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-cipher/20 to-transparent animate-signal-scan"
```

Use rarely for active evidence modules or loading a security artifact. Never loop it indefinitely on the main page.

## Interaction Rules

Buttons: hover in `180ms`, background and border only. Optional `translateY(-1px)` on pointer devices.

Cards: hover in `260ms`, increase border opacity and reveal one secondary metadata line. Do not scale whole cards.

Links: underline should draw from left to right using `ease-editorial`. Inline text links can use a 1px gradient underline.

Images and case previews: reveal through a vertical mask or opacity rise, not zoom-heavy parallax.

Navigation: active states use a small line, dot, or text color shift. Avoid complex nav animation.

## Scroll Behavior

Reveal content when roughly 20 percent of the element is visible.

Stagger children by `60ms` to `90ms`; stop after six children.

Pinning is acceptable for case-study storytelling, but only when the content changes meaningfully while pinned.

Use `prefers-reduced-motion` to remove transforms and long masks:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 1ms !important;
  }
}
```

## Do Not Use

Do not use matrix rain, fake terminal typing as a primary storytelling device, harsh RGB glitches, spinning locks, shield mascots, or green-on-black hacker visuals.

Do not animate every section. Luxury needs stillness.

Do not hide essential text behind animation; the page must be readable before JavaScript finishes.
