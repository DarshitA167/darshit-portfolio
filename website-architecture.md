# Website Architecture

## Architecture Intent

This architecture is for a scalable personal cybersecurity portfolio built with Next.js, Tailwind, and TypeScript. It uses the existing `Cipher Editorial` design system as the source of visual truth and keeps page implementation separate from structure.

The site should feel editorial and premium first, technical second. Cybersecurity should appear through proof, precision, metadata, and quiet interaction patterns rather than visual cliches.

## Folder Structure

```txt
.
├── app/
│   ├── (site)/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   └── .gitkeep
│   └── api/
├── components/
│   ├── cards/
│   ├── forms/
│   ├── layout/
│   ├── motion/
│   ├── project/
│   ├── sections/
│   └── ui/
├── content/
│   ├── profile/
│   └── projects/
├── data/
│   ├── navigation/
│   └── social/
├── hooks/
├── lib/
│   ├── animation/
│   ├── data/
│   ├── metadata/
│   ├── utils/
│   └── validation/
├── public/
│   ├── images/
│   │   └── projects/
│   └── media/
├── styles/
├── types/
├── animation-guide.md
├── component-design-guide.md
├── design-tokens.ts
├── tailwind.config.ts
└── typography-guide.md
```

## Routing Structure

Use the Next.js App Router. The `(site)` route group keeps public portfolio routes isolated from future app, admin, preview, or API surfaces.

| Route | Future file | Purpose |
| --- | --- | --- |
| `/` | `app/(site)/page.tsx` | Home: editorial introduction, selected projects, proof, contact prompt |
| `/projects` | `app/(site)/projects/page.tsx` | Project archive with filtering and evidence-led summaries |
| `/projects/[slug]` | `app/(site)/projects/[slug]/page.tsx` | Individual project detail pages generated from project content |
| `/about` | `app/(site)/about/page.tsx` | Background, philosophy, skills, credentials, operating principles |
| `/contact` | `app/(site)/contact/page.tsx` | Contact methods, availability, social links, optional secure-contact guidance |

Future routes can be added without reshaping the foundation:

| Route | Purpose |
| --- | --- |
| `/writing` | Security essays, research notes, and reflections |
| `/writing/[slug]` | Individual article pages |
| `/lab` | Experiments, tools, demos, and security research prototypes |
| `/uses` | Tools, stack, and workflow |
| `/resume` | Resume or CV surface |

Recommended route-level files when implementation begins:

```txt
app/(site)/layout.tsx
app/(site)/template.tsx
app/(site)/page.tsx
app/(site)/projects/page.tsx
app/(site)/projects/[slug]/page.tsx
app/(site)/about/page.tsx
app/(site)/contact/page.tsx
app/sitemap.ts
app/robots.ts
```

## Component Structure

Components are organized by responsibility, not by route. Route files should compose components but avoid owning reusable UI logic.

### `components/ui`

Small design-system primitives.

Future components:

```txt
Button.tsx
LinkUnderline.tsx
Badge.tsx
Tag.tsx
Divider.tsx
Container.tsx
Grid.tsx
Metric.tsx
CodeLabel.tsx
FocusRing.tsx
```

Rules:

Use tokens from `design-tokens.ts` and Tailwind classes from `tailwind.config.ts`.

Keep primitives unopinionated about page content.

Do not place large section layouts here.

### `components/layout`

Persistent page structure.

Future components:

```txt
SiteShell.tsx
SiteHeader.tsx
SiteFooter.tsx
MainNav.tsx
MobileNav.tsx
PageTransition.tsx
MetadataRail.tsx
```

Rules:

The layout layer owns navigation, page chrome, footer, and global accessibility affordances.

Header and footer should be content-driven from `data/navigation` and `data/social`.

### `components/sections`

Page-level editorial blocks.

Future components:

```txt
HeroStatement.tsx
SelectedProjects.tsx
ProofStrip.tsx
CapabilitiesGrid.tsx
EditorialSplit.tsx
ContactPrompt.tsx
ArchiveIntro.tsx
AboutNarrative.tsx
CredentialSection.tsx
```

Rules:

Sections may combine cards, UI primitives, and motion wrappers.

Sections should receive data as props and avoid fetching directly.

### `components/project`

Project-specific composition.

Future components:

```txt
ProjectArchiveList.tsx
ProjectArchiveItem.tsx
ProjectHero.tsx
ProjectMeta.tsx
ProjectProofPanel.tsx
ProjectRoleGrid.tsx
ProjectOutcomeStack.tsx
ProjectMediaBlock.tsx
ProjectNavigation.tsx
```

Rules:

Project components should work for security projects, product-security work, labs, audits, and case studies.

Do not hard-code category labels or metric names.

### `components/cards`

Repeatable content containers.

Future components:

```txt
ProjectCard.tsx
EvidenceCard.tsx
CredentialCard.tsx
WritingCard.tsx
ToolCard.tsx
ContactCard.tsx
```

Rules:

Cards use restrained radius, hairline borders, and one primary proof point.

Avoid nested cards.

### `components/forms`

Contact and future interaction forms.

Future components:

```txt
ContactForm.tsx
Field.tsx
Textarea.tsx
SubmitButton.tsx
FormStatus.tsx
```

Rules:

Keep form styling aligned with the button, border, and typography systems.

Contact can start as mail links and later expand into API-backed submission.

### `components/motion`

Reusable animation primitives.

Future components:

```txt
Reveal.tsx
RevealGroup.tsx
LineReveal.tsx
PageFade.tsx
MagneticTarget.tsx
CursorSignal.tsx
ReducedMotionProvider.tsx
```

Rules:

Motion components should wrap content without knowing the content domain.

Every motion primitive must respect `prefers-reduced-motion`.

## Data Architecture

Use structured local data first. The site should be easy to migrate later to MDX, Contentlayer, Sanity, Notion, or a CMS without rewriting the component tree.

### Content Sources

```txt
content/projects/
content/profile/
data/navigation/
data/social/
```

Recommended future files:

```txt
content/projects/project-slug.mdx
content/profile/bio.ts
data/navigation/main.ts
data/social/links.ts
lib/data/projects.ts
lib/data/profile.ts
lib/validation/project-schema.ts
types/project.ts
```

### Project Entity

The project model should support both polished case studies and compact research entries.

```ts
type Project = {
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  status: "featured" | "archive" | "hidden";
  category: "product-security" | "red-team" | "cloud" | "research" | "incident-response" | "tooling";
  disciplines: string[];
  summary: string;
  problem: string;
  approach: string[];
  outcomes: ProjectOutcome[];
  stack: string[];
  role: string[];
  links: ProjectLink[];
  media: ProjectMedia[];
  seo: SeoEntry;
};
```

### Supporting Types

```ts
type ProjectOutcome = {
  label: string;
  value: string;
  context?: string;
};

type ProjectLink = {
  label: string;
  href: string;
  type: "live" | "repo" | "report" | "writeup" | "demo";
};

type ProjectMedia = {
  src: string;
  alt: string;
  kind: "image" | "video" | "diagram";
  priority?: boolean;
};

type SeoEntry = {
  title: string;
  description: string;
  image?: string;
};
```

### Data Flow

```txt
content/data files
  -> lib/data loaders
  -> validation schemas
  -> route-level data composition
  -> section components
  -> UI primitives
```

Rules:

Route files should call data loaders.

Sections should receive already-shaped data.

Components should not import content files directly unless they are route-specific and intentionally private.

Validation belongs in `lib/validation`.

Global metadata helpers belong in `lib/metadata`.

Shared type definitions belong in `types`.

## Animation Architecture

The design system already defines timing, easing, and motion principles in `design-tokens.ts` and `animation-guide.md`. The implementation architecture should keep animation centralized and optional.

### Layers

```txt
design-tokens.ts
  -> tailwind.config.ts animation tokens
  -> lib/animation helpers
  -> components/motion primitives
  -> route and section composition
```

### `lib/animation`

Future responsibilities:

```txt
presets.ts
stagger.ts
reduced-motion.ts
viewport.ts
```

Use this layer for shared constants and variants if Framer Motion is introduced.

### `components/motion`

Motion primitives should handle:

| Primitive | Purpose |
| --- | --- |
| `Reveal` | Single element entrance using editorial rise |
| `RevealGroup` | Staggered children with capped delay |
| `LineReveal` | Hairline divider draw animation |
| `PageFade` | Route transition wrapper |
| `MagneticTarget` | Subtle pointer response for premium CTAs |
| `ReducedMotionProvider` | Central reduced-motion behavior |

### Motion Rules

Use CSS and Tailwind animations for simple reveals.

Use Framer Motion only when sequencing, gestures, or route transitions need it.

Animate opacity, transform, clip-path, and line scale. Avoid layout-affecting properties.

Stagger at `60ms` to `90ms` and cap at six children.

Never animate essential readability. Content must remain understandable without JavaScript.

Respect `prefers-reduced-motion` globally.

## Page Composition Architecture

No page code is generated yet, but the future composition should follow this pattern.

### Home

```txt
SiteShell
  HeroStatement
  SelectedProjects
  ProofStrip
  CapabilitiesGrid
  AboutNarrative preview
  ContactPrompt
```

### Projects

```txt
SiteShell
  ArchiveIntro
  ProjectArchiveList
  ProofStrip or selected metrics
  ContactPrompt
```

### Project Details

```txt
SiteShell
  ProjectHero
  ProjectMeta
  ProjectProofPanel
  ProjectRoleGrid
  ProjectMediaBlock sequence
  ProjectOutcomeStack
  ProjectNavigation
```

### About

```txt
SiteShell
  HeroStatement
  AboutNarrative
  CapabilitiesGrid
  CredentialSection
  ToolCard grid
  ContactPrompt
```

### Contact

```txt
SiteShell
  HeroStatement
  ContactCard grid
  ContactForm or secure mail action
  Social link rail
```

## Naming Conventions

Components: `PascalCase.tsx`.

Hooks: `useThing.ts`.

Data loaders: `getThing.ts` or grouped exports from `lib/data/thing.ts`.

Content slugs: lowercase kebab-case.

CSS utility helpers: lowercase kebab-case when expressed as class names.

Types: domain-first names such as `Project`, `ProjectOutcome`, `NavigationItem`.

## Expansion Strategy

This structure can grow into writing, labs, resume, and CMS-backed content without moving core layers.

Add new domains as siblings:

```txt
content/writing/
components/writing/
lib/data/writing.ts
types/writing.ts
app/(site)/writing/
app/(site)/writing/[slug]/
```

Keep design tokens stable. Extend with new semantic roles only when a repeated visual need appears across at least two sections or pages.
