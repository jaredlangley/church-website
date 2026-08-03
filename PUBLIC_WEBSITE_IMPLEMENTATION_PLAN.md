# Feature 2 — Public Church Website Implementation Plan

**Status:** Approved with amendments — implementation authorized  
**Prepared by:** AI Delivery Director  
**Governing documents:** `PROJECT_PLAN.md`, `PROJECT_RULES.md`, `AI_COMPANY.md`  
**Feature classification:** Level B — Functional  
**Implementation authorization:** Not granted by this document  
**Last updated:** 3 August 2026

## 0. Delivery brief

### Business objective

Create a fast, accessible, responsive, search-friendly public website that helps visitors understand the church, find service times, explore ministries, discover events and courses, and identify approved ways to make contact.

The first implementation is deliberately static:

- All content is source-controlled placeholder content.
- No database, Supabase query, Storage bucket, authentication, session, or protected-route code is used.
- The paused Authentication feature and its unverified migrations remain untouched.
- Events, courses, ministries, service times, and contact details are represented by typed static content.
- The architecture exposes stable content/repository boundaries for later CMS and Supabase adapters.

### In scope

- Home.
- About.
- Ministries list and placeholder detail pages.
- Events list and placeholder detail pages.
- Courses list and placeholder detail pages.
- Contact information and a clearly non-operational placeholder contact form presentation.
- Service Times.
- Global header, primary navigation, mobile navigation, footer, breadcrumb pattern, and reusable public-site components.
- Responsive layout, WCAG 2.2 AA foundations, metadata, sitemap, robots policy, social metadata placeholders, structured-data integration points, image conventions, and performance budgets.
- Unit/component, accessibility, metadata, and Playwright test planning.

### Explicitly out of scope

- Authentication, login/register links to unfinished routes, member/profile UI, session checks, roles, protected routes, and identity database work.
- Database or Supabase connections of any kind.
- Live event/course publishing, enrolment, lessons, progress, resources, or administrator content editing.
- Functional contact submission, email delivery, message persistence, bot protection, retention, or pastoral-data handling. Those require a separately approved privacy/security integration.
- Payments, donations, attendance, group management, livestreaming, discussion, notifications, analytics tracking, multilingual content, or a general-purpose CMS.
- Production claims, real service times, locations, people, photos, or event/course details until supplied and approved by the church.

### Governing decisions required before implementation

The static build can proceed with conspicuous placeholder content, but the following are required before public launch:

1. Approved church name, logo, brand tokens, typography, voice, and photography policy.
2. Approved church description, beliefs/values copy, history, leadership copy, and ministry descriptions.
3. Approved address, service times, timezone, contact methods, accessibility information, and emergency/pastoral guidance.
4. Approved event/course data and image rights.
5. Canonical production domain and social-sharing image.
6. Contact-form destination, lawful basis/privacy notice, data fields, retention, spam protection, and operational owner.

### Approved amendments

1. Add static Sermons routes at `/sermons` and `/sermons/[sermonSlug]`; Version 1 has no video-platform integration.
2. Add `/plan-your-visit` with placeholder sections for What to Expect, Parking, Children, Dress Code, and First Visit Information.
3. Primary navigation order is Home, Plan Your Visit, About, Ministries, Sermons, Events, Courses, Service Times, Contact.
4. Contact renders no disabled form. It displays “Online contact form coming soon.” plus approved contact information and placeholder messaging only.

### Required reviews and approval

- Product Owner: information architecture, content, navigation, placeholder labeling, and acceptance criteria.
- Product/UX and Accessibility: responsive behavior and WCAG 2.2 AA design.
- Architecture/Platform: module, static rendering, content adapter, metadata, and caching boundaries.
- Quality: test design and evidence.
- Human Product Owner or delegate: Level B implementation approval.

## 1. Sitemap

### 1.1 Version 1 public URL sitemap

```text
/
├── /plan-your-visit
├── /about
├── /ministries
│   └── /ministries/[ministrySlug]
├── /sermons
│   └── /sermons/[sermonSlug]
├── /events
│   └── /events/[eventSlug]
├── /courses
│   └── /courses/[courseSlug]
├── /service-times
└── /contact
```

### 1.2 Page indexability

| URL pattern                  | First static implementation                                 | Production target                                   |
| ---------------------------- | ----------------------------------------------------------- | --------------------------------------------------- |
| `/`                          | indexable only when approved identity/copy/domain exists    | index, follow                                       |
| `/about`                     | placeholder/noindex until approved copy                     | index, follow                                       |
| `/ministries`                | placeholder/noindex until approved copy                     | index, follow                                       |
| `/ministries/[ministrySlug]` | generated from approved placeholder fixtures; noindex       | index only approved active ministries               |
| `/events`                    | placeholder/noindex                                         | index published public events                       |
| `/events/[eventSlug]`        | generated from fixtures; noindex                            | index only published public events with valid dates |
| `/courses`                   | placeholder/noindex                                         | index published public course catalogue             |
| `/courses/[courseSlug]`      | generated from fixtures; noindex                            | index only published public course details          |
| `/service-times`             | placeholder/noindex until accurate                          | index, follow when verified                         |
| `/contact`                   | placeholder/noindex until real details/privacy policy exist | index, follow                                       |

Placeholder content must never be presented to search engines as factual church information. Preview and staging deployments are always `noindex, nofollow`. The production robots policy changes only when real content and canonical domain are approved.

### 1.3 XML sitemap behavior

- Implement App Router `sitemap.ts` using the approved canonical base URL.
- Include only canonical, indexable public URLs.
- Static implementation derives detail URLs from the typed static content source.
- Do not include query strings, preview URLs, placeholder records, auth routes, private routes, or non-canonical aliases.
- Later adapters must include only `published` records and use `updated_at`/publication timestamps for `lastModified`.
- Sitemap output must remain deterministic in tests.

### 1.4 Robots behavior

- Implement App Router `robots.ts`.
- Local/Preview/staging: disallow crawling and emit noindex metadata.
- Production with placeholder content: noindex until explicit launch approval.
- Approved production: allow public routes, link the canonical sitemap, and disallow only genuinely non-public/operational paths.
- Robots rules are not a security boundary.

## 2. Navigation structure

### 2.1 Primary navigation

Order reflects typical visitor intent:

1. Home
2. Plan Your Visit
3. About
4. Ministries
5. Sermons
6. Events
7. Courses
8. Service Times
9. Contact

Rules:

- The church logo/name links to Home.
- Desktop navigation is visible at the approved content-fit breakpoint.
- Mobile navigation uses one accessible disclosure/menu component.
- Current-page state uses `aria-current="page"` and a visual treatment that does not rely on color alone.
- Do not display Login, Register, Member, Profile, or Admin navigation while Authentication is paused.
- Do not use dropdowns for the first implementation; seven clear top-level destinations are manageable and more robust.
- Header includes a “Skip to main content” link as the first focusable element.

### 2.2 Footer navigation

Footer groups:

```text
Church
  About
  Ministries
  Service Times

What’s On
  Events
  Courses

Connect
  Contact
  Approved address/contact details (placeholder-labeled initially)

Legal
  Privacy notice (only when approved; no invented legal copy)
  Accessibility statement (future approved page or contact reference)
```

Do not link to missing legal or identity pages. Placeholder footer content must be visibly marked and excluded from production launch.

### 2.3 Contextual navigation

- Breadcrumbs on ministry, event, and course detail pages.
- “Back to all…” link after breadcrumb or at page end.
- Related-content sections only when the static content explicitly defines relationships; no algorithmic recommendations.
- Home uses direct calls to Service Times, Events, Ministries, Courses, and Contact.

### 2.4 URL and link rules

- Lowercase kebab-case routes and slugs.
- Internal links use Next.js `Link`.
- Every linked destination exists; no `#` placeholder links.
- External links clearly identify destination when context is ambiguous and do not force a new tab.
- Telephone and email links appear only when approved real values exist.
- Slugs are content identifiers, not database keys; future content records retain stable UUIDs separately.

## 3. Page hierarchy and content model

### 3.1 Global page pattern

```text
Skip link
Site header and primary navigation
Main
  Optional breadcrumb
  Page heading/hero
  Page-specific sections
  Contextual next action
Site footer
```

Each page has one clear `h1`, sequential section headings, and a unique purpose.

### 3.2 Home `/`

Purpose: orient a first-time visitor and surface the most important next steps.

Hierarchy:

1. Hero: approved church identity, concise welcome, primary action to Service Times, secondary action to About.
2. Service Times summary: times, location placeholder, accessibility/arrival note.
3. Welcome/About summary.
4. Featured Ministries: curated static items.
5. Upcoming Events: next three static placeholder records in chronological order.
6. Featured Courses: curated static items.
7. Contact/visit invitation.

Avoid carousels, auto-playing media, background video, and unnecessary animation.

### 3.3 About `/about`

Purpose: explain who the church is.

Hierarchy:

1. Introduction.
2. Mission and values.
3. Beliefs/identity summary, only after approved church copy.
4. History/community context.
5. Leadership introduction, only with approved names/images/content.
6. Next steps: Ministries, Service Times, Contact.

The placeholder version uses neutral labels and must not invent doctrine, history, affiliations, leaders, or safeguarding claims.

### 3.4 Ministries `/ministries`

Purpose: help visitors understand approved ministry areas.

Hierarchy:

1. Introduction.
2. Ministry card grid.
3. Participation/contact guidance.

Static ministry fields:

```text
id
slug
name
summary
descriptionSections[]
audienceLabel (optional)
meetingInformation (optional placeholder)
image
imageAlt
isFeatured
```

### 3.5 Ministry detail `/ministries/[ministrySlug]`

Purpose: provide focused information about one ministry.

Hierarchy:

1. Breadcrumb.
2. Ministry title and summary.
3. Approved image.
4. Structured description sections.
5. Audience/meeting information when approved.
6. Contact next step without collecting data on the page.

Unknown slugs return the framework 404 and are not indexed.

### 3.6 Events `/events`

Purpose: show upcoming public church events.

Hierarchy:

1. Introduction and timezone statement.
2. Upcoming event list sorted by start date.
3. Empty state for no upcoming events.
4. Past events are omitted in the initial build rather than adding archive/filter scope.

Static event fields align with the future database model:

```text
id
slug
title
summary
descriptionSections[]
locationName
address (optional)
startsAt ISO string with offset
endsAt ISO string with offset (optional)
timezone IANA identifier
image
imageAlt
status ('published' in adapter output)
```

### 3.7 Event detail `/events/[eventSlug]`

Purpose: provide complete information for one public event.

Hierarchy:

1. Breadcrumb.
2. Title and summary.
3. Date/time and explicit timezone.
4. Location/address.
5. Approved image.
6. Description sections.
7. Contact/attendance note.

Each production event gets one unique canonical leaf URL. Do not emit Event structured data for placeholder, cancelled, private, invite-only, or inaccurate records.

### 3.8 Courses `/courses`

Purpose: allow visitors to browse published public course summaries without implementing enrolment.

Hierarchy:

1. Introduction.
2. Course card grid/list.
3. Clear note that enrolment/member functionality is not part of this static public increment.
4. Empty state.

Static public-course fields:

```text
id
slug
title
summary
descriptionSections[]
image
imageAlt
isFeatured
status ('published' in adapter output)
```

Do not include lessons, resources, progress, enrolment actions, or member-only content.

### 3.9 Course detail `/courses/[courseSlug]`

Purpose: describe one public course.

Hierarchy:

1. Breadcrumb.
2. Course title and summary.
3. Approved image.
4. Public description sections.
5. Non-interactive participation/contact guidance.

No fake “Enrol” button or broken login link is allowed while Authentication is paused.

### 3.10 Service Times `/service-times`

Purpose: answer when and where services happen.

Hierarchy:

1. Service Times heading and short introduction.
2. Repeating service-time cards.
3. Location/address and map-link integration point.
4. Arrival, parking, children, accessibility, and online-service information only when approved.
5. Contact next step.

Static fields:

```text
id
name
dayOfWeek
startTime local display string
timezone
locationName
addressLines[]
notes[]
displayOrder
```

Do not guess times or address. Placeholder values are clearly labeled and noindexed.

### 3.11 Contact `/contact`

Purpose: present approved contact channels and explain what the form will eventually do.

Hierarchy:

1. Approved public contact methods.
2. Location/service link.
3. Emergency and sensitive-information warning after approved wording.
4. Contact-form visual placeholder.

First implementation rules:

- No Route Handler, Server Action, email provider, database insert, or Supabase call.
- The placeholder form must not silently discard submitted information.
- Do not render form controls, including disabled controls.
- Display the exact message “Online contact form coming soon.”
- Show approved contact channels and clearly identified placeholder messaging only.
- Do not collect any user-entered data until privacy, retention, abuse protection, delivery, and ownership are approved.

## 4. Folder structure

```text
src/
  app/
    (public)/
      layout.tsx
      page.tsx
      about/page.tsx
      ministries/
        page.tsx
        [ministrySlug]/page.tsx
      events/
        page.tsx
        [eventSlug]/page.tsx
      courses/
        page.tsx
        [courseSlug]/page.tsx
      service-times/page.tsx
      contact/page.tsx
    robots.ts
    sitemap.ts
    not-found.tsx
    opengraph-image.tsx or approved static asset
    icon.* / apple-icon.* after brand approval
  modules/
    public-site/
      components/
      content/
        about.ts
        ministries.ts
        service-times.ts
        site-settings.ts
      repositories/
        ministry-repository.ts
        static-ministry-repository.ts
      schemas/
      types/
      index.ts
    events/
      components/
      content/events.ts
      repositories/
        event-repository.ts
        static-event-repository.ts
      schemas/
      types/
      index.ts
    learning/
      components/public/
      content/courses.ts
      repositories/
        public-course-repository.ts
        static-public-course-repository.ts
      schemas/
      types/
      index.ts
  components/
    layout/
      SiteHeader.tsx
      PrimaryNavigation.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
      Container.tsx
    ui/
      ButtonLink.tsx
      Card.tsx
      SectionHeading.tsx
      Breadcrumbs.tsx
      EmptyState.tsx
      ResponsiveImage.tsx
  lib/
    content/
      content-source.ts
    seo/
      metadata.ts
      structured-data.ts
      urls.ts
    dates/
      format-event-date.ts
  test/
    fixtures/public-content.ts
tests/
  e2e/
    public-navigation.spec.ts
    public-pages.spec.ts
    public-accessibility.spec.ts
    public-seo.spec.ts
```

Rules:

- Route files compose pages and metadata; they do not own reusable business/content logic.
- `public-site` owns church/about/ministry/service-time content.
- `events` owns event presentation and future event data access.
- `learning` owns public course presentation and future course data access.
- Shared components remain domain-neutral and accessible.
- Each module has a deliberate public `index.ts`; deep cross-module imports are prohibited.
- Static fixtures are typed and validated at build/test time.
- No file in this feature imports `@supabase/*`, the paused identity module, auth/session helpers, or database types.

## 5. Component architecture

### 5.1 Composition layers

```text
Route/page
  -> page template / domain section
    -> domain cards and content blocks
      -> shared layout/UI primitives
```

Data flows downward as serializable typed props. Components do not reach into static content modules implicitly; page/repository composition supplies content.

### 5.2 Global layout components

| Component           | Rendering             | Responsibility                                                                |
| ------------------- | --------------------- | ----------------------------------------------------------------------------- |
| `SiteHeader`        | Server                | Brand link, desktop navigation, mobile-navigation slot                        |
| `PrimaryNavigation` | Server                | Semantic desktop nav and current route model                                  |
| `MobileNavigation`  | Small Client leaf     | Accessible disclosure state only; closes on navigation/Escape; focus behavior |
| `SiteFooter`        | Server                | Approved grouped navigation and public contact summary                        |
| `Container`         | Server/presentational | Consistent max width and responsive gutters                                   |
| `SkipLink`          | Server                | First focus target; jumps to unique main landmark                             |

Only the mobile menu should require client JavaScript in the first implementation. Avoid a global client layout or navigation state store.

### 5.3 Shared UI primitives

- `ButtonLink`: link styled as primary/secondary action; never renders a button for navigation.
- `Card`: semantic wrapper without forcing heading level.
- `SectionHeading`: optional eyebrow, heading, description; caller supplies semantic level.
- `Breadcrumbs`: ordered navigation list with `aria-label` and current item.
- `EmptyState`: clear heading/message/next action.
- `ResponsiveImage`: approved wrapper around `next/image` enforcing sizes, aspect ratio, and alt rules.
- `PlaceholderNotice`: development/static-content notice, excluded when real content is approved.

Avoid an oversized design system. Add a shared primitive only when at least two genuine consumers or an accessibility/boundary benefit exists.

### 5.4 Domain components

**Public site**

- `HeroSection`
- `ServiceTimesSummary`
- `ServiceTimeCard`
- `MinistryCard`
- `MinistryGrid`
- `ContentSections`
- `ContactChannels`
- `ContactFormPlaceholder`

**Events**

- `EventCard`
- `EventList`
- `EventDateTime`
- `EventLocation`
- `UpcomingEventsSection`

**Courses**

- `CourseCard`
- `CourseGrid`
- `FeaturedCoursesSection`

Domain components receive DTOs from repository interfaces. They never import storage/database clients.

### 5.5 Content repository interfaces

Define asynchronous interfaces now even though static adapters resolve immediately:

```text
MinistryRepository
  listActive()
  listFeatured(limit)
  findBySlug(slug)

EventRepository
  listUpcoming(referenceTime)
  listFeatured(referenceTime, limit)
  findPublishedBySlug(slug)

PublicCourseRepository
  listPublished()
  listFeatured(limit)
  findPublishedBySlug(slug)
```

Benefits:

- Pages remain stable when a CMS or Supabase replaces static files.
- Publication filtering is centralized.
- Static generation and future revalidation strategies are explicit.
- Tests can use in-memory adapters without mocking page internals.

Do not over-generalize into one universal content repository; domain differences remain explicit.

## 6. Responsive layout strategy

### 6.1 Mobile-first principles

- Start with a single-column reading order and enhance only when content benefits.
- Breakpoints are driven by content fit, not device labels.
- Use Tailwind design tokens and approved spacing/typography scales; avoid arbitrary values where a token exists.
- Maximum reading width for long-form text is approximately 60–75 characters.
- Page containers use responsive gutters and a deliberate maximum width.
- Grids use one column by default, two when cards remain readable, and three only at wider widths.

### 6.2 Layout behavior

| Pattern     | Small viewport          | Medium viewport                     | Wide viewport                           |
| ----------- | ----------------------- | ----------------------------------- | --------------------------------------- |
| Header      | Brand + menu disclosure | Brand + menu or fitted nav          | Full primary nav                        |
| Hero        | Text first, image below | Balanced stack/split based on image | Constrained two-column layout           |
| Card grids  | 1 column                | 2 columns                           | 3 columns maximum                       |
| Event card  | Stacked date/content    | Date block beside content           | Same, constrained line length           |
| Detail page | Single readable column  | Optional image/content split        | Content remains bounded, not full-width |
| Footer      | Stacked groups          | 2-column groups                     | 3–4 grouped columns                     |

### 6.3 Responsive safeguards

- No horizontal scrolling at 320 CSS pixels except deliberately scrollable content with accessible labeling.
- Content and functionality remain usable at 200% browser zoom and with WCAG text-spacing overrides.
- Touch targets meet WCAG 2.2 size requirements or valid spacing exceptions.
- Navigation does not depend on hover.
- Focused elements are never hidden behind a sticky header; use scroll margin where needed.
- Images reserve aspect-ratio space to prevent layout shift.
- Long event titles, ministry names, addresses, and URLs wrap safely.

## 7. SEO strategy

### 7.1 Metadata foundation

- Establish one validated canonical `SITE_URL` configuration for metadata generation; no request-host-derived canonical URLs.
- Root metadata defines approved site name, title template, default description, metadata base, social defaults, and icons after brand approval.
- Every page has a unique concise title and description based on approved visible content.
- Detail pages generate metadata from the same repository record used for visible content.
- Unknown/unpublished slugs call `notFound()` and emit no misleading metadata.
- Canonical URLs are absolute, normalized, and self-referential.
- Open Graph and social images use approved assets and meaningful dimensions/alt descriptions.

### 7.2 Content SEO

- One descriptive `h1` per page and logical headings.
- Clear introductory copy answers page intent without keyword stuffing.
- Link text describes destination; avoid repeated “Learn more” without accessible context.
- Event/course/ministry detail pages provide substantive unique content before indexing.
- Address, service time, event date, and contact information must be consistent across visible content and structured data.
- Do not publish placeholder lorem ipsum, invented names, or thin duplicate detail pages to production search.

### 7.3 Structured data

Use JSON-LD generated from validated content, never hand-concatenated untrusted strings.

Planned types after real-content approval:

- `Organization` and, where semantically accurate, `Church`/place information on Home or About.
- `Event` only on individual eligible public event detail pages with accurate name, start/end time including offset, status, location, image, description, organizer, and canonical URL.
- `BreadcrumbList` on detail pages.

Do not:

- Emit structured data for placeholders.
- Mark service times as Events.
- Mark private/invite-only/course-member activity as public Event rich-result content.
- Add reviews, ratings, offers, prices, or attendance claims that are not visibly present and accurate.

Validate structured data before launch using schema validation and search-engine rich-result tools where eligible.

### 7.4 Technical SEO

- Static HTML for all first-implementation routes.
- `sitemap.ts` and `robots.ts` follow environment/content approval state.
- Accessible semantic landmarks and crawlable internal links.
- Custom 404 with navigation back to valid public areas.
- No redirect chains, duplicate slash/case variants, or query-parameter index pages.
- Monitor broken links, metadata uniqueness, canonical validity, and indexed coverage before launch.

## 8. Accessibility considerations

Target WCAG 2.2 Level AA.

### 8.1 Structure and navigation

- Semantic `header`, `nav`, `main`, `section`, `article`, `aside`, and `footer` where appropriate.
- One unique main landmark and one meaningful `h1` per page.
- Logical heading hierarchy based on document structure, not visual size.
- Skip link is visible on focus and targets the main content.
- Repeated navigation has consistent order and naming.
- Breadcrumbs use an ordered list, accessible label, and current-page indication.
- Current navigation is conveyed by text/shape and `aria-current`, not color alone.

### 8.2 Keyboard and focus

- Every control and link is keyboard operable with a clearly visible focus indicator.
- Mobile menu supports Enter/Space, Escape, focus return, and truthful expanded state.
- Opening the mobile menu does not create a keyboard trap; background interaction behavior is deliberate.
- DOM order matches visual and reading order at every breakpoint.
- No hover-only content or interaction.

### 8.3 Visual presentation

- Text, large text, controls, icons, focus indicators, and non-text UI meet applicable contrast thresholds.
- Color is never the only way to communicate status or selection.
- Text scales to 200%; layout survives text spacing changes.
- Motion is minimal and respects `prefers-reduced-motion`.
- No auto-playing, flashing, parallax, or continuously animated content.
- Touch targets meet WCAG 2.2 sizing/spacing requirements.

### 8.4 Images and media

- Informative images have concise contextual alt text.
- Decorative images use empty alt and do not repeat adjacent text.
- Logos use the church name as appropriate.
- Image captions and credit/rights information are available when required.
- No text is baked into images when HTML text can convey it.
- Future video/audio requires captions, transcripts, and accessible controls before publication.

### 8.5 Dates, locations, and content

- Event dates use semantic `time` elements with machine-readable ISO values.
- Visible event times include clear timezone/location context.
- Addresses are readable text; maps are optional enhancements, never the only location information.
- Directions such as “click the card on the right” are avoided.
- Plain language, short paragraphs, descriptive headings, and understandable link labels.

### 8.6 Contact placeholder

- Disabled controls, if shown, are accompanied by visible explanatory text and are not the only contact path.
- The placeholder must not appear to submit successfully.
- Future form fields require labels, autocomplete, instructions, error associations, error summary, pending/success states, and accessible bot protection.

### 8.7 Verification

- ESLint/accessibility rules remain enabled.
- Automated accessibility scans for every page template.
- Manual keyboard review at mobile and desktop widths.
- Manual representative screen-reader review for navigation, cards, detail pages, dates, and contact placeholder.
- Zoom, text-spacing, high-contrast/forced-colors, and reduced-motion checks.

## 9. Performance strategy

### 9.1 Rendering and JavaScript

- Generate every first-implementation public page statically at build time.
- Server Components are the default.
- Only mobile-navigation disclosure is a Client Component unless evidence justifies another boundary.
- No global client state, analytics SDK, animation framework, carousel, map embed, chat widget, CMS runtime, or Supabase client.
- Static detail routes use `generateStaticParams` from validated static content.

### 9.2 Core Web Vitals targets

At the 75th percentile after launch:

- LCP: ≤ 2.5 seconds.
- INP: ≤ 200 milliseconds.
- CLS: ≤ 0.1.

Pre-launch lab budgets on representative mobile throttling:

- Lighthouse Performance, Accessibility, Best Practices, and SEO scores each ≥ 90, with Accessibility targeted at 100 for known automated checks.
- No unexpected layout shift from images, fonts, navigation, or cards.
- Initial public pages have no unnecessary third-party requests.
- Route-specific client JavaScript remains at the minimum produced by the mobile navigation boundary; measure and record actual bundle output rather than setting an arbitrary unmeasured claim.

### 9.3 Fonts and CSS

- Prefer a system stack for the placeholder build.
- If approved brand fonts are later added, use `next/font`, subset required scripts, minimize weights/styles, and avoid layout shift.
- Tailwind utilities use approved tokens and compile only referenced styles.
- Avoid large global CSS rules and duplicated arbitrary values.

### 9.4 Data and caching

- Static source content produces immutable build artifacts.
- No runtime fetch for first implementation.
- Public assets use framework/CDN caching with content-addressed build output.
- Future repositories define intentional revalidation; do not add broad whole-site invalidation now.

### 9.5 Measurement

- Record production build route output and client bundle analysis where available.
- Run Lighthouse/Playwright performance smoke checks on Home, Events, event detail, and Contact.
- Test on low-end mobile emulation and slow network conditions.
- After launch, use privacy-approved field/CrUX monitoring; do not add analytics without separate approval.

## 10. Image strategy

### 10.1 Placeholder assets

- Prefer purpose-made neutral local placeholder assets with no real-person likeness, copyrighted stock imagery, fake church logo, or misleading location.
- A CSS color/shape treatment is preferable to arbitrary stock photography when approved assets are unavailable.
- Placeholder assets must be clearly replaceable and excluded from production launch acceptance.

### 10.2 File and content rules

- Store source-controlled public placeholder images under a deliberate `public/images/...` hierarchy or import local assets where static imports improve metadata.
- Use lowercase kebab-case filenames describing content, not `image1`.
- Raster photos: AVIF/WebP output through `next/image` where supported; retain an appropriate high-quality source.
- Logos/icons: approved SVG only after security/brand review; sanitize third-party SVG.
- Do not use base64-heavy inline images or remote image hosts in the first implementation.
- Track license, photographer/creator, consent, expiry, and allowed use outside image metadata when real assets arrive.

### 10.3 Responsive image behavior

- Use `next/image` with intrinsic dimensions or `fill` inside a sized aspect-ratio container.
- Supply accurate `sizes` matching actual layout widths.
- Preload/priority only the true above-the-fold LCP image, normally one per page.
- Lazy-load below-fold images.
- Avoid serving desktop-size images to small screens.
- Use consistent aspect ratios for card collections to prevent layout shift.

Recommended source aspect ratios:

- Hero/social: 16:9 with safe crop area.
- Cards: 4:3 or 3:2, consistent within a collection.
- Portrait/leadership: approved consistent portrait ratio only when that content is introduced.
- Open Graph: 1200×630 or current platform-approved equivalent.

### 10.4 Alt-text ownership

- Content records store `imageAlt` separately from file path.
- Editors/content owners decide whether an image is informative or decorative.
- Alt text describes purpose in page context; it does not begin with “image of” or duplicate the caption.
- Future CMS validation requires alt text or an explicit decorative flag.

## 11. Future CMS integration points

No CMS is selected or connected in Feature 2.

### 11.1 Adapter boundary

Static repositories implement domain interfaces. A future CMS adapter can replace them without changing route/component contracts:

```text
Page
  -> domain repository interface
      -> static source adapter (Feature 2)
      -> future CMS adapter (separately approved)
      -> future Supabase adapter (separately approved)
```

### 11.2 CMS-ready content requirements

- Stable UUID separate from slug.
- Draft/published/archived state.
- Slug uniqueness and redirect history if slugs change.
- Title, summary, structured content sections, and SEO title/description.
- Image asset reference, alt text/decorative flag, rights/credit metadata.
- Publication and update timestamps.
- Typed dates/timezones for events and service times.
- Preview workflow that cannot leak drafts or production secrets.
- Constrained content blocks rather than unrestricted raw HTML.
- Sanitization at trusted ingestion/rendering boundaries.
- On-demand revalidation for affected list/detail/sitemap routes after publish/unpublish.

### 11.3 CMS decision gate

Before selecting a CMS, document:

- Editors and approval workflow.
- Hosting/data residency/privacy needs.
- Accessibility of authoring interface and generated markup.
- Preview security.
- Asset management and image transformation.
- Webhook authentication and retry behavior.
- Cost, vendor lock-in, backup/export, and operational ownership.

The Version 1 project plan does not authorize a general-purpose CMS; adding one requires Product Owner and Human Technical approval plus an ADR.

## 12. Future Supabase integration points

Feature 2 must not connect to Supabase. The following are documented seams only.

### 12.1 Events

Future `SupabaseEventRepository`:

- Reads only rows with `status = 'published'` and valid publication timing.
- Maps database records to the same `PublicEvent` DTO used by static components.
- Uses canonical UUID relationships and mutable slugs only for routing.
- Sorts using `starts_at` and displays using stored IANA timezone semantics.
- Triggers targeted revalidation after administrator publish/unpublish.
- Emits structured data only for valid public event records.

### 12.2 Courses

Future `SupabasePublicCourseRepository`:

- Reads only published public course fields.
- Never exposes draft lessons, private resources, enrolments, progress, or member data.
- Maps to the same `PublicCourse` DTO.
- Uses RLS/public-read policy plus server-side publication filters as defense in depth.
- Revalidates catalogue/detail/sitemap routes after publication changes.

### 12.3 Ministries and service times

- Remain source-controlled if editing frequency and ownership do not justify database management.
- If administrator editing is approved, add explicit domain tables/repositories rather than a generic key-value content table.
- Public reads expose only active/published records.

### 12.4 Assets

- Optional future `site-assets` bucket is public only for deliberately public approved media.
- Private lesson/member resources never enter the public bucket.
- Administrator upload requires file validation, permissions, audit, alt/rights metadata, and targeted content revalidation.

### 12.5 Contact

Contact integration is a separate security/privacy increment:

- Prefer a rate-limited server endpoint; never allow anonymous direct table inserts.
- Decide deliver-and-discard versus retained `contact_submissions` before implementation.
- No public SELECT policy.
- Apply bot protection, bounded fields, redacted logs, restricted access, retention/deletion job, delivery monitoring, and emergency/sensitive-data warning.
- Requires Human Security & Privacy approval.

### 12.6 Authentication isolation

- Public pages do not initialize an Auth client, inspect cookies, or refresh sessions.
- Future global header identity controls must be added only after Authentication resumes and is verified.
- Static public caching must remain isolated from any response that sets auth cookies or contains member data.

## 13. Testing strategy

### 13.1 Unit tests with Vitest

- Static content schema validation and unique IDs/slugs.
- Repository list, featured, chronological sorting, publication filtering, and slug lookup.
- Event date/time formatting across timezone and date-range cases.
- Canonical URL normalization.
- Page metadata generation and title/description uniqueness.
- Sitemap includes exact approved static routes and excludes placeholders/non-indexable records as configured.
- Structured-data serializers omit absent data and escape/serialize safely.
- Image metadata requires alt text or explicit decorative state.
- Navigation model contains unique existing paths in approved order.

### 13.2 Component tests

- Header and desktop navigation landmarks/labels/current state.
- Mobile menu disclosure, keyboard activation, Escape, focus return, and accurate expanded state.
- Breadcrumb semantics.
- Card heading/link composition without nested interactive controls.
- Event semantic time/date and location rendering.
- Empty states.
- Contact placeholder cannot submit or imply success.
- Image alt/decorative behavior and sizes contract.

### 13.3 Playwright journeys

Run against the static production build where practical:

1. Navigate from Home to every primary destination on desktop.
2. Open/close mobile menu via keyboard and touch-sized control; follow each destination.
3. Open ministry, event, and course cards; verify breadcrumb/back navigation and canonical URL.
4. Unknown detail slugs return accessible 404.
5. Home calls to Service Times and Contact work.
6. Contact placeholder visibly states it is unavailable and sends no network mutation.
7. All pages have one `h1`, unique title, description, canonical, landmarks, and no broken internal links.
8. Placeholder/preview robots behavior is noindex.
9. Sitemap contains only expected routes.
10. Desktop and representative mobile viewport screenshots check overflow and layout regressions.

### 13.4 Accessibility testing

- Automated accessibility scan of every page template and at least one detail route per domain.
- Keyboard-only primary/mobile navigation and all page links.
- Screen-reader smoke review of Home, event detail, Service Times, and Contact.
- 200% zoom, 320 CSS pixel viewport, text-spacing override, forced-colors/high-contrast, and reduced-motion checks.
- Contrast evaluation for every approved token combination.
- Axe/automated checks are necessary but not sufficient.

### 13.5 SEO testing

- Static metadata snapshot/behavior tests.
- Canonical URLs use only approved base domain and correct paths.
- No duplicate titles/descriptions among indexable pages.
- JSON-LD parses and matches visible content; placeholders emit none.
- Robots and sitemap differ correctly by environment/launch flag.
- Validate eligible real Event/Organization JSON-LD with external tools before launch.
- Crawl built output for broken links and orphan pages.

### 13.6 Performance testing

- Production build and route-render classification.
- Bundle analysis confirms only intended Client Component boundaries.
- Lighthouse on Home, list, detail, Service Times, and Contact templates.
- Verify image dimensions, `sizes`, LCP prioritization, and absence of CLS.
- Slow-network/low-end mobile checks.
- Enforce no unexpected third-party requests.

### 13.7 CI gates

- Prettier check, zero-warning ESLint, strict TypeScript.
- Vitest unit/component tests.
- Production Next.js build.
- Playwright public smoke/accessibility/SEO checks on Chromium for pull requests.
- Broader Firefox/WebKit/mobile matrix on protected branch or scheduled workflow.
- Dependency and secret scans.
- No database or local Supabase job is required for this static feature; paused Authentication migrations are not changed or claimed as verified.

## 14. Acceptance criteria

### Scope and content

- [ ] Home, About, Ministries, Events, Courses, Contact, and Service Times routes exist and render from typed static placeholder content.
- [ ] Ministry, event, and course detail pages are statically generated from unique placeholder slugs.
- [ ] Placeholder content is conspicuously labeled and cannot be mistaken for approved church facts.
- [ ] No production launch occurs with invented names, doctrine, history, leaders, service times, addresses, events, courses, contact details, or image rights.
- [ ] Contact does not collect, send, or persist data and clearly states that the online form is unavailable.
- [ ] No enrolment, lesson, progress, resource, member, administrator, payment, donation, or other out-of-scope functionality is present.

### Isolation

- [ ] Feature 2 adds no Supabase/database queries, migrations, Storage operations, authentication/session checks, protected routes, or identity UI.
- [ ] Authentication files and paused unverified migrations remain untouched.
- [ ] Public route output contains no member data or auth-dependent cache behavior.
- [ ] No Login/Register links target unfinished routes.

### Navigation and hierarchy

- [ ] Primary navigation contains Home, About, Ministries, Events, Courses, Service Times, and Contact in the approved order.
- [ ] Desktop and mobile navigation expose the same destinations.
- [ ] Current route, skip link, landmarks, and detail-page breadcrumbs are correct.
- [ ] All internal links resolve; unknown detail slugs return the accessible 404.
- [ ] Each page has one meaningful `h1` and a logical heading hierarchy.

### Responsive UI

- [ ] All templates work without horizontal overflow at 320 CSS pixels and through supported desktop widths.
- [ ] Layout remains usable at 200% zoom and with WCAG text-spacing overrides.
- [ ] Card grids, hero, header, footer, dates, locations, and long text adapt according to the responsive strategy.
- [ ] Touch targets and focus visibility meet WCAG 2.2 requirements.
- [ ] Only the justified mobile-navigation boundary requires client JavaScript.

### SEO

- [ ] Every page has a unique approved title, description, and canonical URL strategy.
- [ ] App Router sitemap and robots outputs match the environment/content-approval policy.
- [ ] Placeholder/preview content is noindex and excluded from misleading structured data.
- [ ] Eligible real content later maps to Organization/Church, Event, and Breadcrumb structured-data seams without changing components.
- [ ] Metadata, sitemap, structured data, and internal links pass automated tests.

### Accessibility

- [ ] Public templates meet agreed WCAG 2.2 AA requirements in automated and manual review.
- [ ] Navigation is fully keyboard operable; mobile menu supports Escape, correct focus, and truthful state.
- [ ] Images have accurate alt or explicit decorative treatment.
- [ ] Dates/times use semantic values and visible timezone context.
- [ ] Content does not rely on color, position, hover, motion, or maps alone.
- [ ] Contact placeholder cannot create a false success or silently discard information.

### Performance and images

- [ ] All first-implementation routes are statically generated.
- [ ] Production build passes and confirms no unintended dynamic/auth data dependency.
- [ ] LCP, INP, and CLS meet the stated target strategy in representative measurement.
- [ ] Lighthouse budgets are met on each page template or any exception is documented and approved.
- [ ] Images use approved local assets, explicit dimensions/aspect ratios, correct `sizes`, responsive optimization, and minimal priority loading.
- [ ] No unapproved third-party scripts, embeds, fonts, image hosts, analytics, or runtime content services are added.

### Architecture and future integration

- [ ] Static content adapters implement deliberate ministry, event, and public-course repository interfaces.
- [ ] Pages/components depend on DTOs/interfaces rather than static-file or future database implementation details.
- [ ] Future CMS/Supabase adapters can replace the source without rewriting route/component contracts.
- [ ] No generic CMS, key-value content table, raw HTML block system, or premature infrastructure is introduced.

### Testing and review

- [ ] Formatting, lint, type check, unit/component tests, production build, Playwright public journeys, accessibility checks, SEO tests, dependency audit, and secret scan pass.
- [ ] Test evidence records exact commands/results and identifies any unrun manual/external checks.
- [ ] Product/UX, Accessibility, Architecture, and Quality reviews are complete.
- [ ] Human Product Owner or delegate approves the implementation before merge/release.

## 15. Proposed implementation sequence and ownership

No implementation begins until this plan is approved.

| Phase | Work package                                                                              | Accountable AI role                     | Required review                             |
| ----- | ----------------------------------------------------------------------------------------- | --------------------------------------- | ------------------------------------------- |
| 1     | Approve sitemap, placeholder content schema, brand token placeholders, and noindex policy | Product Analyst / Delivery Director     | Product Owner, UX, Accessibility            |
| 2     | Build static repository interfaces/adapters and validation tests                          | Public Website Engineer / Architect     | Quality, Architecture                       |
| 3     | Build shared layout, header/navigation/footer, tokens, skip link, and primitives          | Public Website Engineer / UX Engineer   | Accessibility, Quality                      |
| 4     | Build Home, About, Ministries, and Service Times                                          | Public Website Engineer                 | Product, Accessibility, Quality             |
| 5     | Build Events and Courses lists/details from static adapters                               | Public Website + Events/Learning owners | Architecture, SEO, Quality                  |
| 6     | Build Contact placeholder and accessible 404                                              | Public Website Engineer                 | Product, Privacy, Accessibility             |
| 7     | Add metadata, sitemap, robots, canonical, social, and structured-data seams               | Next.js Platform Engineer               | SEO/Product, Security, Quality              |
| 8     | Optimize images/responsive behavior/performance                                           | Public Website + Performance Engineers  | UX, Accessibility, Quality                  |
| 9     | Complete Vitest/Playwright/accessibility/SEO/performance verification and documentation   | Quality Engineers                       | All affected owners, Human Product approver |

After every implementation phase, run relevant tests, lint/type checks, and a production build; fix failures before proceeding. Authentication remains paused throughout.

### Approval checkpoint

The plan was approved with the amendments recorded above. Implementation may proceed through the phased verification gates. Production release remains separately human-approved.
