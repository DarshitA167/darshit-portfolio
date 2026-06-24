# Typography Guide

## Voice

The type system is stark, editorial, and confident. It should feel closer to a private security dossier in a design archive than a developer dashboard. Use scale, spacing, and contrast to create drama; avoid decorative type effects.

## Font Stack

Primary display: `var(--font-display), "SF Pro Display", "Inter Display", "Helvetica Neue", Arial, sans-serif`

Body: `var(--font-body), "SF Pro Text", Inter, "Helvetica Neue", Arial, sans-serif`

Mono: `var(--font-mono), "SF Mono", "IBM Plex Mono", "Roboto Mono", Consolas, monospace`

Recommended implementation: use `next/font/local` for a licensed grotesk if available, or `next/font/google` with `Geist` for display/body and `IBM Plex Mono` for technical annotations.

## Scale

| Token | Size | Line height | Tracking | Use |
| --- | --- | --- | --- | --- |
| `text-display` | `clamp(4.75rem, 13vw, 13.75rem)` | `0.82` | `-0.055em` | One-word portfolio moments, section openers |
| `text-hero` | `clamp(3.5rem, 9vw, 9.75rem)` | `0.88` | `-0.052em` | Homepage hero, identity statement |
| `text-h1` | `clamp(3rem, 6vw, 7rem)` | `0.92` | `-0.048em` | Major page titles |
| `text-h2` | `clamp(2.25rem, 4vw, 4.75rem)` | `0.98` | `-0.04em` | Section titles |
| `text-h3` | `clamp(1.65rem, 2.4vw, 2.75rem)` | `1.04` | `-0.032em` | Card and case-study titles |
| `text-h4` | `clamp(1.25rem, 1.5vw, 1.6rem)` | `1.12` | `-0.02em` | Module headings |
| `text-lead` | `clamp(1.2rem, 1.75vw, 1.75rem)` | `1.34` | `-0.018em` | Editorial intro copy |
| `text-bodyLarge` | `1.125rem` | `1.58` | `-0.01em` | Long-form emphasis |
| `text-body` | `1rem` | `1.62` | `-0.006em` | Default copy |
| `text-small` | `0.875rem` | `1.48` | `0` | Metadata and support copy |
| `text-caption` | `0.75rem` | `1.35` | `0.08em` | Labels, timestamps, tags |
| `text-label` | `0.6875rem` | `1` | `0.14em` | Eyebrows, controls |
| `text-code` | `0.8125rem` | `1.5` | `-0.01em` | Commands, hashes, CVE references |

## Rules

Use display sizes sparingly. One oversized typographic gesture per viewport is enough.

Keep body copy in warm ivory or platinum, not pure white. Pure white is reserved for hover states and rare contrast moments.

Use uppercase only for labels, short metadata, and navigation markers. Never set paragraphs or long headings in uppercase.

Use mono as evidence, not decoration: CVEs, fingerprints, timestamps, protocol names, metrics, and command snippets.

Prefer short lines. Editorial copy should sit around `46rem`; technical annotations can be narrower.

## Pairing Examples

Hero:

```tsx
<p className="font-mono text-label text-cipher">Security Research / Red Team / Product Security</p>
<h1 className="font-display text-hero text-copy-primary">Designing calm systems for hostile conditions.</h1>
<p className="max-w-reading text-lead text-copy-muted">A portfolio of security work told with restraint, proof, and clarity.</p>
```

Case listing:

```tsx
<article className="grid grid-cols-12 border-t border-white/10 py-8">
  <p className="col-span-2 font-display text-h2 text-copy-subtle">01.</p>
  <h3 className="col-span-7 font-display text-h3 text-copy-primary">Incident Response Simulation</h3>
  <p className="col-span-3 font-mono text-caption text-copy-muted">Detection / Triage / Recovery</p>
</article>
```
