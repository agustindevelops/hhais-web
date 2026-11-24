type SeedAction = {
  id: string;
  label: string;
  href: string;
  target?: "_self" | "_blank";
  rel?: string;
  ariaLabel?: string;
  variant?: "primary" | "secondary" | "text";
};

type SeedMedia = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type SeedFeature = {
  id: string;
  text: string;
  detailHref?: string;
};

type SeedUnit = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  iconKey?: string;
  badge?: string;
  features?: SeedFeature[];
  tags?: string[];
  media?: SeedMedia;
  actions?: SeedAction[];
  showAllFeatures?: boolean;
};

export type SeedPortfolioProject = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  supportingText?: string;
  media?: SeedMedia;
  units: SeedUnit[];
  actions?: SeedAction[];
};

export const portfolioProjects: SeedPortfolioProject[] = [
  {
    id: "aniah-social-events",
    title: "Aniah Social Events",
    eyebrow: "Integrated business platform · 3 connected applications",
    description:
      "Built three interconnected applications that take an event from customer booking and secure payment through business administration to physical inventory fulfillment. A shared backend connects the public storefront, operations dashboard, and warehouse mobile app into one cohesive business system.",
    supportingText:
      "Customer booking & payment → Operations & inventory → Warehouse pickup & return",
    units: [
      {
        id: "ase-customer-website",
        title: "Customer Website",
        subtitle: "Public storefront & booking",
        iconKey: "ase-customer-website",
        badge: "Live · Public",
        description:
          "A customer-facing experience that converts event inquiries into booked, paid orders connected to live package and availability data.",
        features: [
          {
            id: "ase-customer-booking",
            text: "Multi-step booking with package styles, guest counts, dates, and event details",
          },
          {
            id: "ase-customer-catalog",
            text: "Live celebration catalog and date availability from the central API",
          },
          {
            id: "ase-customer-stripe",
            text: "Stripe Checkout with server-validated pricing and payment confirmation",
          },
          {
            id: "ase-customer-contentful",
            text: "Contentful-managed landing pages, galleries, services, FAQs, and blog",
          },
          {
            id: "ase-customer-photos",
            text: "Custom event photo uploads attached to customer reservations",
          },
          {
            id: "ase-customer-calendly",
            text: "Calendly consultation booking and Mailchimp email subscriptions",
          },
          {
            id: "ase-customer-analytics",
            text: "Google Analytics and Google Tag Manager integrations",
          },
        ],
        tags: [
          "Next.js 15",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Contentful",
          "Stripe",
          "Google Analytics",
          "Google Tag Manager",
          "Calendly",
          "Mailchimp",
        ],
        actions: [
          {
            id: "ase-customer-visit",
            label: "Visit website",
            href: "https://aniahsocialevents.com/",
          },
          {
            id: "ase-customer-github",
            label: "GitHub repository",
            href: "https://github.com/agustindevelops/aniah-social-events",
          },
        ],
      },
      {
        id: "ase-admin-operations",
        title: "Administration & API",
        subtitle: "Operations dashboard & system of record",
        iconKey: "ase-admin-operations",
        badge: "Live · Restricted access",
        description:
          "The central operations platform and API powering inventory, package publishing, event orders, payments, and secure data access.",
        features: [
          {
            id: "ase-admin-data-model",
            text: "Prisma and PostgreSQL data model for inventory, packages, and event orders",
          },
          {
            id: "ase-admin-dashboard",
            text: "Operations dashboard with warehouse totals, upcoming events, issues, and activity",
          },
          {
            id: "ase-admin-inventory",
            text: "Searchable inventory with warehouse, category, location, and archive filters",
          },
          {
            id: "ase-admin-packages",
            text: "Package publishing that feeds the customer storefront through a shared API",
          },
          {
            id: "ase-admin-stripe",
            text: "Server-side Stripe Checkout sessions, price validation, and payment webhooks",
          },
          {
            id: "ase-admin-auth",
            text: "Firebase authentication with verified tokens and organization-scoped authorization",
          },
          {
            id: "ase-admin-r2",
            text: "Cloudflare R2 asset storage with secure presigned upload workflows",
          },
        ],
        tags: [
          "Next.js 15",
          "React 19",
          "TypeScript",
          "Prisma 7",
          "PostgreSQL",
          "Firebase Auth",
          "Stripe",
          "Cloudflare R2",
        ],
        actions: [
          {
            id: "ase-admin-visit",
            label: "Visit admin portal",
            href: "https://admin.aniahsocialevents.com/",
          },
          {
            id: "ase-admin-github",
            label: "GitHub repository",
            href: "https://github.com/agustindevelops/ase-wms-web",
          },
        ],
      },
      {
        id: "ase-warehouse-mobile",
        title: "Warehouse Mobile App",
        subtitle: "Inventory labeling & order fulfillment",
        iconKey: "ase-warehouse-mobile",
        badge: "Internal Android app · Google Play access on request",
        description:
          "An authenticated Android warehouse tool for cataloging rental inventory, printing QR labels, locating items, and processing event pickups and returns.",
        features: [
          {
            id: "ase-warehouse-ble",
            text: "Native Bluetooth Low Energy integration with NIIMBOT D110 label printers",
          },
          {
            id: "ase-warehouse-labels",
            text: "On-device QR label generation and printing for inventory and locations",
          },
          {
            id: "ase-warehouse-scan",
            text: "Camera-based QR scanning for identifying items and assigning storage locations",
          },
          {
            id: "ase-warehouse-mapping",
            text: "Hierarchical warehouse mapping across zones, aisles, racks, and shelves",
          },
          {
            id: "ase-warehouse-picking",
            text: "Event-order picking and returns with item-level quantity tracking",
          },
          {
            id: "ase-warehouse-auth",
            text: "Firebase custom-token sign-in and authenticated Bearer-token API requests",
          },
          {
            id: "ase-warehouse-photos",
            text: "In-app inventory photography with secure Cloudflare R2 uploads",
          },
        ],
        tags: [
          "React Native",
          "Expo",
          "TypeScript",
          "Firebase Auth",
          "Bluetooth LE",
          "NIIMBOT D110",
          "gluestack-ui",
          "UniWind",
        ],
        actions: [
          {
            id: "ase-warehouse-github",
            label: "GitHub repository",
            href: "https://github.com/agustindevelops/ase-wms-app",
          },
        ],
      },
    ],
  },
  {
    id: "laiz",
    title: "LAIZ",
    eyebrow: "AI-assisted wellness platform · 2 connected applications",
    description:
      "A connected mobile application and backend built to bring food logging, activity tracking, personal goals, actionable plans, and long-term progress into one experience. A cross-platform client handles everyday use while a dedicated API supports secure accounts, persistent records, and AI-assisted functionality.",
    supportingText:
      "Mobile experience ↔ Authenticated API ↔ Persistent data & AI services",
    units: [
      {
        id: "laiz-mobile",
        title: "LAIZ Mobile",
        subtitle: "Cross-platform wellness tracker",
        iconKey: "laiz-mobile",
        badge: "MVP test release in development",
        description:
          "A mobile experience designed to make daily tracking practical while connecting individual actions to clear personal goals and longer-term trends.",
        showAllFeatures: true,
        features: [
          {
            id: "laiz-mobile-food",
            text: "Food tracking with daily intake records and accessible history",
            detailHref: "/projects/laiz#mobile-application-the-daily-experience",
          },
          {
            id: "laiz-mobile-activity",
            text: "Activity tracking alongside nutrition in one routine",
            detailHref: "/projects/laiz#mobile-application-the-daily-experience",
          },
          {
            id: "laiz-mobile-goals",
            text: "Personal goal creation and progress tracking",
            detailHref: "/projects/laiz#4-turning-the-experiment-into-a-product-design",
          },
          {
            id: "laiz-mobile-plans",
            text: "Plan creation and follow-through tracking",
            detailHref: "/projects/laiz#4-turning-the-experiment-into-a-product-design",
          },
          {
            id: "laiz-mobile-progress",
            text: "Progress views connecting daily actions with longer-term trends",
            detailHref: "/projects/laiz#4-turning-the-experiment-into-a-product-design",
          },
        ],
        tags: ["React Native", "Expo", "TypeScript"],
        actions: [
          {
            id: "laiz-mobile-github",
            label: "GitHub repository",
            href: "https://github.com/agustindevelops/nutrAItion-mobile",
          },
        ],
      },
      {
        id: "laiz-backend",
        title: "LAIZ API & AI Services",
        subtitle: "Authentication, data persistence & intelligent workflows",
        iconKey: "laiz-backend",
        badge: "Backend in development",
        description:
          "A Python API that centralizes authentication, long-lived tracking records, and the services required to connect mobile input with intelligent planning experiences.",
        showAllFeatures: true,
        features: [
          {
            id: "laiz-api-fastapi",
            text: "Python/FastAPI backend serving the mobile application's API contracts",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
          {
            id: "laiz-api-auth",
            text: "Firebase-authenticated endpoints and server-side token verification",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
          {
            id: "laiz-api-postgres",
            text: "PostgreSQL persistence for application data",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
          {
            id: "laiz-api-migrations",
            text: "Alembic migrations for version-controlled database changes",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
          {
            id: "laiz-api-ai",
            text: "OpenAI integration supporting AI-assisted application workflows",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
          {
            id: "laiz-api-docker",
            text: "Docker-based local development and service configuration",
            detailHref: "/projects/laiz#backend-the-system-behind-the-experience",
          },
        ],
        tags: [
          "Python",
          "FastAPI",
          "PostgreSQL",
          "Alembic",
          "Firebase Authentication",
          "OpenAI",
          "Docker",
        ],
        actions: [
          {
            id: "laiz-backend-github",
            label: "GitHub repository",
            href: "https://github.com/agustindevelops/nutrAItion-backend",
          },
        ],
      },
    ],
    actions: [
      {
        id: "laiz-case-study",
        label: "Read case study",
        href: "/projects/laiz",
        variant: "primary",
      },
      {
        id: "laiz-website",
        label: "LAIZ project website",
        href: "https://hhais.com/projects/laiz",
      },
    ],
  },
  {
    id: "me-picnics",
    title: "M.E. Picnics",
    description:
      "A full-stack booking website for a picnic experience company, combining marketing, scheduling, payments, and calendar management.",
    units: [
      {
        id: "me-picnics-site",
        title: "M.E. Picnics",
        features: [
          {
            id: "me-picnics-packages",
            text: "Built the website using Next.js with service packages configured as Stripe products.",
          },
          {
            id: "me-picnics-checkout",
            text: "Integrated Stripe Checkout and connected bookings to the client’s Google Calendar.",
          },
          {
            id: "me-picnics-analytics",
            text: "Added Google Analytics and SEO-focused pages for picnic-related searches in San Antonio.",
          },
          {
            id: "me-picnics-deploy",
            text: "Deployed and maintained the site on Netlify.",
          },
        ],
        tags: ["Next.js", "Stripe", "Google Calendar", "Google Analytics", "Netlify"],
      },
    ],
    actions: [
      {
        id: "me-picnics-visit",
        label: "Visit site",
        href: "https://mepicnics.com",
      },
    ],
  },
];
