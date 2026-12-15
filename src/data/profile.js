// All site content lives here. Edit this file to update the portfolio —
// no component changes needed for new jobs, projects or certifications.

export const profile = {
  name: 'Anshuman Nayak',
  initials: 'AN',
  role: 'Frontend Engineer',
  tagline: 'Angular · Enterprise Web Applications · Data Analytics & Consulting',
  availability: 'Open to frontend, analytics & consulting roles',
  photo: 'profile.jpg', // lives in /public
  location: 'Bengaluru, India',
  summary:
    'Frontend engineer with two years of experience building Angular applications for enterprise clients in IT-asset leasing, IT service management and procurement. I gather requirements directly with clients and take features from wireframe to production, including the Spring Boot APIs behind them. A background in business analytics helps me design screens around the decisions their users need to make.',
  about: [
    'I build enterprise web applications: IT-asset leasing with IFRS lease accounting and supplier punch-out, vendor portals with RFx and reverse auctions, ITSM suites with SLA tracking and knowledge bases, and network-monitoring dashboards.',
    'I set up the frontends of ezNMS and ezNexus on Angular standalone architecture, built BEFIT end to end from frontend to backend, and develop core modules of DAAS and ezVMS, both of which are deployed for several enterprise clients.',
    'I also work directly with clients. On DAAS, I take part in requirement-gathering calls for a client deployment and for the demo environment, and turn the agreed workflows into working features.',
    'My background is in agricultural engineering, an MBA in agribusiness and a PG program in business analytics. That path pushes me to work out the business problem before I start writing code.',
  ],
  // CV only: the "Key Highlights" list near the top. Text in **double asterisks** prints in bold.
  keyHighlights: [
    'Delivered features across **8 enterprise products** at ezAtlas, from IT-asset leasing to ITSM and procurement.',
    'Gathered requirements in **client calls** for a DAAS client deployment and its demo environment.',
    'Designed and built **BEFIT / FITBOT end to end**: Angular 19 portal, Spring Boot 3.5 API (**36 endpoints, 74 tests**) and WhatsApp Cloud API integration.',
    'Full-stack delivery: about **50 Spring Boot endpoints** for DAAS, and **Azure Pipelines CI for 16 repositories**.',
  ],
  // CV only: the short "Core Expertise" block; the full list is in `skills`
  coreExpertise: [
    { group: 'Frontend', items: ['Angular 18/19', 'TypeScript', 'RxJS', 'standalone components', 'reactive forms', 'ECharts dashboards'] },
    { group: 'Enterprise domains', items: ['IT-asset leasing', 'IFRS lease accounting', 'procurement (RFx, auctions, OCI punch-out)', 'ITSM'] },
    { group: 'Integration & security', items: ['Keycloak / OIDC', 'BFF session auth', 'Azure AD SSO', 'ServiceNow CMDB', 'WhatsApp Cloud API'] },
    { group: 'Delivery', items: ['Spring Boot REST APIs', 'Azure Pipelines CI/CD', 'client requirement gathering', 'Agile / Scrum'] },
  ],
  stats: [
    { value: '2+', label: 'Years in frontend' },
    { value: '8', label: 'Enterprise products' },
    { value: '8+', label: 'Client deployments' },
    { value: '5', label: 'Certifications' },
  ],
  contact: {
    email: 'anshumannayak98@gmail.com',
    phone: '+91 7377939100', // set to null to hide it on the public site
    linkedin: 'https://www.linkedin.com/in/anshuman-nayak-82705213a',
    github: 'https://github.com/anshu-nayak',
  },
  // Drop your CV in /public as resume.pdf and set this to 'resume.pdf'
  resumeUrl: null,
}

export const experience = [
  {
    role: 'Junior Software Engineer',
    company: 'ezAtlas Pvt Ltd',
    location: 'Bengaluru, India',
    period: 'Oct 2024 – Present',
    current: true,
    // Work grouped by product, newest first. Dates are my own commit history on each product.
    groups: [
      {
        title: 'DAAS — IT-Asset Leasing Platform',
        client: 'multi-client product',
        period: 'Jun 2026 – Present',
        points: [
          'Gathered requirements in client calls for a client deployment and the demo environment, and turned the agreed workflows into delivered features.',
          'Built contract novation, PO amendments, IFRS posting, GRN approval, and the lease extension, return, buyout and settlement screens.',
          'Built procurement and integration features: OCI punch-out to supplier catalogues, procurement requests through to checkout, Blanket POs, a Product Master and ServiceNow CMDB sync screens.',
          'Built the “Download Box” for background report exports, with per-user quotas and expiring links, used by about 35 export screens.',
          'Added a server-side BFF session mode alongside Keycloak SSO, so tokens stay on the server and the browser holds only an HttpOnly cookie.',
          'Developed about 50 Spring Boot reporting, dashboard and master-data endpoints behind my screens.',
        ],
      },
      {
        title: 'BEFIT / FITBOT — WhatsApp Fitness Platform',
        period: 'Oct 2026',
        points: [
          'Designed and built the product end to end: a WhatsApp assistant on the Meta Cloud API with signed webhooks and daily check-ins, an Angular 19 portal for members, organizations and admins, and a Spring Boot 3.5 API with 36 endpoints and 74 tests.',
        ],
      },
      {
        title: 'ezVMS — Vendor Management System',
        client: 'core product and 5 client versions',
        period: 'May 2025 – Present',
        points: [
          'Developed RFx, reverse-auction, procure-to-pay and quality modules for the buyer and supplier portals, on the core product and two of its client versions.',
          'Added JWT token refresh, Azure AD SSO and inactivity auto-logout, and built client/project masters, a reminder scheduler and SSO into the helpdesk product in Spring Boot.',
        ],
      },
      {
        title: 'ezHelpDesk — ITSM & Ticketing',
        period: 'Nov 2025 – May 2026',
        points: [
          'Built the SLA/OLA module, knowledge base and 8 ECharts dashboards, and rebuilt the helpdesk/SLA ticketing module in a client’s asset-management app.',
        ],
      },
      {
        title: 'ezNMS & ezNexus — IT Monitoring and Management',
        period: 'Jun 2025 – May 2026',
        points: [
          'Set up both Angular standalone frontends: ezNMS with 7 monitoring dashboards, and ezNexus, a 14-module IT management platform with role-based navigation.',
        ],
      },
      {
        title: 'Source-to-Pay e-Procurement Platform',
        period: 'Oct 2024 – Jun 2025',
        points: [
          'Added 7-language support, extended the sourcing-request, RFP and auction screens, and added Keycloak session auto-logout.',
        ],
      },
    ],
    tags: ['Angular 18', 'TypeScript', 'RxJS', 'ECharts', 'Keycloak', 'Azure Pipelines', 'Spring Boot'],
  },
  {
    role: 'Area Sales Manager',
    company: 'AMA Agricultural Trading Pvt. Ltd.',
    location: 'Baleshwar, India',
    period: 'May 2022 – Nov 2022',
    points: [
      'Managed an agricultural product portfolio and grew the client base beyond target.',
      'Coordinated supply chain, logistics and service teams to keep deliveries and after-sales support on time.',
    ],
    tags: ['Sales strategy', 'Client management'],
  },
  {
    role: 'Supervisor',
    company: 'Advanced Board of Community Development',
    location: 'Odisha, India',
    period: 'Aug 2020 – Sep 2021',
    points: ['Ran day-to-day department operations and kept work moving on schedule.'],
    tags: ['Operations'],
  },
  {
    role: 'Internship Trainee',
    company: 'Jain Irrigation Inc.',
    location: 'Chittoor, Andhra Pradesh',
    period: 'Jul 2018 – Oct 2018',
    points: ['Field training in micro-irrigation systems and agricultural engineering practice.'],
    tags: ['Irrigation', 'Field work'],
  },
  {
    role: 'Summer Intern',
    company: 'Jain Irrigation Inc.',
    location: 'Jalgaon, Maharashtra',
    period: 'Jun 2018',
    points: ['Summer internship at the Jain Irrigation headquarters.'],
    tags: ['Internship'],
  },
]

// category: 'Professional' | 'Personal' | 'Analytics' | 'Academic'
// status (optional): 'Completed' | 'In progress'
// `details` is optional long-form content shown in the project dialog —
// each entry is { heading, body } where body is a string or array of bullets.
export const projects = [
  {
    id: 'befit',
    title: 'BEFIT / FITBOT — WhatsApp Fitness & Nutrition Platform',
    category: 'Professional',
    client: 'Product · ezAtlas · Full-stack developer',
    summary:
      'Fitness and nutrition platform that members use through FITBOT, a WhatsApp assistant, and a web portal for members, organizations and admins. I designed and built both parts: the Angular 19 portal and the Spring Boot API with the WhatsApp Cloud API integration.',
    stack: ['Angular 19', 'Signals', 'ECharts', 'Java 21', 'Spring Boot 3.5', 'Spring Data JPA', 'H2 / PostgreSQL', 'WhatsApp Cloud API', 'OpenAPI / Swagger', 'Azure Pipelines'],
    highlights: [
      'FITBOT on WhatsApp: menu, today’s plan, meals and workouts, and logging water, weight and sleep by text or one-tap buttons',
      'Webhook with HMAC-SHA256 signature checks, the verify-token handshake and duplicate-delivery handling',
      'Sign-in from WhatsApp: a one-time, 15-minute portal link bound to the member’s number, exchanged for a session after a consent screen',
      'Daily 8 AM and 8 PM check-ins that respect WhatsApp’s 24-hour messaging window, with an approved template as the fallback',
      '4-step nutritional assessment with draft autosave, wellness scoring and generated diet and workout plans',
      'Member, organization and admin portals with dashboards, progress charts, consultations and QR codes that open the FITBOT chat',
    ],
    details: [
      {
        heading: 'Scope',
        body: 'Designed and developed both repositories. 12 REST controllers with 36 endpoints over 15 JPA entities on the backend, and 67 standalone components in 12 lazy-loaded feature areas on the frontend.',
      },
      {
        heading: 'Frontend (Angular 19)',
        body: [
          'Layered data access (UI → service → abstract gateway → HTTP or localStorage), switched by environment, so the same app runs as a backend-free client demo',
          'Strict typed reactive forms, signals, guards for members, organizations, admins and consent, and auth/error interceptors',
          'Mobile-first layouts with a bottom tab bar, skeleton loading states, and lazy-loaded ECharts with a colour-blind-safe palette and table view',
          'Hash routing under /FITBOT/, so Tomcat serves it with no rewrite rules',
        ],
      },
      {
        heading: 'Backend (Java 21 / Spring Boot 3.5)',
        body: [
          'Opaque bearer tokens stored only as SHA-256 hashes, BCrypt admin passwords, and per-resource access rules for members, organization owners and admins',
          'Portal events (sign-up, assessment, consultation bookings) confirmed on WhatsApp after the database commit',
          'Wellness scoring and plan generation ported from the TypeScript rules, with a parity test against the frontend’s output',
          'Input sanitising, phone numbers masked in logs, and error responses that never include stack traces',
          '74 MockMvc integration and unit tests; packaged as a WAR and deployed to Tomcat through Azure Pipelines',
        ],
      },
    ],
  },
  {
    id: 'daas',
    title: 'DAAS — Device-as-a-Service Leasing Platform',
    category: 'Professional',
    client: 'One product, multiple enterprise clients · ezAtlas · Frontend developer',
    summary:
      'Enterprise IT-asset leasing product covering procurement, the lease contract lifecycle, IFRS lease accounting postings to SAP, AP/AR schedules and reporting. It is a single product deployed for several enterprise clients, each with its own branding, Keycloak realm and builds, plus a demo environment. Alongside development, I take part in requirement-gathering calls for a client deployment and for the demo environment.',
    stack: ['Angular 18', 'RxJS', 'Keycloak / BFF auth', 'OCI punch-out', 'ServiceNow CMDB', 'ECharts', 'Server-Sent Events', 'Java 17', 'Spring Boot 3', 'Spring Data JPA', 'PostgreSQL', 'Apache POI'],
    highlights: [
      'Client requirements: requirement-gathering calls for a client deployment and the demo environment, turned into screen flows and delivered features',
      'AP lease lifecycle: novation and PO amendments, plus separate extension, return, buyout, settlement and knock-off screens',
      'IFRS posting and AP journal-entry screens, with live SSE progress for posting jobs, reversals and SAP export',
      'Procurement: OCI punch-out to supplier catalogues with cart return, procurement requests through to checkout, and Blanket POs',
      'ServiceNow CMDB screens: CI import, scheduled bulk sync with live progress, and pushing received serial numbers back to ServiceNow',
      '“Download Box” for background exports: job list, per-user quotas and expiring download links, used by about 35 export screens',
      'Built 9 AP/AR report screens and extended 15 more, with server-side search, pagination and Excel export',
      'Full stack: Spring Boot reporting, dashboard and master-data APIs behind my screens (about 50 endpoints)',
    ],
    details: [
      {
        heading: 'Scope',
        body: 'About 80 components and 60 services in the current frontend. I also set up a second client deployment with its own branding, Keycloak realm and environment builds.',
      },
      {
        heading: 'Client deployments',
        body: [
          'One product with a separate build for each client and a demo environment, each with its own branding, Keycloak realm and backend',
          'Requirement-gathering calls with a client team and for the demo environment; I turn the agreed workflows into screens and features',
        ],
      },
      {
        heading: 'Procurement & integrations',
        body: [
          'OCI punch-out: supplier OCI configuration with a test punch-out, catalogue launch from procurement requests (including suppliers that answer with an HTML form), and cart return grouped by punch-out session',
          'Procurement requests through to checkout and order status, Blanket POs, vendor PO mapping and client PO autofill',
          'Client and supplier subsidiaries carried through POs, GRN and contracts, and a Product Master with attributes and linked accessories',
          'ServiceNow CMDB: import a CI by serial number, sys_id or name, scheduled sync with history and per-job errors, and inventory sync actions',
        ],
      },
      {
        heading: 'Authentication',
        body: 'Keycloak SSO with group- and role-based screen access, and a server-side BFF session mode where the server holds the tokens and the browser keeps only an HttpOnly session cookie, with a CSRF header on writes. Includes recovery from API outages and logout across tabs.',
      },
      {
        heading: 'Lease accounting',
        body: [
          'Present-value, lease-schedule and AR-schedule calculator screens, and the interest-rate tolerance check on lease extensions',
          'Multi-currency schedules and exports driven by effective-dated exchange rates',
          'IFRS report, monthly GL report and SAP GRN posting',
        ],
      },
      {
        heading: 'Also built',
        body: [
          'Activity-freeze window screens (schedules, status and audit)',
          'Demand forecast, catalogue/marketplace, store requests and non-inventory POs',
          'Inventory, receipts, delivery, lease revenue and AP expense dashboards with drill-down reports, asset ageing and lease-expiry views',
          'Security hardening (HTML-injection guards, 401 re-login loop fix) and Azure Pipelines multi-environment builds',
        ],
      },
      {
        heading: 'Backend (Java 17 / Spring Boot 3)',
        body: [
          'AP/AR reporting APIs: valuated contracts (RECESH), till-date OPEX, monthly revenue, contract approval, CMDB approval with dispute counts, GRN status/approval, PO report and PO–GRN reconciliation, built on JPQL projections, Specifications, batched lookups and paging',
          'Dashboard KPI and chart endpoints, including assets over time and devices by lifecycle and category',
          'Versioned mail-template and dispatch subsystem with history snapshots, rollback and placeholder validation',
          'Interest-rate master upload: multi-sheet Excel parsing with Apache POI, with country and currency mapping',
          'Master-data APIs for profit centre, division, WBS, business area and work centre, with case-insensitive duplicate checks and all-or-nothing bulk Excel import',
        ],
      },
    ],
  },
  {
    id: 'ezvms',
    title: 'ezVMS — Vendor Management System',
    category: 'Professional',
    client: 'Core product + 5 client versions · ezAtlas · Frontend developer',
    summary:
      'Buyer and supplier portals covering supplier onboarding, RFx and reverse auctions, purchase orders through invoices, and quality management. I have worked on it since its first week, on the core product and on two of its client versions.',
    stack: ['Angular 18 Standalone', 'Dashonic', 'ECharts', 'JWT', 'Azure AD SSO', 'SheetJS (xlsx)', 'Spring Boot 3', 'PostgreSQL'],
    highlights: [
      'Masters framework (UOM, category, item, tax, payment terms and more) with API integration',
      'RFx automation: Smart RFQ, auto-created reverse auctions with live ranking, and a process-trail audit view',
      'Procure-to-pay: PO amend, short-close and cancel, delivery schedules, ASN, inward, e-way bill and invoices on both portals',
      'Auth: JWT with token refresh, Azure AD SSO login, account lock and inactivity auto-logout',
      'Quality modules: step-wise corrective-action (DPCAR) workflows, SQA and supplier audits',
      'Forecast dashboard, prototyped as a separate build and then merged into the product',
    ],
    details: [
      {
        heading: 'Scale',
        body: 'Core product plus 5 client versions in cement, manufacturing, electrical, education and cybersecurity. About 100–320 components per version across about 37 buyer and supplier modules.',
      },
      {
        heading: 'Client-specific work',
        body: [
          'Multi-entity filtering for PO, GRN and invoices',
          'Reusable Excel/CSV import with preview, validation and background retry',
          'Supplier bulk upload with credential generation, and GRN upload',
          'Buyer KPI dashboard, purchase requisitions, RFP templates, helpdesk and vendor onboarding',
          'UI for AI-based document extraction',
          'GSTIN validation and autofill through a reusable GST service',
          'PO lifecycle fixes (direct PO, amend, approve, cancel, short-close) and session-timeout/token-refresh fixes',
        ],
      },
      {
        heading: 'Foundations',
        body: 'Shared services, directives, pipes and list/table components reused across the client versions, plus Azure Pipelines CI with dev, UAT and prod configs.',
      },
      {
        heading: 'Backend (Spring Boot)',
        body: [
          'Client and Project masters (entities, REST APIs, paginated lists), carried through RFQ, sanction request, PR and PO',
          'File storage service with upload, download and presigned links, behind a file API',
          'Corrective-action (DPCAR) cancellation, plus a daily reminder scheduler that sends Thymeleaf HTML emails for due and overdue replies',
          'SSO bridge that provisions VMS users and logs them into the helpdesk product. I wrote both sides, and it runs in 3 VMS deployments',
        ],
      },
    ],
  },
  {
    id: 'ezhelpdesk',
    title: 'ezHelpDesk — ITSM & Ticketing',
    category: 'Professional',
    client: 'ITSM product · ezAtlas · Frontend developer',
    summary:
      'ITIL-aligned service management suite, plus a lighter standalone ticketing portal. I built its SLA/OLA, knowledge base and dashboard modules, and later maintained the ticketing portal.',
    stack: ['Angular 18', 'ECharts', 'ngx-echarts', 'Reactive Forms', 'ng-bootstrap', 'RxJS'],
    highlights: [
      'SLA/OLA module: global and client-specific SLAs, business hours, escalation, penalties, breach register and compliance',
      '8 ECharts dashboards: executive, NOC (role-based), SLA, incident, change, problem, knowledge and ticketing overviews',
      'Knowledge base with a draft → review → approve → publish workflow and search',
      'Ticket lifecycle: tabbed update form, parent/child incidents, reopen, watchers and multi-file attachments',
      'Maintained and extended the standalone ticketing portal from January to April 2026',
    ],
    details: [
      {
        heading: 'Also built',
        body: [
          'Service layer for incidents, SLA, OLA and knowledge, plus the dashboard APIs for change requests and problems',
          'Domain and Ticket Group masters, custom validators and input directives',
          'SSO login with a token service and a password-change screen on the frontend, and the Spring Boot SSO service-provider login and client-domain support on the backend',
          'Azure Pipelines CI for both frontend repos',
          'Cleanup that removed legacy modules (about 75k lines) when the product was split from the asset-management codebase',
        ],
      },
    ],
  },
  {
    id: 'ams-helpdesk',
    title: 'Helpdesk & SLA Module — Client Asset-Management App',
    category: 'Professional',
    client: 'Client build · ezAtlas · Helpdesk module developer',
    summary:
      'Helpdesk ticketing module inside a client’s build of ezAtlas’s fixed-asset management app. Other developers built the asset-management product itself. I rebuilt the ticketing module and took it to production between January and May 2026.',
    stack: ['Angular 18', 'Reactive Forms', 'ECharts', 'ng-select', 'Spring Boot', 'Azure Pipelines'],
    highlights: [
      'Helpdesk ticketing: new ticket, list and detail views with dynamic tabbed forms, child incidents, activity history and attachments',
      'SLA policies with multi-level escalation matrices, timers, breach flags and P1–P4 priorities',
      'Ticketing overview dashboard with drill-down into incident reports (list/card views and export)',
      'Popup-based SSO login with route guards on ticketing screens',
      'Mail configuration, domain and ticket-group masters, and an end-user role guard',
      'Backend changes in Spring Boot: incident list search and sort, and incident report date handling',
    ],
  },
  {
    id: 'eznexus',
    title: 'ezNexus — Unified IT Management Platform',
    category: 'Professional',
    client: 'Next-gen product · ezAtlas · Frontend developer',
    summary:
      'A single Angular app that brings ITOM, ITSM, ITAM, SLA, leasing, purchase requests, risk, projects and analytics together under one shell with role-based navigation. I set up the application and developed it: about half the code is new, and the rest is modules from our DAAS, asset-management and ezNMS codebases that I integrated.',
    stack: ['Angular 18 Standalone', 'Functional interceptors', 'ECharts', 'ApexCharts', 'FullCalendar'],
    highlights: [
      '14 lazy-loaded route groups, about 320 standalone components and a central navigation config',
      'Functional auth and error HTTP interceptors, and an auth guard on the app shell',
      'ITOM screens (discovery, servers, alerts, network, APM, patch, compliance, capacity and maintenance) as prototypes, plus a CMDB with device details',
      'ITAM: integrated our existing transfer, audit and depreciation flows and added asset, software and warranty screens',
      'Offline demo mode for ITSM: an HTTP interceptor serves seeded data from browser storage for client demos',
    ],
  },
  {
    id: 'eznms',
    title: 'ezNMS — Network & IT Operations Monitoring',
    category: 'Professional',
    client: 'Product · ezAtlas · Frontend developer',
    summary:
      'Network and IT-operations monitoring frontend that I set up on the Dashonic template with Angular standalone components. It later grew into a wider product: I merged in ticketing and leasing modules from our other products, and teammates added the asset-management base, SLA setup and masters.',
    stack: ['Angular 18', 'Dashonic', 'ECharts (incl. geo maps)'],
    highlights: [
      '7 monitoring dashboards: network, server performance, traffic, devices, cloud, patches and certificates',
      'Agent management with shared table, pagination and modal components',
      'SLA dashboards and commercial, operations and governance screens, plus API services wiring the KPI, measurement and penalty forms',
      'App foundation (layout, login, routing), Azure Pipelines CI and environment configs',
    ],
  },
  {
    id: 's2p',
    title: 'Source-to-Pay e-Procurement Platform',
    category: 'Professional',
    client: 'Global procurement product · ezAtlas · Frontend developer',
    summary:
      'Enterprise sourcing and procurement app for buyers, vendors and approvers. It covers sourcing requests, RFP/RFQ with technical and commercial bids, negotiation, reverse auctions and reports. Version 2 added catalogue, cart, POs and contracts.',
    stack: ['Angular 16', 'ngx-translate', 'Keycloak', 'RxJS', 'ApexCharts', 'xlsx', 'jsPDF'],
    highlights: [
      'Took the app multilingual: 7 languages (en, de, es, fr, hi, ja, zh), about 1,350 keys each, across about 70 templates',
      'Sourcing requests: added form autosave and open/closed SR report views, and fixed line-item and date-filter issues',
      'Fixes and changes across the RFP flow (create, launch, modify, negotiation, sanction approval); reworked the SR and RFP email templates and added reminder and cancellation mails',
      'Reverse auctions: bidding-info refresh, auction report fields and price-discovery report filters',
      'Session auto-logout: HostListener activity tracking, a 19-minute inactivity timer with a 15-second translated countdown, then Keycloak logout',
      'Resolved about 140 tracked bugs across sourcing, auctions, reports and dashboards',
    ],
    details: [
      {
        heading: 'Version 2 — order management',
        body: [
          'Reworked the catalogue (image display), cart and wishlist',
          'PO create, approval, view and preview rework',
          'Reworked the commercial and non-commercial contract forms, and added contract active/expired status in the catalogue',
          'Form redesign across vendor, user, company, budget and DOA masters',
        ],
      },
      {
        heading: 'Performance',
        body: 'Search debouncing, fewer dashboard API calls, buyer-profile and contract-status optimisation, and inline styles moved into global SCSS.',
      },
    ],
  },
  {
    id: 'price-calculator-otel',
    title: 'Price Calculator API with OpenTelemetry',
    category: 'Personal',
    status: 'Completed',
    client: 'Personal project · Go',
    summary:
      'A Go REST API that calculates prices including tax, instrumented end to end with OpenTelemetry distributed tracing.',
    stack: ['Go', 'Gorilla Mux', 'OpenTelemetry', 'OTLP', 'OTel Collector'],
    highlights: [
      'REST endpoints to set the base price and tax rate and to calculate the total',
      'Every handler wrapped with otelhttp for automatic request tracing',
      'Traces exported over OTLP/HTTP to an OpenTelemetry Collector with a custom config',
      'Service name set with OTel semantic conventions; traces viewed in Jaeger',
    ],
    links: [{ label: 'View on GitHub', url: 'https://github.com/anshu-nayak/price-calculator-opentelementry' }],
  },
  // Hidden for now — uncomment to show the AWS / Terraform / Jenkins project again.
  //   {
  //     id: 'aws-s3-cicd',
  //     title: 'AWS S3 Static Website with Terraform & Jenkins',
  //     category: 'Personal',
  //     status: 'In progress',
  //     client: 'Personal project · Cloud & DevOps',
  //     summary:
  //       'A static website hosted on Amazon S3, with the infrastructure provisioned by Terraform and deployments automated by a Jenkins CI/CD pipeline.',
  //     stack: ['AWS S3', 'Terraform', 'Jenkins', 'AWS CLI', 'HTML/CSS/JS'],
  //     highlights: [
  //       'Infrastructure as Code: S3 website hosting defined in Terraform',
  //       'Jenkinsfile pipeline that deploys website changes automatically',
  //       'Build environment set up on Amazon Linux 2023 with Java 17 and Jenkins',
  //     ],
  //     links: [
  //       { label: 'Terraform repo', url: 'https://github.com/anshu-nayak/AWS-Terraform' },
  //       { label: 'Website repo', url: 'https://github.com/anshu-nayak/AWS-S3-Web_app' },
  //     ],
  //   },
  {
    id: 'churn',
    title: 'Banking Customer Churn Analysis',
    category: 'Analytics',
    client: 'PGP Business Analytics · MIT-WPU',
    summary:
      'Power BI analysis of banking customer churn trends, identifying the segments and drivers behind attrition.',
    stack: ['Power BI', 'DAX', 'Excel'],
    highlights: ['Interactive churn dashboards by segment, tenure and product', 'Driver analysis to support retention decisions'],
  },
  {
    id: 'millets',
    title: 'Consumer Demand Mapping — PRADAN',
    category: 'Analytics',
    client: 'MBA project · Utkal University · 2020',
    summary:
      'Consumer awareness and demand mapping for small millets, aromatic rice, groundnut and dal in urban markets.',
    stack: ['Market research', 'Survey design', 'Excel'],
    highlights: ['Urban consumer survey and demand mapping', 'Recommendations for market linkage'],
  },
  {
    id: 'irrigation',
    title: 'Smart Irrigation System',
    category: 'Academic',
    client: 'B.Tech capstone · Team leader',
    summary:
      'Designed a smart irrigation system for watershed-scale water management. The accompanying thesis was published.',
    stack: ['Agricultural Engineering', 'Sensors', 'Watershed analysis'],
    highlights: ['Led the capstone team', 'Published: “A Study on Smart Irrigation System on a Watershed”'],
  },
]

export const skills = [
  {
    group: 'Frontend',
    items: ['Angular 18', 'TypeScript', 'RxJS', 'Standalone Components', 'Reactive Forms', 'JavaScript (ES6+)', 'HTML5', 'SCSS', 'Bootstrap 5'],
  },
  {
    group: 'Architecture',
    items: ['Reusable component libraries', 'Lazy-loaded routing', 'Route guards', 'HTTP interceptors', 'Server-side pagination', 'Async job queues', 'Server-Sent Events', 'Multi-tenant client builds'],
  },
  {
    group: 'Security & Access',
    items: [
      'Keycloak',
      'BFF session auth',
      'OAuth2 / OIDC',
      'JWT',
      'SSO (Azure AD)',
      // 'RBAC',
      'Session idle timeout',
      'Permission-gated UI',
    ],
  },
  {
    group: 'Backend',
    items: ['Java 17 / 21', 'Spring Boot 3', 'Spring Data JPA', 'Spring Security (JWT)', 'REST APIs', 'PostgreSQL', 'Apache POI', 'Spring Mail + Thymeleaf', 'Scheduled jobs', 'OpenAPI / Swagger', 'Maven', 'WhatsApp Cloud API', 'Webhooks', 'Go', 'OpenTelemetry'],
  },
  // Hidden for now — Go and OpenTelemetry moved to Backend above.
  // {
  //   group: 'Cloud & DevOps',
  //   items: ['AWS S3', 'Terraform', 'Jenkins', 'Linux'],
  // },
  {
    group: 'Dashboards & Reporting',
    items: ['ECharts', 'ApexCharts', 'SheetJS', 'jsPDF', 'Excel / CSV / PDF export'],
  },
  {
    group: 'Analytics',
    items: ['Power BI', 'Tableau', 'SAS', 'Orange', 'SQL', 'MS Excel', 'Forecasting'],
  },
  {
    group: 'AI Tooling',
    items: ['Claude Code', 'GitHub Copilot', 'ChatGPT', 'GenAI integration'],
  },
  {
    group: 'Tools & Process',
    items: [
      'Git',
      'Azure DevOps',
      'CI/CD',
      'Angular CLI',
      'npm',
      // 'Jasmine',
      // 'Karma',
      'Agile / Scrum',
      'Client requirement gathering',
      'i18n',
    ],
  },
  {
    group: 'Domain',
    items: ['ITSM / ITIL', 'ITOM / ITAM', 'IFRS lease accounting', 'Vendor management', 'RFx & reverse auctions', 'Source-to-Pay', 'OCI punch-out', 'ServiceNow CMDB', 'Maker-checker approvals'],
  },
]

export const education = [
  {
    degree: 'Post Graduate Program in Business Analytics',
    school: 'MIT World Peace University',
    location: 'Pune, India',
    period: '2023 – 2024',
    note: 'Analysed banking customer churn in Power BI; completed the PwC and Accenture job simulations.',
  },
  {
    degree: 'MBA, Agricultural Business & Management',
    school: 'Utkal University',
    location: 'Bhubaneswar, India',
    period: '2019 – 2021',
    note: 'Consumer awareness and demand mapping project with PRADAN.',
  },
  {
    degree: 'B.Tech, Agricultural Engineering',
    school: 'Centurion University of Technology & Management',
    location: 'Paralakhemundi, India',
    period: '2015 – 2019',
    note: 'Capstone: Smart Irrigation System (team leader). Published thesis.',
  },
]

// Add `url` to any entry to link to the credential
export const certifications = [
  { title: 'Angular — The Complete Guide (2025 Edition)', issuer: 'Udemy', url: null },
  { title: 'Go — The Complete Guide', issuer: 'Udemy', url: null },
  { title: 'Power BI Job Simulation', issuer: 'PwC Switzerland · Forage', url: null },
  { title: 'Data Analytics & Visualization Job Simulation', issuer: 'Accenture North America · Forage', url: null },
  { title: 'Microsoft Excel — Beginner to Advanced', issuer: 'Udemy', url: null },
]

export const publications = [
  { title: 'A Study on Smart Irrigation System on a Watershed', venue: 'B.Tech thesis · Centurion University', url: null },
]

export const languages = [
  { name: 'Odia', level: 'Native' },
  { name: 'Hindi', level: 'Proficient (C2)' },
  { name: 'English', level: 'Advanced (C1)' },
]
