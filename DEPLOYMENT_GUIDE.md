# UAE Premium Corporate Services & Business Consultancy - Next.js 15 & Prisma Production Deployment Blueprint

This deployment guide outlines the complete enterprise-grade database models, API routing architecture, structure diagrams, and production deployment parameters to lift this platform directly to AWS, Vercel, or any sovereign Cloud with complete Next.js 15 Server-Actions compatibility.

---

## 1. Comprehensive Next.js 15 Directory Structure

In production, map your Next.js project to follow this optimized directory structure:

```text
├── src/
│   ├── app/
│   │   ├── [lang]/                             # Bilingual Route Group (English / Arabic)
│   │   │   ├── layout.tsx                      # Bilingual Root Layout
│   │   │   ├── page.tsx                        # Home Page (RTL / LTR compliant)
│   │   │   ├── about/page.tsx                  # About Corporate Page
│   │   │   ├── services/
│   │   │   │   ├── page.tsx                    # Services Hub Grid
│   │   │   │   └── [slug]/page.tsx             # Dynamic Service Item Render
│   │   │   ├── business-setup/page.tsx         # Dedicated Setup calculator
│   │   │   ├── tax-accounting/page.tsx         # Tax VAT advisor
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx                    # Blog Search Archive
│   │   │   │   └── [slug]/page.tsx             # Interactive Blog post + Rich Schema
│   │   │   ├── admin/                          # Secure Boardroom Operations Center
│   │   │   │   ├── page.tsx                    # Dashboard Analytics
│   │   │   │   ├── leads/page.tsx              # Leads management panel
│   │   │   │   ├── sitemap/page.tsx            # Rich Yoast/RankMath tools (SEO center)
│   │   │   │   └── careers/page.tsx            # Career openings admin
│   │   │   ├── contact/page.tsx                # Lead Booking & Contacts Form
│   │   │   └── careers/page.tsx                # Active Careers Application Page
│   │   ├── api/                                # Backend Endpoint Matrix
│   │   │   ├── ai/
│   │   │   │   └── generate/route.ts           # Gemini API generator proxies
│   │   │   ├── leads/route.ts                  # Leads intake CRUD
│   │   │   ├── sitemap/route.ts                # Dynamic automated sitemap.xml
│   │   │   └── auth/[...nextauth]/route.ts     # NextAuth Google/Microsoft Oauth
│   ├── components/
│   │   ├── ui/                                 # Shared design primitives (shadcn)
│   │   ├── layout/
│   │   │   ├── header.tsx                      # Navigation Bar + Arabic toggler
│   │   │   └── footer.tsx                      # Contact cards & rich links map
│   │   ├── elements/
│   │   │   ├── seo-analyser.tsx                # Realtime keyword density logic
│   │   │   ├── multi-step-booking.tsx          # Consultation schedule system
│   │   │   └── statistics-counter.tsx          # Motion-powered counter
│   ├── lib/
│   │   ├── db.ts                               # Prisma Client central instance
│   │   ├── gemini.ts                           # Server-side GenAI SDK loader
│   │   └── s3.ts                               # AWS S3 file upload handler
```

---

## 2. PostgreSQL Enterprise Database Schema (Prisma ORM Models)

Below is the production `schema.prisma`. It is strictly typed, defines proper indexes for high-speed indexing, supports full localization, and maintains a secure audit log trace.

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

// User & Role models for administrative panels
model User {
  id            String    @id @default(uuid())
  name          String?
  email         String    @unique
  passwordHash  String
  role          Role      @default(EDITOR)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
  sessions      Session[]
  logs          AuditLog[]
}

enum Role {
  SUPER_ADMIN
  ADMIN
  EDITOR
}

model Session {
  id           String   @id @default(uuid())
  userId       String
  expiresAt    DateTime
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
}

// Interactive Services Schema supporting Arabic RTL Translations
model Service {
  id             String    @id @default(uuid())
  slug           String    @unique
  titleEn        String
  titleAr        String
  descriptionEn  String
  descriptionAr  String
  fullContentEn  String    @db.Text
  fullContentAr  String    @db.Text
  category       String    // "CSP", "Tax & Finance", "Logistics", "IT", "Government"
  icon           String    // Lucide Icon designation
  priceEn        String?
  priceAr        String?
  createdAt      DateTime  @default(now())
  leads          Lead[]
}

// Leads CRM tracking complete consultation schedule parameters
model Lead {
  id             String    @id @default(uuid())
  name           String
  email          String
  phone          String
  companyName    String?
  serviceId      String?
  service        Service?  @relation(fields: [serviceId], references: [id])
  message        String    @db.Text
  status         LeadStatus @default(NEW)
  source         String    // "Contact Form", "WhatsApp Widget", "Meeting booking"
  preferredDate  String?
  preferredTime  String?
  createdAt      DateTime  @default(now())
  updatedAt      DateTime  @updatedAt
}

enum LeadStatus {
  NEW
  CONTACTED
  QUALIFIED
  CLOSED
}

// Blog Posts containing robust rankmath components
model BlogPost {
  id             String    @id @default(uuid())
  slug           String    @unique
  title          String
  content        String    @db.Text
  summary        String    @db.Text
  language       String    // "en" or "ar"
  author         String
  category       String
  image          String
  status         PublishStatus @default(DRAFT)
  publishedAt    DateTime  @default(now())
  
  // Embedded Yoast/RankMath SEO Schema Variables
  focusKeyword   String
  metaTitle      String
  metaDescription String
  canonicalUrl   String
  seoScore       Int       @default(0)
  keywordDensity Float     @default(0.0)
  readabilityScore Int     @default(0)
  aiSuggestions  String[]  // Array of string optimization metrics
}

enum PublishStatus {
  DRAFT
  PUBLISHED
}

// Career Placement Schema
model CareerOpening {
  id             String    @id @default(uuid())
  titleEn        String
  titleAr        String
  departmentEn   String
  departmentAr   String
  locationEn     String
  locationAr     String
  typeEn         String    // "Full-time", "Contract"
  typeAr         String
  salaryRange    String?
  requirementsEn String[]
  requirementsAr String[]
  descriptionEn  String    @db.Text
  descriptionAr  String    @db.Text
  status         CareerStatus @default(ACTIVE)
  createdAt      DateTime  @default(now())
}

enum CareerStatus {
  ACTIVE
  CLOSED
}

// Immutable Security System Audit Trail
model AuditLog {
  id         String   @id @default(uuid())
  timestamp  DateTime @default(now())
  userId     String?
  userEmail  String?
  action     String
  details    String   @db.Text
  ipAddress  String
  user       User?    @relation(fields: [userId], references: [id])
}

// Global Site Variable state overrides
model SiteSettings {
  id             String   @id @default("singleton_settings")
  siteNameEn     String
  siteNameAr     String
  taglineEn      String
  taglineAr      String
  phone          String
  email          String
  addressEn      String
  addressAr      String
  whatsappNumber String
  officeHoursEn  String
  officeHoursAr  String
  metaKeywordsEn String
  metaKeywordsAr String
}
```

---

## 3. SEO Schema.org Structured Metadata Generators

In Next.js, implement automated JSON-LD script blocks to dynamically inject LocalBusiness, Schema.org Corporate, and dynamic Page schemas on every route.

```tsx
// src/components/layout/schema-script.tsx
import { GeneralSettings } from "@/types";

export default function SchemaScript({ settings }: { settings: GeneralSettings }) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": settings.siteNameEn,
    "alternateName": settings.siteNameAr,
    "image": "https://apexsovereign.ae/logo.png",
    "@id": "https://apexsovereign.ae/#localbusiness",
    "url": "https://apexsovereign.ae",
    "telephone": settings.phone,
    "email": settings.email,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": settings.addressEn,
      "addressLocality": "Dubai",
      "addressRegion": "Dubai",
      "postalCode": "00000",
      "addressCountry": "AE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.204849,
      "longitude": 55.270783
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "08:30",
      "closes": "18:00"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
    />
  );
}
```

---

## 4. Production Deployment Checklist with Security Headers

### Step 1: Environment System Variables (.env)
Provision these essential production parameters on your Host Console:

```env
NODE_ENV="production"
DATABASE_URL="postgresql://db_user:db_password@hostname:5432/core_db?sslmode=require"
NEXTAUTH_SECRET="use-a-premium-high-entropy-hash-here-64-chars"
NEXTAUTH_URL="https://apexsovereign.ae"
GEMINI_API_KEY="your-google-cloud-gemini-api-key"
RESEND_API_KEY="re_secure_api_key_from_resend"
AWS_ACCESS_KEY_ID="s3_management_key_id"
AWS_SECRET_ACCESS_KEY="s3_management_secure_secret"
AWS_S3_BUCKET_NAME="ae-apexsovereign-media"
```

### Step 2: Next.js Security Headers Configuration
Introduce robust OWASP compliance headers in `next.config.js`:

```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://ssl.google-analytics.com https://static.clarity.ms; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://images.unsplash.com https://apexsovereign.ae; connect-src 'self' https://api.google-analytics.com https://*.clarity.ms;"
          }
        ],
      },
    ]
  },
}
```

### Step 3: Migration and Scaling
1. **Initialize Prisma Client**: Run `npx prisma migrate deploy` in your CI/CD pipeline to safely apply Postgres table schemas without resetting active datasets.
2. **CDN Delivery**: Route traffic through Cloudflare or CloudFront to enable edge-level DDoS protection, Brotli compression, and ultra-low latency assets caching in the Middle East region.
