# KING VIRTUOUS --- Project Context & AI Agent Handoff

> **Purpose:** This document is the central handoff reference for the
> King Virtuous website and business-management platform. Give it to any
> AI coding agent or developer together with access to the current
> repository.
>
> **Critical rule:** This document records plans and decisions. It does
> not prove that a feature has been implemented. Always inspect the
> repository, migrations, tests, deployment configuration, and live
> environment before reporting implementation status.

  -------------------------------------------------------------------------
  Document field                      Value
  ----------------------------------- -------------------------------------
  Project                             King Virtuous

  Document                            `KING_VIRTUOUS_PROJECT_CONTEXT.md`

  Document status                     Initial project context and
                                      requirements baseline

  Planning status                     Phase 1 approved and in progress
                                      (local foundation verified)

  Last context update                 2026-12-26

  Business timezone                   `Africa/Lagos` (WAT, UTC+1)

  Existing public site                https://kingvirtuousdev.netlify.app

  Primary language                    English

  Budget constraint                   Free tiers/free plans only for now
  -------------------------------------------------------------------------

------------------------------------------------------------------------

# 1. How to use this document

This file is intended to let a new AI agent understand the project
without relying on the full history of previous conversations.

At the start of every development session, an agent must:

1.  Read this document completely, including the decision register and
    current status.
2.  Inspect the repository structure, package manifests, lockfiles,
    source code, migrations, tests, environment templates, and
    deployment configuration.
3.  Compare the real repository state with the plans in this document.
4.  Identify the current approved development phase and the next
    smallest useful task.
5.  Ask for clarification if a conflict or consequential uncertainty
    cannot be resolved from the repository or this document.
6.  Avoid implementing anything until the project owner has authorised
    implementation.

At the end of meaningful work, the agent must update this file and any
more specific technical documentation affected by the change.

## 1.1 Status vocabulary

Use these labels consistently:

-   **Confirmed:** Explicitly agreed by the project owner.
-   **Proposed:** A recommendation that has not yet been approved.
-   **Pending:** A decision or configuration is still needed.
-   **To verify:** Requires current documentation review, compatibility
    testing, or a proof of concept.
-   **Planned / Not started:** Agreed or intended work that has not been
    implemented.
-   **In progress:** Work has actually begun.
-   **Completed --- verified:** Implemented and supported by appropriate
    tests or direct verification.
-   **Blocked:** Cannot proceed until a dependency, decision, or
    external condition is resolved.
-   **Deferred:** Intentionally postponed.

Never mark a feature completed merely because it is specified here.

------------------------------------------------------------------------

# 2. Project overview

## 2.1 What King Virtuous is

King Virtuous is a personal brand and professional portfolio for a
**Full-Stack Developer and UI/UX Designer**, combined with a private,
single-administrator business-management dashboard.

It is not intended to be presented as a generic web-development agency.
The public website should communicate the owner's professional identity,
skills, approach, work, services, and ideas. The private dashboard
should support the operational side of independent professional work.

The platform has two connected but distinct experiences:

1.  **Public website:** A polished, responsive personal-brand website
    through which visitors can discover the owner, explore work and
    services, read articles, and submit enquiries.
2.  **Private admin platform:** A secure workspace for managing
    enquiries, clients, projects, tasks, proposals, invoices, payments,
    expenses, website content, media, audience records, analytics,
    notifications, and backups.

## 2.2 Objectives

### Public-facing objectives

-   Establish a recognisable and credible personal brand.
-   Present professional work and case studies clearly.
-   Explain available services.
-   Publish useful articles and project breakdowns.
-   Make it easy for prospective clients or collaborators to make
    contact.
-   Provide a strong experience on phones, tablets, and desktops.
-   Support search-engine discovery and social sharing.

### Business-management objectives

-   Keep enquiries and follow-ups organised.
-   Track clients, projects, milestones, and tasks.
-   Prepare and manage professional proposals.
-   Create invoices and record payments manually.
-   Track income and expenses in multiple currencies.
-   Manage public website content without routinely editing source code.
-   Maintain private records, activity history, and recoverable backups.
-   Provide useful business and website analytics while respecting
    privacy.

## 2.3 Owner and professional context

The owner is developing skills in software development, design, and
data-related fields. Do not exaggerate expertise, experience, project
maturity, client history, or achievements. The website must use accurate
information supplied or approved by the owner.

The owner is a university student studying Data Science at the Federal
University of Technology, Akure (FUTA), Nigeria. This context may inform
approved biography content, but do not publish personal details without
the owner's approval.

## 2.4 Existing resources

-   Existing website: https://kingvirtuousdev.netlify.app
-   The owner has a GitHub account and existing repositories.
-   Some brand assets exist but need improvement.
-   A professional portrait is expected to be supplied by the owner. Do
    not generate or use a fabricated portrait as if it were the owner.
-   Exact repository names, account identifiers, credentials, and asset
    paths must be obtained from the owner or inspected in the
    repository; do not invent them.

------------------------------------------------------------------------

# 3. Non-negotiable project constraints

## 3.1 Free-only services and tools

**All technologies, hosting, integrations, tools, and external services
must use genuinely usable free tiers or free plans for now.** The owner
cannot currently pay for subscriptions.

Agents must:

-   Prioritise free services that can support a practical initial
    implementation.
-   Explain relevant quotas, limits, data-retention rules, inactivity
    policies, verification requirements, and possible service
    restrictions.
-   Verify current prices and free-tier terms before adopting a
    provider.
-   Never assume that a provider's free tier will remain unchanged
    forever.
-   Never enable paid usage, automatic upgrades, or billable features
    without explicit owner approval.
-   Never describe a paid subscription as necessary for launch.
-   Avoid designs that silently begin incurring charges when a quota is
    exceeded.
-   Clearly identify any card-verification requirement and whether it
    can lead to charges or automatic subscription activation.
-   Prefer a free subdomain initially; purchasing a custom domain is not
    a launch requirement.

The owner may accept debit-card verification only where it does not
create charges or automatically activate a paid subscription. Verify the
exact terms rather than assuming.

A service that advertises a free tier is not automatically suitable.
Assess whether its limits can support the intended workload.

## 3.2 No implementation without approval

Planning has been completed and a project specification has been
prepared. **Do not start coding, install dependencies, deploy
applications, change infrastructure, or generate implementation prompts
until the owner explicitly approves implementation.**

Once implementation is approved, work only within the authorised phase
and scope.

## 3.3 No fabricated information

Never invent:

-   Clients, testimonials, endorsements, or commissions.
-   Project outcomes, metrics, or achievements.
-   Professional experience or credentials.
-   API keys, secrets, account details, or configuration values.
-   Successful tests, deployments, backups, or integrations.
-   Provider availability, pricing, or free-tier limits.

Mark unknowns as pending or to verify.

## 3.4 Privacy and security

Private business information must remain private. Enquiry attachments,
client notes, proposals, invoices, financial records, admin data,
authentication data, and backups must not be publicly exposed or
unnecessarily included in analytics.

------------------------------------------------------------------------

# 4. Brand identity and design direction

## 4.1 Brand personality and visual direction

Confirmed design preferences:

-   Vibrant, modern, and premium creative direction.
-   Pink, orange, and bright colours with a complementary supporting
    palette.
-   Clean, professional typography.
-   Modern layouts and grids.
-   Interactive but purposeful animations.
-   A creative symbol combined with the King Virtuous brand name for the
    logo.
-   A polished personal-brand presentation rather than a generic agency
    template.

The final colour tokens, font families, logo artwork, spacing scale, and
component specifications still need to be designed and approved.

## 4.2 Themes

-   Public website: light and dark themes.
-   Admin dashboard: light theme only, with a clean professional layout
    and colourful accents.

## 4.3 Navigation and interactions

-   Floating, rounded navigation bar.
-   Navigation becomes more compact after scrolling.
-   Main navigation: Work, About, Services, Insights, Contact, plus a
    prominent "Let's talk" action.
-   Subtle page transitions.
-   Custom cursor effects may be used on suitable desktop experiences,
    with graceful mobile and accessibility fallbacks.
-   Include a back-to-top control.
-   Include a floating WhatsApp contact action.

Do not allow animation or custom cursor behaviour to impair usability,
performance, keyboard access, or reduced-motion preferences.

## 4.4 Layout and responsiveness

-   Mobile-first design.
-   All important admin operations must be usable on phones.
-   Responsive layouts for mobile, tablet, laptop, and desktop.
-   Touch-friendly controls and tables that remain usable on small
    screens.
-   Clear hierarchy, readable text, and adequate contrast.

## 4.5 Photography and social channels

The owner intends to use LinkedIn, GitHub, Instagram, WhatsApp, and X.
Social links must be configurable through the CMS/settings rather than
hardcoded throughout the application.

Use the owner's real portrait only after it is supplied and approved.

------------------------------------------------------------------------

# 5. Public website requirements

## 5.1 Homepage

The planned homepage order is:

1.  Hero / creative introduction.
2.  About introduction.
3.  Selected projects.
4.  Services.
5.  Process.
6.  Technologies and tools.
7.  Insights.
8.  Call to action.
9.  Footer.

The hero should introduce the owner and professional positioning through
accurate personality, skills, and work-related content. Do not invent a
slogan or claims and present them as owner-approved.

The homepage should allow appropriate content to be edited through the
admin CMS.

## 5.2 About page or section

Present the owner's:

-   Professional journey.
-   Approach to development and design.
-   Skills and areas of interest.
-   Goals and direction.

All biographical claims must be supplied or approved by the owner.

## 5.3 Portfolio and case studies

### Required behaviour

-   Large featured-work showcase.
-   Project category filters.
-   No portfolio search feature is required.
-   Selecting a project opens a dedicated case-study page.
-   Project ordering is manually controlled in the admin dashboard.
-   Use a mix of large cards and interactive previews where appropriate.

### Project content

A project may contain:

-   Name and summary.
-   Detailed description.
-   Category.
-   Technologies used.
-   Screenshots and media.
-   Live demo URL.
-   Source-code URL, where available.
-   Case study and development process.
-   Relevant outcomes, only where factual and approved.

Do not invent client names, project metrics, testimonials, or delivery
claims. Project concepts and experimental work must be described
truthfully. Do not misrepresent a concept as commissioned client work.

## 5.4 Services

The public service offering contains five groups:

1.  **Business websites:** Company websites, personal portfolios, and
    landing pages.
2.  **E-commerce:** Online stores and shopping experiences.
3.  **Web applications:** Dashboards and custom full-stack applications.
4.  **Educational platforms:** School websites and educational
    management systems.
5.  **Website improvement:** Redesign, performance improvement,
    maintenance, and support.

Graphic design and branding work may appear in the portfolio but are not
to be advertised as standalone services under the agreed service list.

Service content should explain scope and value accurately. Avoid
promising features or delivery timelines that have not been confirmed.

## 5.5 Process section

Present the owner's working process in a clear way. The exact process
steps and wording are still to be supplied or approved. Do not invent a
fixed contractual process.

## 5.6 Technologies and tools

Show technologies and tools the owner actually uses or is actively
learning, with accurate proficiency language. Do not imply expert-level
experience without evidence and owner approval.

## 5.7 Blog / Insights

### Six planned categories

1.  Development tutorials.
2.  Project breakdowns and case studies.
3.  Design and UI/UX discussions.
4.  Technology and software engineering insights.
5.  Personal learning experiences.
6.  Industry opinions and discussions.

### Public blog functionality

-   Blog listing and individual article pages.
-   Search.
-   Categories and tags.
-   Featured images.
-   Author information.
-   Reading time.
-   Related posts.
-   SEO metadata and social previews.

### Publishing workflow

The admin CMS must support:

-   Drafts.
-   Preview.
-   Optional approval.
-   Scheduling.
-   Publish now.
-   Editing and updating published content.

The exact author/approval roles should remain compatible with a
single-admin launch. Do not create staff accounts merely to implement an
optional approval concept.

## 5.8 Contact and project enquiries

The contact experience should highlight WhatsApp and email, and provide
a detailed project enquiry form.

Planned form capabilities:

-   Contact details.
-   Project type and description.
-   Additional requirements.
-   Budget and timeline fields where appropriate.
-   Reference images and project-document attachments.
-   Validation and spam protection.
-   Clear submission confirmation.

Enquiries must be saved in the dashboard even when email delivery is not
configured or is temporarily unavailable.

Visitors should contact the owner privately through channels such as
WhatsApp, email, LinkedIn, or the enquiry form. **No client portal,
client login, invitation links, or client-facing workspace is
required.**

## 5.9 Other public functionality

-   Newsletter subscription.
-   Floating WhatsApp button.
-   Back-to-top control.
-   Custom 404 page.
-   Search-engine metadata.
-   Social sharing previews.
-   Privacy and cookie controls where applicable.
-   Accessible, responsive interactions.

------------------------------------------------------------------------

# 6. Admin dashboard requirements

## 6.1 General dashboard experience

Confirmed preferences:

-   One administrator account: the owner.
-   No public registration.
-   No staff accounts for the initial system.
-   No client accounts.
-   Fixed, collapsible left sidebar on larger screens.
-   Mobile navigation drawer.
-   Light-only dashboard theme.
-   Clean, professional interface with colourful accents.
-   Balanced spacing, cards, and detailed tables.
-   Important operations must work on mobile.

## 6.2 Proposed sidebar structure

This is the agreed organisational proposal; refine labels only with
owner approval.

  Group      Modules
  ---------- --------------------------------------------------------
  Overview   Dashboard
  Business   Clients, Enquiries, Projects, Tasks
  Sales      Proposals, Invoices
  Finance    Income, Expenses, Reports
  Website    Pages, Homepage, Portfolio, Services, Blog, Media, SEO
  Audience   Newsletter Subscribers, Testimonials
  Insights   Analytics, Activity Logs
  System     Notifications, Templates, Backups, Settings

## 6.3 Dashboard overview

The dashboard homepage should prioritise the business overview:

-   Enquiries.
-   Projects.
-   Income.
-   Expenses.

Default reporting period: **this month**.

Include:

-   Total income and total expenses.
-   Clear distinction between invoiced revenue and payments actually
    received.
-   Income-versus-expenses chart.
-   Enquiry status summary and recent enquiries.
-   Active-project list and progress summary.
-   Quick actions for common operations, including creating a blog post,
    proposal, and service.
-   Recent activity covering website changes, business activity, and
    admin actions.

The dashboard must not mislabel invoices as cash received.

## 6.4 Clients

Client fields confirmed:

-   Name.
-   Email.
-   Phone.
-   Notes.

Rules:

-   A new enquiry does not automatically create a client.
-   The admin chooses whether to create or associate a client.
-   No client login or client portal.

Record creation, editing, archiving, searching, and association with
relevant business records should be supported.

## 6.5 Enquiries

Workflow:

`New → Reviewing → Contacted → Proposal sent → Won / Lost`

Requirements:

-   Detailed enquiry record.
-   Contact and project information.
-   Attachments.
-   Status and status history.
-   Internal notes/follow-up information.
-   Optional client creation or association.
-   A won enquiry may be converted into a project.
-   Enquiries remain stored if email notifications fail or are
    unavailable.

Do not expose private enquiry attachments through public URLs.

## 6.6 Business projects

Statuses:

`Planning → In progress → On hold → Completed → Cancelled`

Confirmed project information:

-   Description.
-   Optional client association.
-   Start date.
-   Deadline.
-   Milestones.
-   Tasks.
-   Progress.

Do not add mandatory project fields beyond the approved requirements
without review. Additional useful fields can be proposed separately.

## 6.7 Tasks and reminders

Both task-list and Kanban views are required.

Task functionality:

-   Title and description.
-   Status.
-   Priority.
-   Deadline.
-   Subtasks.
-   Attachments.
-   Notes.
-   Optional project association.
-   Independent tasks not associated with a project.
-   Personal reminders.

Task statuses and priority vocabulary should be finalised during
detailed UX/schema design if not already established. Do not invent a
required status workflow without recording it as a proposal.

## 6.8 Proposals

Proposal statuses:

`Draft → Sent → Viewed → Accepted / Rejected / Expired`

Requirements:

-   Customisable professional proposal document.
-   Scope and deliverables.
-   Terms.
-   Timeline.
-   Reusable templates.
-   PDF export.
-   Status tracking.
-   Proposal versions.

Do not assume that a proposal has been delivered or viewed merely
because a PDF was generated or downloaded. Define and test the meaning
of each status.

## 6.9 Invoices and payments

Requirements:

-   Custom invoice builder.
-   Line items.
-   Quantities.
-   Unit prices.
-   Subtotals and totals.
-   Discounts.
-   Tax.
-   Due dates.
-   Currency.
-   Manual payment recording.
-   Full and partial payments.
-   Payment dates and methods.
-   Outstanding balance calculations.

No payment gateway or online payment processing is required.

Invoices and payments must be separate records. Financial arithmetic
must use an exact decimal representation or integer minor units with a
carefully defined currency precision. Do not use binary floating-point
for money.

## 6.10 Income, expenses, and reports

Manual financial management is required.

Expenses include:

-   Amount.
-   Category.
-   Date.
-   Description.
-   Payment method.
-   Receipt attachment.

Support:

-   Multiple currencies.
-   Default currency: USD.
-   Daily exchange-rate updates where a suitable free provider is
    available.
-   Manual exchange-rate overrides.
-   Historical preservation of the rate used, date, and source.
-   Cash-based reporting.
-   Accrual-based reporting.

Keep the following concepts distinct:

-   Invoice value / invoiced revenue.
-   Payment received.
-   Outstanding receivable.
-   Expense incurred.
-   Expense paid.

Define accounting/reporting rules carefully before implementing reports.
Do not silently convert historical records using today's exchange rate.

## 6.11 CMS and website management

The owner should be able to manage nearly all ordinary website content
without changing source code.

Manageable content includes:

-   Homepage sections.
-   About content.
-   Pages.
-   Navigation.
-   Portfolio projects and ordering.
-   Services.
-   Blog posts and categories.
-   Images and media.
-   Social links.
-   SEO metadata.
-   Reusable sections.

System-level layout or code changes may still require development work.

## 6.12 Media library

Requirements:

-   Folders.
-   Search.
-   Previews.
-   Organisation.
-   Metadata.
-   Image optimisation.
-   Usage tracking.
-   Database metadata records.
-   Binary storage in object storage (R2 is the current candidate).

Private enquiry and business attachments require access control. Do not
expose them as public media.

## 6.13 Newsletter

The dashboard manages subscribers. A separate external service is
expected to send campaigns.

Intended newsletter content:

-   Occasional updates.
-   New articles.

Brevo is a candidate, not a confirmed selection. Verify free-tier terms,
consent handling, unsubscribe behaviour, and domain requirements before
adoption.

## 6.14 Testimonials

Admin management and display ordering are required.

Only genuine customer endorsements may be published. Do not create
sample testimonials that could be mistaken for real endorsements.

## 6.15 Analytics

Planned analytics include:

-   Visitor trends.
-   Sessions and behaviour.
-   Events.
-   Conversion tracking.

Conversion events:

-   Contact form submissions.
-   WhatsApp clicks.
-   Email clicks.
-   Project enquiries.
-   Newsletter subscriptions.

Privacy requirements:

-   Privacy-friendly defaults.
-   Appropriate consent before session recordings.
-   Mask sensitive content.
-   Never record private admin screens, passwords, invoices, proposals,
    financial records, or sensitive enquiry content.

PostHog is a candidate, not a confirmed selection. Evaluate whether its
free tier and configuration meet the privacy and usage requirements.

## 6.16 Notifications

The system should support:

-   In-dashboard notifications.
-   Email notifications when configured.
-   Important email events: new enquiries, project deadlines, and
    proposal updates.
-   Dashboard notification categories including newsletter
    subscriptions, website activity, and blog publishing reminders.
-   Email templates.
-   Separate enquiry and system notification addresses eventually.

Automated email delivery is **deferred** until the owner has a suitable
business domain and sender configuration. Do not make email delivery a
dependency for saving enquiries or using the dashboard.

## 6.17 Activity logs

Track meaningful administrative and business changes, such as:

-   Website content updates.
-   Enquiry status changes.
-   Project updates.
-   Proposal and invoice changes.
-   Financial record changes.
-   Backup and restore actions.
-   Security-relevant actions.

Logs should record enough context for accountability without
unnecessarily copying sensitive content or secrets.

## 6.18 Archive and deletion

The owner's preferred record-management approach is to **archive
important records rather than immediately delete them**.

Use archival/soft-deletion where appropriate, with clear rules for
visibility and restoration. Define any permanent deletion process
carefully, including retention, privacy, and dependency implications. Do
not assume every record must be retained forever.

------------------------------------------------------------------------

# 7. Database and data architecture

## 7.1 Proposed database approach

-   PostgreSQL as the relational source of truth.
-   Neon is the current database-hosting candidate.
-   Drizzle is the preferred ORM/schema and migration tool.
-   Database schemas and migrations should live in `packages/database`.

Provider selection and compatibility must be verified before
implementation.

## 7.2 Proposed domain modules

  -----------------------------------------------------------------------
  Domain                              Likely entities / responsibilities
  ----------------------------------- -----------------------------------
  Authentication                      Users, sessions, accounts,
                                      two-factor credentials, recovery
                                      data

  Website                             Pages, homepage sections,
                                      navigation

  Portfolio                           Projects, categories, technologies,
                                      images, case-study content

  Services                            Service categories and services

  Blog                                Posts, categories, tags, authors,
                                      related posts

  Enquiries                           Enquiries, attachments, status
                                      history

  Clients                             Clients and notes

  Business projects                   Projects, milestones, tasks,
                                      subtasks, attachments

  Sales                               Proposals, items, versions,
                                      templates

  Finance                             Invoices, invoice items, payments,
                                      expenses, categories

  Currency                            Currencies, exchange rates,
                                      conversion records

  Audience                            Subscribers and testimonials

  Media                               Files, folders, metadata, usage
                                      references

  Analytics                           Events, sessions, conversions

  System                              Notifications, email templates,
                                      audit logs, backups, settings
  -----------------------------------------------------------------------

This is a domain inventory, not a final schema. Do not generate
migrations from this table without designing and reviewing keys,
constraints, indexes, deletion behaviour, access rules, and
relationships.

## 7.3 Important relationships and rules

-   An enquiry may optionally be linked to a client.
-   Creating an enquiry must not automatically create a client.
-   A won enquiry may be converted into a project.
-   A proposal may be accepted and then used to create a project.
-   A project may be linked to a client.
-   Tasks may be linked to a project or exist independently.
-   Invoices and payments are separate.
-   Payments may be partial or full.
-   An invoice's outstanding balance must be derived consistently from
    its total and valid recorded payments.
-   Media records reference stored objects; deleting a media record must
    not accidentally break content that still uses it.
-   Enquiry attachments are private and access-controlled.
-   Currency conversions preserve the rate and date/source used.
-   Analytics data must be separated from sensitive client and financial
    records.
-   Audit logs record relevant changes.
-   Important records are archived where appropriate rather than
    casually destroyed.

## 7.4 Financial data integrity

-   Use exact decimal arithmetic or integer minor units.
-   Store currency codes explicitly.
-   Define currency precision and rounding rules.
-   Preserve original transaction currency and amount.
-   Preserve the exchange rate applied to converted values.
-   Never recalculate old transactions using a new daily rate unless an
    explicit adjustment workflow requires it.
-   Test discounts, taxes, partial payments, refunds/adjustments if
    later supported, and rounding.

------------------------------------------------------------------------

# 8. Technical architecture and repository plan

## 8.1 Proposed stack

The following is the current architecture direction. It is not proof
that the technologies have been installed or that compatibility has been
verified.

  -----------------------------------------------------------------------
  Layer                   Current direction       Status
  ----------------------- ----------------------- -----------------------
  Repository              GitHub monorepo         Confirmed direction

  Language                TypeScript              Proposed / preferred

  Web app                 Next.js for public site Proposed
                          and admin               

  API                     Hono                    Proposed

  Database                PostgreSQL, Neon        Proposed / to verify
                          candidate               

  ORM                     Drizzle                 Preferred

  Styling                 Tailwind CSS            Preferred

  UI                      shadcn/ui plus custom   Preferred
                          components              

  Validation              Zod                     Preferred

  Authentication          Better Auth candidate   To verify
                          with MFA                

  Object storage          Cloudflare R2 candidate Proposed / to verify

  Runtime/hosting         Cloudflare Workers      Proposed / to verify

  Database connectivity   Hyperdrive or           To verify
                          compatible Neon         
                          serverless driver       
  -----------------------------------------------------------------------

## 8.2 Proposed monorepo structure

``` text
king-virtuous/
├── apps/
│   ├── web/                 # Next.js public website and admin UI
│   └── api/                 # Hono API application
├── packages/
│   ├── database/            # Drizzle schema, migrations, DB access
│   ├── shared/              # Shared types, schemas, constants
│   ├── ui/                  # Reusable UI components
│   └── config/              # Shared lint, TypeScript, and tooling config
├── docs/
│   ├── architecture/
│   ├── decisions/
│   ├── operations/
│   └── testing/
├── KING_VIRTUOUS_PROJECT_CONTEXT.md
├── README.md
└── package.json
```

This is the intended structure, not an assertion about the current
repository. Inspect the real repository before creating or moving files.

## 8.3 Application boundaries

### `apps/web`

Expected responsibilities:

-   Public website routes and components.
-   Admin dashboard routes and components.
-   Forms and client-side interactions.
-   Theme handling for public site.
-   Accessible responsive UI.
-   Calls to the API or approved server-side application services.

### `apps/api`

Expected responsibilities:

-   Business APIs.
-   Authentication integration as architecturally appropriate.
-   Server-side validation and authorisation.
-   Business rules.
-   Database operations through shared database package.
-   Private file access/signing.
-   Integration boundaries.
-   Consistent error handling and logging.

### `packages/database`

Expected responsibilities:

-   Drizzle schema.
-   Migration files.
-   Database connection configuration.
-   Typed database access helpers.
-   Seed data only when safe and clearly non-production.

### `packages/shared`

Expected responsibilities:

-   Shared TypeScript types.
-   Zod validation schemas.
-   Constants and enums.
-   Shared contracts that do not leak secrets or server-only code into
    the browser.

### `packages/ui`

Expected responsibilities:

-   Reusable accessible components.
-   Shared visual primitives.
-   Design-system components.

### `packages/config`

Expected responsibilities:

-   Shared TypeScript, linting, formatting, and build configuration.

## 8.4 API groups

Proposed API responsibility groups:

``` text
/api/auth
/api/public
/api/enquiries
/api/clients
/api/projects
/api/tasks
/api/proposals
/api/invoices
/api/expenses
/api/blog
/api/media
/api/newsletter
/api/analytics
/api/notifications
/api/settings
/api/backups
```

These are organisational boundaries, not final endpoint contracts.
Define request/response schemas, authentication requirements,
permissions, pagination, filtering, error formats, and rate limits
during implementation design.

## 8.5 Runtime and compatibility verification

The deployment architecture needs a focused proof of concept before the
full application depends on it.

Verify:

-   Current Next.js support on Cloudflare Workers.
-   The current state and maturity of `vinext` and supported
    alternatives such as OpenNext.
-   SSR and route-handler behaviour.
-   Server actions and caching/ISR behaviour if used.
-   Image optimisation strategy.
-   Authentication and MFA compatibility.
-   Database connectivity from Workers.
-   File uploads and R2 access.
-   Scheduled jobs and backup execution.
-   Build, preview, and production deployment parity.

Cloudflare's current guidance and tooling can change. Do not assume a
framework adapter is stable merely because a tutorial exists.

For Workers, avoid unsupported long-lived connection-pool patterns at
module scope. Evaluate the currently supported Hyperdrive or Neon
serverless-driver approach and test it in the actual runtime.

------------------------------------------------------------------------

# 9. External services and integrations

All providers below are candidates unless explicitly marked otherwise.
Verify current free-tier conditions and technical fit before adoption.

  -----------------------------------------------------------------------
  Capability              Candidate / direction   Status and notes
  ----------------------- ----------------------- -----------------------
  Source control          GitHub                  Owner has GitHub;
                                                  repository to inspect

  Web/API hosting         Cloudflare Workers      Candidate; validate
                                                  framework compatibility
                                                  and quotas

  Static assets           Cloudflare Pages where  Not the assumed host
                          appropriate             for the dynamic
                                                  full-stack application

  PostgreSQL              Neon                    Candidate; verify free
                                                  quotas,
                                                  sleep/scale-to-zero,
                                                  limits, retention

  Object storage          Cloudflare R2           Candidate; verify
                                                  storage, operations,
                                                  egress, and lifecycle
                                                  limits

  Database connectivity   Cloudflare Hyperdrive   Proof of concept
                          or Neon serverless      required
                          driver                  

  Authentication          Better Auth             Candidate; verify
                                                  Workers and MFA support

  Newsletter campaigns    Brevo                   Candidate; verify free
                                                  limits, sender/domain
                                                  and consent
                                                  requirements

  Product analytics       PostHog                 Candidate; verify
                                                  quotas, privacy
                                                  controls, and recording
                                                  consent

  Currency rates          Free exchange-rate      Pending selection;
                          API/provider            daily update and manual
                                                  override required

  Email sending           Provider to be selected Deferred until suitable
                          later                   business domain/sender
                                                  is available
  -----------------------------------------------------------------------

## 9.1 Email deferral

The owner currently has a personal Gmail account and no dedicated
business email/domain.

Automated email sending is deferred until a suitable business domain and
sender setup are available. The application must still:

-   Save enquiries reliably.
-   Show enquiries in the dashboard.
-   Record notification state or delivery failures where email is
    configured.
-   Avoid blocking core workflows because email is unavailable.

Do not put personal email credentials or app passwords in source
control.

## 9.2 Currency-rate integration

Requirements:

-   Daily rate updates where a suitable free source is available.
-   Manual overrides.
-   Historical rate preservation.
-   Store the rate used and its date/source.
-   Clear fallback behaviour if the provider is unavailable.

Provider and supported currency coverage remain pending. Do not assume a
particular provider's uptime, licensing, or free limits.

------------------------------------------------------------------------

# 10. Authentication, security, and access control

## 10.1 User model

-   One administrator account for the owner.
-   No public registration.
-   No staff accounts in the initial scope.
-   No client accounts.

## 10.2 Recovery

Agreed recovery direction:

-   Authenticator-app-based two-factor authentication.
-   Recovery codes.
-   Email password reset when a suitable sender configuration is
    available.

Until email sending is configured and tested, recovery codes are
especially important. Document a secure recovery procedure. Never store
recovery codes in plaintext or expose them in logs.

## 10.3 Security requirements

Implement and test:

-   Secure authentication and session management.
-   MFA enrolment, verification, and recovery.
-   Server-side permission checks for every protected operation.
-   Protected admin routes.
-   Secure password handling through the chosen auth provider.
-   Input validation and output encoding.
-   CSRF protections where relevant to the chosen architecture.
-   Rate limiting and spam protection.
-   Secure file type, size, and content validation.
-   Private object storage access for confidential attachments.
-   Safe handling of secrets and environment variables.
-   Audit logging for important actions.
-   Secure backup access and restore permissions.
-   Dependency and deployment security checks.

Never rely only on hiding UI elements to protect an API or database
operation.

------------------------------------------------------------------------

# 11. Privacy, analytics, and consent

Privacy-friendly analytics are the default.

Track useful aggregate visitor and conversion information while
minimising collection of personal or sensitive data.

Potential conversion events:

-   Contact form submissions.
-   Project enquiries.
-   WhatsApp clicks.
-   Email clicks.
-   Newsletter subscriptions.

Session recordings are permitted only when appropriate consent has been
obtained and the recording configuration is reviewed.

Never record:

-   Admin pages.
-   Passwords or authentication secrets.
-   Invoices or proposals.
-   Financial records.
-   Private client notes.
-   Sensitive enquiry content.
-   Private file contents.

Mask sensitive fields and exclude private routes at the
collection/configuration level, not merely in reports.

Determine applicable privacy and cookie requirements before launch. Do
not invent legal compliance claims.

------------------------------------------------------------------------

# 12. Backups and disaster recovery

Agreed requirements:

-   Automatic daily backups.
-   Manual backups.
-   Target retention: 30 days.
-   Downloadable backups and data exports.
-   Include database data and stored file data.
-   Admin-only restoration.
-   Explicit confirmation before restore.
-   Create a safety backup immediately before restoration.
-   Log backup failures as failures.
-   Document and test recovery procedures.

Important implementation considerations:

-   Verify whether the selected free tiers can support the intended
    backup volume and retention.
-   Define backup format, encryption, integrity checks, naming, and
    storage permissions.
-   Ensure database and object-storage backups are coordinated
    sufficiently to restore consistent references.
-   Define how failed or partial backups are detected.
-   Test restoration into a safe environment before relying on it.
-   Never claim backup protection is operational until a backup has been
    created and a restore test has succeeded.

Scheduled jobs may use a platform scheduler if supported by the chosen
free tier. Check the scheduler's UTC behaviour and convert the desired
schedule from `Africa/Lagos` (UTC+1).

------------------------------------------------------------------------

# 13. Proposed development roadmap

The following sequence is the agreed planning structure. All phases are
**planned / not started** until actual repository inspection and
implementation approval establish otherwise.

For each phase, the agent must create or maintain detailed tasks,
dependencies, acceptance criteria, and test evidence.

## Phase 1 --- Project foundation

**Objective:** Establish a maintainable repository, design foundation,
database connectivity, and verified deployment path.

Planned work:

-   Inspect existing repositories and choose the correct starting point
    with owner approval.
-   Establish the monorepo structure.
-   Configure package manager and workspace tooling.
-   Set up TypeScript and shared configuration.
-   Set up formatting, linting, and basic CI checks.
-   Create the Next.js application.
-   Create the Hono API application.
-   Establish shared packages.
-   Define initial design tokens and UI foundations.
-   Set up database project and connection.
-   Establish Drizzle schema/migration workflow.
-   Configure environment-variable templates.
-   Build a minimal deployment proof of concept.
-   Verify framework/runtime compatibility and free-tier constraints.
-   Document local development and deployment procedures.

**Dependencies:** Owner approval to begin implementation; repository
access; provider/account decisions.

**Deliverables:**

-   Working repository structure.
-   Documented local setup.
-   Minimal web and API health checks.
-   Database connectivity proof.
-   Successful test deployment using an approved free plan.
-   Architecture decision records for verified choices.

**Acceptance criteria:**

-   A new developer can follow the setup guide.
-   Type checking, linting, and tests run successfully.
-   No secrets are committed.
-   The chosen runtime can execute the required minimal application.
-   Free-tier limits and billing behaviour are understood.

## Phase 2 --- Authentication and security

**Objective:** Secure the single-admin platform before adding sensitive
business functionality.

Planned work:

-   Select and verify authentication approach.
-   Implement owner-only sign-in.
-   Disable public registration.
-   Implement authenticator-app MFA.
-   Implement recovery codes.
-   Add protected admin routes.
-   Add server-side authorisation.
-   Add session management.
-   Plan email password reset for later sender configuration.
-   Add login/security event logging where appropriate.
-   Test recovery and account-lockout scenarios.

**Dependencies:** Phase 1; auth-provider compatibility verification.

**Acceptance criteria:**

-   Unauthenticated users cannot access admin data or operations.
-   No public registration path exists.
-   MFA works and recovery codes work.
-   Protected API endpoints enforce server-side checks.
-   Secrets are not leaked to client bundles or logs.

## Phase 3 --- Public website

**Objective:** Build the public personal-brand experience using approved
content and design.

Planned work:

-   Design system and responsive shell.
-   Navigation and footer.
-   Public theme switching.
-   Homepage sections.
-   About content.
-   Portfolio listing and category filters.
-   Project detail/case-study pages.
-   Services pages/sections.
-   Process and technologies sections.
-   Blog listing and article presentation.
-   Contact page and enquiry form UI.
-   WhatsApp and social links.
-   SEO metadata and social previews.
-   Custom 404.
-   Accessibility and reduced-motion support.
-   Performance and responsive testing.

**Dependencies:** Phase 1; approved visual assets and content; Phase 2
if public/admin boundaries require shared auth-aware routing.

**Acceptance criteria:**

-   All agreed public sections are present.
-   Layout works across target screen sizes.
-   No fabricated biography, project, client, or testimonial claims.
-   Forms validate and provide clear feedback.
-   Keyboard and screen-reader usability is checked.
-   SEO metadata and social previews are verified.

## Phase 4 --- Admin business management

**Objective:** Implement the core workflow for managing enquiries,
clients, projects, and tasks.

Planned work:

-   Admin layout and mobile navigation.
-   Dashboard overview.
-   Clients CRUD and archive.
-   Enquiry submission persistence and admin management.
-   Enquiry attachments with private access.
-   Enquiry status workflow and history.
-   Optional client association.
-   Won-enquiry-to-project workflow.
-   Project statuses and details.
-   Milestones and progress.
-   Task list and Kanban views.
-   Subtasks, priorities, attachments, notes, deadlines.
-   Independent tasks and reminders.
-   Activity logging.

**Dependencies:** Phases 1 and 2; public enquiry contract from Phase 3.

**Acceptance criteria:**

-   Enquiries persist even when email is unavailable.
-   Client creation is a deliberate admin action.
-   Enquiry status history is reliable.
-   Project workflow follows approved statuses.
-   Tasks can be project-linked or independent.
-   Private attachments cannot be accessed anonymously.
-   Dashboard is usable on mobile.

## Phase 5 --- Sales and finance

**Objective:** Implement proposals, invoices, manual payments, expenses,
and accurate reporting.

Planned work:

-   Proposal data model and editor.
-   Proposal templates and versions.
-   Proposal status workflow.
-   PDF generation and export.
-   Invoice editor and line items.
-   Discounts, tax, totals, due dates.
-   Manual full and partial payment recording.
-   Outstanding balance calculations.
-   Expense records, categories, and receipts.
-   Multiple currencies.
-   Daily exchange-rate integration.
-   Manual rate overrides and history.
-   Cash and accrual reporting.
-   Financial dashboard summaries.

**Dependencies:** Phases 1, 2, and 4; financial rules and currency
provider decision.

**Acceptance criteria:**

-   Money calculations use exact arithmetic.
-   Invoice values and cash received are distinct.
-   Partial payments and balances are correct.
-   Historical conversions retain the applied rate.
-   Cash and accrual reports follow documented definitions.
-   PDF exports are legible and accurate.
-   No payment gateway is accidentally introduced.

## Phase 6 --- CMS, blog, and media

**Objective:** Give the owner control over ordinary website content.

Planned work:

-   CMS content models and editing interface.
-   Homepage section management.
-   Page and navigation management.
-   Portfolio CRUD and manual ordering.
-   Service management.
-   Blog categories, tags, and post editor.
-   Draft and preview.
-   Optional approval workflow.
-   Scheduling and publish-now workflow.
-   Featured images and related posts.
-   SEO controls.
-   Media folders, search, previews, metadata.
-   Image optimisation.
-   Media usage tracking.
-   Private attachment separation.

**Dependencies:** Phases 1 and 2; public content models from Phase 3.

**Acceptance criteria:**

-   Owner can update ordinary content without source-code changes.
-   Publishing and scheduling work correctly.
-   Media references remain valid.
-   Private files are not exposed as public media.
-   SEO fields appear correctly on public pages.

## Phase 7 --- Audience and integrations

**Objective:** Add audience-management and external-service workflows.

Planned work:

-   Newsletter subscriber management.
-   Consent and unsubscribe handling.
-   Newsletter provider integration if approved.
-   Testimonial management and ordering.
-   Notification preferences and templates.
-   Email provider configuration when a suitable domain/sender exists.
-   Currency provider integration if not completed in Phase 5.
-   Integration failure handling and monitoring.

**Dependencies:** Relevant CMS, finance, and notification foundations;
owner approval of providers.

**Acceptance criteria:**

-   Subscriber data is handled with consent and unsubscribe controls.
-   Only genuine testimonials can be published.
-   Email failure does not break core workflows.
-   Provider quotas and free-tier limits are documented.

## Phase 8 --- Analytics and automation

**Objective:** Add privacy-respecting measurement and reliable scheduled
operations.

Planned work:

-   Visitor analytics integration or first-party event model.
-   Conversion events.
-   Privacy controls and consent.
-   Session recording only if approved and consented.
-   Sensitive-route exclusions and masking.
-   Scheduled reminders.
-   Daily currency updates.
-   Daily backups.
-   Backup monitoring and failure alerts.
-   Data export automation where safe.

**Dependencies:** Provider selection; privacy review; reliable
deployment and storage.

**Acceptance criteria:**

-   Only approved events are collected.
-   Sensitive admin and business information is excluded.
-   Session recordings require appropriate consent.
-   Scheduled tasks handle retries and failures.
-   Backup creation and failure states are observable.

## Phase 9 --- Testing, security, and launch

**Objective:** Verify the complete system and launch safely.

Planned work:

-   Unit tests.
-   Integration tests.
-   End-to-end tests.
-   API and database tests.
-   Authentication and authorisation tests.
-   Financial calculation tests.
-   File upload and access tests.
-   Responsive and accessibility tests.
-   Performance testing.
-   Security review.
-   Backup and restoration exercise.
-   SEO and social-preview review.
-   Deployment smoke tests.
-   Production configuration review.
-   Owner acceptance review.
-   Launch checklist and rollback plan.

**Dependencies:** Relevant features implemented and stable.

**Acceptance criteria:**

-   Critical workflows pass repeatable tests.
-   No known critical security issue remains unresolved.
-   Backup restoration has been demonstrated.
-   Production secrets and environment variables are configured
    securely.
-   Free-tier and billing settings are reviewed.
-   Owner approves launch.

------------------------------------------------------------------------

# 14. Testing and quality standards

Testing should be introduced alongside implementation rather than
postponed until the end.

Expected coverage:

-   **Unit tests:** Business rules, validators, formatting, financial
    calculations.
-   **Integration tests:** Database operations, API handlers,
    authentication integration, storage.
-   **End-to-end tests:** Enquiry submission, admin workflow, content
    publishing, proposal/invoice workflows.
-   **Security tests:** Access control, session handling, upload
    validation, rate limiting, secret exposure.
-   **Responsive tests:** Phone, tablet, and desktop layouts.
-   **Accessibility tests:** Keyboard navigation, labels, focus,
    contrast, reduced motion, semantic structure.
-   **Performance tests:** Loading, images, caching, API response
    behaviour.
-   **Recovery tests:** Backup integrity and restore process.
-   **Deployment smoke tests:** Health checks and critical production
    paths.

Critical business workflows should have explicit acceptance tests. A
feature is not verified merely because its page renders.

------------------------------------------------------------------------

# 15. Environment and configuration management

Use environment variables for secrets and deployment-specific
configuration. Commit only safe example placeholders.

Potential configuration categories:

  -----------------------------------------------------------------------
  Category                Examples                Status
  ----------------------- ----------------------- -----------------------
  Database                PostgreSQL connection   Required when DB is
                          URL / provider-specific selected
                          binding                 

  Authentication          Auth secret, trusted    Required for auth
                          origins, MFA            
                          configuration           

  Object storage          Account/bucket bindings Required when storage
                          and access              is selected
                          configuration           

  Email                   Provider API key,       Deferred
                          sender identity         

  Analytics               Project/site identifier Optional / pending
                          and public key where    
                          applicable              

  Currency                Provider endpoint and   Pending
                          API key if required     

  Deployment              Runtime-specific        Required for deployment
                          configuration           
  -----------------------------------------------------------------------

Rules:

-   Never commit `.env` files containing secrets.
-   Maintain `.env.example` with placeholders and explanations.
-   Document which variables are public and which must remain
    server-only.
-   Validate required configuration at startup.
-   Use separate development and production values.
-   Rotate compromised credentials and document the process.
-   Never paste real secrets into this Markdown file or AI prompts.

------------------------------------------------------------------------

# 16. Technical decision register

  ------------------------------------------------------------------------
  Topic             Current decision / Status            Notes
                    direction                            
  ----------------- ------------------ ----------------- -----------------
  Brand model       Personal brand,    Confirmed         Public positioning:
                    not agency                           Full-Stack Developer
                                                         & UI/UX Designer

  Public/admin      Public website     Confirmed         One connected
  experience        plus private admin                   platform
                    dashboard                            

  Budget            Free tiers/free    Confirmed         No paid upgrades
                    plans only for now                   without approval

  Initial domain    Free provider      Confirmed         Custom domain not
                    subdomain          direction         a launch
                                                         requirement

  Repository        GitHub monorepo    Confirmed         Inspect existing
                                       direction         repos before
                                                         setup

  Frontend          Next.js            Proposed          Verify runtime
                                                         compatibility

  API               Hono               Proposed          Define final
                                                         boundaries during
                                                         design

  Database          PostgreSQL; Neon   Proposed / to     Check free limits
                    candidate          verify            and connectivity

  ORM               Drizzle            Preferred         Confirm migration
                                                         strategy

  UI                Tailwind,          Preferred         Design system
                    shadcn/ui, custom                    still to be
                    components                           created

  Validation        Zod                Preferred         Shared schemas
                                                         where appropriate

  Authentication    Better Auth        To verify         Must support
                    candidate                            chosen runtime
                                                         and MFA

  Hosting           Cloudflare Workers To verify         Test dynamic
                    candidate                            Next.js
                                                         deployment

  Static hosting    Cloudflare Pages   Conditional       Not assumed to
                    where appropriate                    host the dynamic
                                                         app

  Object storage    Cloudflare R2      To verify         Check quotas and
                    candidate                            private access

  DB connectivity   Hyperdrive or Neon To verify         Test in Workers
                    serverless driver                    

  Admin accounts    One owner/admin    Confirmed         No public
                                                         registration or
                                                         staff accounts

  Admin recovery    Authenticator app  Confirmed         Email reset when
                    and recovery codes                   sender is
                                                         available

  Email delivery    Deferred           Confirmed         Wait for suitable
                                                         business
                                                         domain/sender

  Clients           Basic contact      Confirmed         Enquiry does not
                    fields and notes                     auto-create
                                                         client

  Record deletion   Archive important  Confirmed         Define controlled
                    records                              permanent
                                                         deletion

  Project statuses  Planning, In       Confirmed         Preserve exact
                    progress, On hold,                   workflow
                    Completed,                           
                    Cancelled                            

  Task views        List and Kanban    Confirmed         More detailed
                                                         status vocabulary
                                                         pending

  Proposal statuses Draft, Sent,       Confirmed         Define status
                    Viewed, Accepted,                    semantics
                    Rejected, Expired                    

  Invoicing         Manual invoice     Confirmed         No payment
                    builder                              gateway

  Payments          Manual full and    Confirmed         Separate from
                    partial records                      invoices

  Currencies        Multiple; default  Confirmed         Exact currency
                    USD                                  precision
                                                         required

  FX rates          Daily update and   Confirmed         Provider pending
                    manual override                      

  Financial reports Cash and accrual   Confirmed         Definitions must
                                                         be explicit

  Backups           Daily; target      Confirmed         Verify free-tier
                    30-day retention                     feasibility

  Restore           Admin-only,        Confirmed         Must be tested
                    confirmation,                        
                    safety backup                        
                    first                                

  Analytics         Privacy-friendly   Confirmed         Recording only
                    by default                           with appropriate
                                                         consent

  Newsletter        Dashboard          Confirmed         Provider pending
                    subscriber         direction         
                    management;                          
                    external sender                      

  Testimonials      Genuine            Confirmed         No fabricated
                    endorsements only                    testimonials

  Public themes     Light and dark     Confirmed         Admin remains
                                                         light-only

  Admin layout      Collapsible        Confirmed         Mobile usability
                    sidebar; mobile                      required
                    drawer                               

  Portfolio         Category filters,  Confirmed         Dedicated case
                    no search, manual                    studies
                    ordering                             

  Services          Five approved      Confirmed         Graphic
                    service groups                       design/branding
                                                         portfolio-only

  Client portal     Not required       Confirmed         No client login
                                                         or workspace
  ------------------------------------------------------------------------

------------------------------------------------------------------------

# 17. Open questions and items to verify

These are not reasons to restart broad planning. Resolve them when they
become relevant to an implementation phase.

## 17.1 Technical verification

-   Inspect the actual GitHub repositories and decide whether to reuse
    or create a monorepo.
-   Verify current Next.js-on-Workers deployment options and adapter
    maturity.
-   Verify Better Auth compatibility with the selected runtime and
    authenticator-app MFA.
-   Test Drizzle migrations and database access using the selected Neon
    connection method.
-   Verify Cloudflare Workers, R2, Hyperdrive, and Neon free-tier limits
    and billing controls.
-   Verify backup storage capacity and retention feasibility on free
    tiers.
-   Verify image optimisation and delivery strategy.
-   Verify free-tier analytics and newsletter limits.
-   Verify currency API coverage, licensing, update frequency, and free
    usage.
-   Define PDF generation approach compatible with the deployment
    runtime.

## 17.2 Product details to finalise during relevant phases

-   Final logo, brand tokens, typography, and exact component design.
-   Approved biography, service descriptions, project content, images,
    and portrait.
-   Exact project enquiry fields and attachment limits.
-   Task status and priority vocabulary.
-   Detailed proposal and invoice document layout.
-   Tax and rounding rules.
-   Supported currency list and conversion/reporting policy.
-   Newsletter provider and consent copy.
-   Analytics provider and consent implementation.
-   Email provider and business sender identity.
-   Backup encryption, export format, and restore runbook.
-   Legal/privacy wording appropriate to the actual service and
    audience.

Do not block unrelated early foundation work on decisions that are not
yet needed. Ask only the most relevant question when a decision becomes
necessary.

------------------------------------------------------------------------

# 18. Risks and operational limitations

  -----------------------------------------------------------------------
  Risk                    Why it matters          Required response
  ----------------------- ----------------------- -----------------------
  Free-tier changes       A provider may change   Re-check terms before
                          quotas or pricing       adoption and
                                                  periodically

  Unexpected billing      Usage or settings may   Disable paid upgrades;
                          trigger charges         review billing controls

  Runtime incompatibility Framework features may  Build a proof of
                          not work on edge        concept before
                          runtime                 committing

  Database connection     Serverless runtime      Use a supported
  limits                  patterns can exhaust    connection strategy and
                          connections             load-test

  Storage growth          Media and backups may   Track usage, define
                          exceed free quotas      limits, and test
                                                  retention

  Email not configured    Notifications cannot be Persist enquiries and
                          delivered               show them in dashboard

  FX provider outage      Daily rates may not     Keep last valid rate,
                          update                  expose stale status,
                                                  allow override

  Incorrect financial     Can misstate balances   Exact arithmetic and
  arithmetic              and reports             comprehensive tests

  Private file exposure   Enquiry and financial   Private buckets/objects
                          documents are sensitive and authorised access

  Analytics               Can expose personal or  Minimise collection,
  overcollection          business information    mask, exclude, and
                                                  obtain consent

  Unverified backup       A backup may be         Integrity checks and
                          incomplete or           scheduled restore tests
                          unrestorable            

  Stale handoff document  Agents may work from    Update after every
                          outdated assumptions    meaningful
                                                  decision/change
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 19. AI agent operating protocol

Any AI agent working on King Virtuous must follow this protocol.

## 19.1 Before making changes

1.  Read this entire file.
2.  Inspect the actual repository.
3.  Read the relevant source files and package documentation.
4.  Check current branch and working-tree state; do not overwrite
    uncommitted owner work.
5.  Inspect migrations and tests before changing database behaviour.
6.  Determine the approved phase and task.
7.  State the intended scope and any consequential assumptions.
8.  Ask before major architecture changes, destructive operations, or
    paid services.

## 19.2 While working

-   Work in small, reviewable steps.
-   Follow established patterns unless there is a clear reason to
    improve them.
-   Keep TypeScript types and validation consistent.
-   Enforce permissions on the server.
-   Protect private data and files.
-   Add or update tests for changed behaviour.
-   Avoid unrelated refactors.
-   Avoid installing unnecessary dependencies.
-   Check licences and free-tier requirements for new services.
-   Do not fabricate environment values or secrets.
-   Do not silently replace a selected service or architecture.
-   Do not claim tests passed unless they were actually run and passed.

## 19.3 Before finishing a task

Report:

-   What changed.
-   Which files/modules changed.
-   What tests/checks were run and their actual results.
-   Any manual verification still required.
-   Any migrations or environment variables introduced.
-   Any security, privacy, or cost implications.
-   Remaining blockers.
-   The next recommended task within the approved phase.

Update this context document when a confirmed decision, project status,
architecture, integration, or roadmap item changes.

## 19.4 When switching agents

The incoming agent must:

1.  Read this file.
2.  Inspect the current repository and branch.
3.  Review recent commits and working-tree changes.
4.  Compare implementation with the phase tracker.
5.  Identify the last verified completed task.
6.  Continue from the next approved task, not from an assumed point.
7.  Avoid redoing work without checking whether it already exists.

This document is a handoff guide, not a substitute for repository
inspection.

------------------------------------------------------------------------

# 20. Project progress tracker

## 20.1 Overall status

  Item                           Current status
  ------------------------------ ----------------------------------
  Requirements and planning      Completed
  Central system specification   Prepared
  Implementation approval        Phase 1 approved by owner
  Repository inspection          Completed (branch `upgrading`)
  Code implementation            Phase 1 foundation and public landing page implemented; Phase 2 authentication, Neon migration, first-owner provisioning, and local TOTP sign-in completed
  Deployment                     Phase 1 API and web Workers deployed; Phase 2 authentication changes still need production secrets, deployment, and smoke tests

## 20.2 Phase tracker

-   [x] Phase 1 --- Project foundation *(Completed — local monorepo, packages, apps, tests, builds, and `workerd` runtime verified; Neon migration applied; local and deployed API `/health` report `database: "connected"`; web Worker deployed and live `/`, `/admin`, `/api/health`, and unknown-route responses verified.)*
-   [ ] Phase 2 --- Authentication and security *(Better Auth implementation, Neon migration, first-owner provisioning, local sign-in/TOTP, production deployment, production sign-in, and signed-out admin rejection verified. Verify recovery-code use before marking Phase 2 complete.)*
-   [ ] Phase 3 --- Public website *(In progress: refining the portfolio selection and adding live project previews.)*
-   [ ] Phase 4 --- Admin business management
-   [ ] Phase 5 --- Sales and finance
-   [ ] Phase 6 --- CMS, blog, and media
-   [ ] Phase 7 --- Audience and integrations
-   [ ] Phase 8 --- Analytics and automation
-   [ ] Phase 9 --- Testing, security, and launch

## 20.3 Completed planning decisions

-   [x] Personal-brand positioning and broad visual direction
    established.
-   [x] Public website sections and main functionality planned.
-   [x] Service groups defined.
-   [x] Portfolio and blog requirements defined.
-   [x] Single-admin dashboard approach established.
-   [x] Enquiry, client, project, and task workflows outlined.
-   [x] Proposal and invoice requirements outlined.
-   [x] Manual finance and multiple-currency requirements established.
-   [x] CMS, media, newsletter, and testimonials requirements outlined.
-   [x] Analytics privacy principles established.
-   [x] Authentication and recovery direction established.
-   [x] Daily backup and safe-restore requirements established.
-   [x] Free-only constraint established.
-   [x] Proposed architecture and phase roadmap documented.

These are planning completions, not implementation completions.

## 20.4 Current work

**Current phase:** Phase 3 Public Website is in progress following owner-approved profile and portfolio updates. The public portfolio now retains ELEVARO, SnapHire AI, Nigeria University Guide, and Movie Watchlist, uses embedded live previews with full-project links, and excludes the retired SETML Website, Calendar Check App, VicGraphics Portfolio, Personal Portfolio v1, and graphic-design archive. Phase 2 local/production authentication and signed-out admin rejection are verified; one recovery-code check remains.

**Completed task:** Phase 1 foundation and public landing page implemented and verified. Typecheck, lint, tests, production builds, local `workerd` routes, Neon migration, local/deployed API database health, and deployed web routes all passed. The web Worker is at `https://king-virtuous.kingvirtuous.workers.dev`.

**Phase 2 checkpoint:** Better Auth 1.7.32 is implemented. The API mounts Better Auth through Hono and uses Drizzle with the existing Neon HTTP driver; public sign-up is disabled. The web app proxies auth and admin-session requests same-origin through a Cloudflare service binding to keep browser session cookies first-party. The reviewed migration `0001_tiny_wendell_rand.sql` has been applied to Neon, the first owner has been provisioned, local password sign-in plus TOTP enrollment/verification are complete, and the owner has verified production sign-in. Recovery codes are generated during enrollment; verify one-time recovery and unauthenticated-access behavior before marking Phase 2 complete. Email-based password recovery remains deferred until a sender is configured.

**Phase 3 checkpoint:** The owner updated the public positioning to Full-Stack Developer & UI/UX Designer and provided the ELEVARO live storefront (`https://elevaro.vercel.app/`) as a newly built e-commerce project. Its owner-confirmed stack is Next.js, TypeScript, Tailwind CSS, PostgreSQL, Neon, and Drizzle ORM. The owner later requested removing graphic-design/flyer portfolio material and the SETML, Calendar Check, and older personal portfolio entries; VicGraphics was also removed as a graphic-design showcase. Keep UI/UX design positioning and interface-design services. Project cards use embedded previews with a direct link to open each full live site; some external sites may prevent iframe embedding.

## 20.5 Next actions

1.  Verify one recovery code without sharing it; keep public sign-up disabled.
2.  Continue Phase 3 with dedicated project case studies and the remaining agreed public-site sections, using owner-approved content and assets.
3.  See `docs/decisions/ADR-0001-deployment-architecture.md` and `docs/operations/local-development.md` for deployment and local-development details.

------------------------------------------------------------------------

# 21. Documentation maintenance

Keep this file aligned with the real project.

When requirements change:

-   Record the new decision and date.
-   Explain what changed and why.
-   Update affected sections and the decision register.
-   Preserve important historical decisions rather than silently
    deleting them.

When implementation changes:

-   Update phase and task status.
-   Mark work completed only after verification.
-   Record test evidence or a reference to the relevant test/report.
-   Update architecture and integration details.
-   Update environment-variable documentation.
-   Record migrations and operational procedures.
-   Update known limitations and risks.

Recommended supporting documentation as the project grows:

``` text
docs/
├── architecture/
│   ├── system-overview.md
│   ├── database-design.md
│   └── deployment.md
├── decisions/
│   └── ADR-0001-example.md
├── operations/
│   ├── local-development.md
│   ├── backups-and-restore.md
│   └── release-process.md
└── testing/
    └── test-strategy.md
```

Create these files when the corresponding work begins; do not pretend
they already exist.

------------------------------------------------------------------------

# 22. Final instructions and project principles

The following principles govern the project:

1.  Build a polished, credible personal brand, not a fabricated agency
    identity.
2.  Make the public website fast, accessible, responsive, and easy to
    maintain.
3.  Make important admin operations usable on mobile.
4.  Keep private business records private.
5.  Use free services only unless the owner explicitly changes the
    budget rule.
6.  Never allow silent paid upgrades or unexpected billing.
7.  Keep invoices, payments, income, and expenses conceptually and
    mathematically correct.
8.  Preserve historical currency conversion information.
9.  Archive important records rather than casually deleting them.
10. Keep enquiries working even when email delivery is unavailable.
11. Use privacy-friendly analytics and obtain appropriate consent for
    session recordings.
12. Make backups restorable, not merely scheduled.
13. Treat this document as a living handoff guide.
14. Inspect actual code before assuming implementation status.
15. Do not begin implementation without explicit owner approval.

**End of project context document.**
