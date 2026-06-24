# Component Design Guide

## Color Palette

| Role | Token | Hex | Use |
| --- | --- | --- | --- |
| Page | `surface-page` | `#030405` | Primary background |
| Elevated | `surface-elevated` | `#07090B` | Nav, modals, sticky surfaces |
| Inset | `surface-inset` | `#0D1013` | Cards, code panels, case modules |
| Primary text | `copy-primary` | `#F4F1E8` | Main headings |
| Secondary text | `copy-secondary` | `#D9DEE3` | Important support text |
| Muted text | `copy-muted` | `#AEB6BE` | Body copy and metadata |
| Subtle text | `copy-subtle` | `#7B838C` | Indexes and quiet labels |
| Cipher | `cipher` | `#8FE8FF` | Focus states, active marks, selected evidence |
| Proof gold | `proof` | `#C7A46A` | Awards, verified claims, premium accents |
| Risk | `risk` | `#E05A4F` | Vulnerability severity, destructive states |
| Secure | `secure` | `#8CBFA3` | Resolved or verified-safe states |

Palette principle: the site is almost monochrome until a claim needs evidence. Use `cipher` and `proof` as surgical accents, not a glow wash.

## Spacing System

The spacing base is `4px`. Favor generous vertical rhythm and tight component internals.

Core scale: `1=4px`, `2=8px`, `3=12px`, `4=16px`, `6=24px`, `8=32px`, `12=48px`, `16=64px`, `24=96px`, `32=128px`, `48=192px`, `64=256px`.

Section scale:

| Token | Value | Use |
| --- | --- | --- |
| `section-xs` | `clamp(3rem, 6vw, 5rem)` | Compact utility sections |
| `section-sm` | `clamp(4rem, 8vw, 7rem)` | Cards, archive groupings |
| `section-md` | `clamp(5rem, 10vw, 10rem)` | Standard page sections |
| `section-lg` | `clamp(7rem, 14vw, 15rem)` | Major editorial breaks |
| `section-xl` | `clamp(9rem, 18vw, 20rem)` | Hero and finale breathing room |

## Grid System

Desktop: 12 columns, `24px` gutter, max width `90rem`, wide max `105rem`.

Tablet: 8 columns, `16px` gutter.

Mobile: 4 columns, `12px` gutter.

Use `min(6vw, 5rem)` as the page inset. Keep long-form text to `46rem`.

Preferred layouts:

| Pattern | Structure | Best for |
| --- | --- | --- |
| Editorial split | 3-column rail, 7-column content, 2-column air | About, services, process |
| Full-bleed statement | Min-height viewport, bottom-aligned content | Hero, manifesto, finale |
| Case archive | Full-width list with hairline dividers | Projects, research, writings |
| Proof panel | Inset grid with metric stack and technical note | Security outcomes and impact |
| Dense footer | 12-column link matrix with oversized signature | Contact and social proof |

## Buttons

All buttons use pill radius, `font-mono`, uppercase labels, and a minimum hit area of `44px`.

Primary:

```tsx
className="inline-flex h-11 items-center rounded-pill border border-ivory/90 bg-ivory px-5 font-mono text-label text-obsidian transition duration-base ease-standard hover:bg-white"
```

Secondary:

```tsx
className="inline-flex h-11 items-center rounded-pill border border-white/15 bg-white/[0.04] px-5 font-mono text-label text-copy-primary transition duration-base ease-standard hover:bg-white/[0.08]"
```

Cipher:

```tsx
className="inline-flex h-11 items-center rounded-pill border border-cipher/40 bg-cipher/[0.08] px-5 font-mono text-label text-cipher shadow-cipher transition duration-base ease-standard hover:bg-cipher/[0.13]"
```

Quiet:

```tsx
className="inline-flex h-11 items-center rounded-pill border border-transparent px-5 font-mono text-label text-copy-muted transition duration-base ease-standard hover:bg-white/[0.05] hover:text-copy-primary"
```

States:

Disabled buttons reduce opacity to `0.42` and remove transform.

Focus uses `outline: 1px solid #8FE8FF` and `outline-offset: 4px`.

Hover can move by `translateY(-1px)` only on pointer devices.

## Cards

Cards should feel like precision trays, not floating content bubbles.

Default:

```tsx
className="rounded-md border border-white/10 bg-carbon/75 p-6 shadow-medium backdrop-blur-xl"
```

Editorial card:

```tsx
className="rounded-sm border-t border-white/14 py-8"
```

Evidence card:

```tsx
className="rounded-md border border-cipher/25 bg-cipher/[0.045] p-5 shadow-cipher"
```

Rules:

Use radius `8px` or less for most cards.

Avoid nested cards. Use dividers, spacing, or typographic grouping instead.

Place one clear proof point in each card: metric, outcome, role, toolchain, or lesson.

## Shadows

| Token | Value | Use |
| --- | --- | --- |
| `shadow-hairline` | `0 0 0 1px rgba(244, 241, 232, 0.08)` | Subtle surface separation |
| `shadow-low` | `0 12px 36px rgba(0, 0, 0, 0.28)` | Sticky nav and small menus |
| `shadow-medium` | `0 24px 72px rgba(0, 0, 0, 0.36)` | Cards and overlays |
| `shadow-high` | `0 40px 120px rgba(0, 0, 0, 0.5)` | Modals, command palette |
| `shadow-cipher` | Accent ring plus cyan depth | Active evidence |
| `shadow-gold` | Accent ring plus warm depth | Awards and verified notes |

## Borders

Hairlines carry the brand. Use `border-white/10` for most boundaries, `border-white/20` for active structure, `border-cipher/40` for focus, and `border-proof/40` for verified proof.

Avoid thick frames. Luxury comes from exact lines and negative space.

## Section Layouts

Hero section:

```tsx
<section className="min-h-screen px-inset py-section-lg">
  <div className="mx-auto grid max-w-wide grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
    <div className="col-span-full lg:col-span-10 lg:col-start-2">
      ...
    </div>
  </div>
</section>
```

Editorial split:

```tsx
<section className="px-inset py-section-md">
  <div className="mx-auto grid max-w-container grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12 lg:gap-6">
    <aside className="col-span-full font-mono text-caption text-copy-subtle lg:col-span-3">01 / Context</aside>
    <div className="col-span-full lg:col-span-7 lg:col-start-5">...</div>
  </div>
</section>
```

Case archive:

```tsx
<section className="px-inset py-section-lg">
  <div className="mx-auto max-w-wide divide-y divide-white/10">
    ...
  </div>
</section>
```

Proof panel:

```tsx
<section className="px-inset py-section-md">
  <div className="mx-auto grid max-w-container grid-cols-4 gap-3 rounded-md border border-white/10 bg-carbon/70 p-6 md:grid-cols-8 lg:grid-cols-12 lg:gap-6 lg:p-10">
    ...
  </div>
</section>
```
