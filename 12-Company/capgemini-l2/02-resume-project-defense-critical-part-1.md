---
title: 4. Resume & Project Defense (CRITICAL)
description: 'Part 2 of 6 of Capgemini L2 Interview – Complete Preparation Guide: Resume & Project Defense (CRITICAL) (PROJECT 1: UTEC by UltraTech (Iprogrammer Solutions,…'
tags: [company, prep]
status: active
updated: 2026-05-17
part: 2/6
---

# 4. Resume & Project Defense (CRITICAL)

> **This is the #1 section Capgemini L2 evaluates.** Know every bullet point on your resume cold.

---

## PROJECT 1: UTEC by UltraTech (Iprogrammer Solutions, Dec 2021 – Sept 2024)

> **UTEC** is UltraTech Cement's digital home-building platform connecting IHBs (Individual Home Builders) with partners (architects, engineers, contractors, dealers/retailers). 110-person team, serving thousands of construction sites across India. I was the **Senior Node.js Developer** leading backend development for nearly 3 years.

---

### Q1. Walk me through the UTEC architecture

**30-sec answer:** "UTEC is UltraTech Cement's digital home-building platform connecting Individual Home Builders with construction partners — architects, engineers, contractors, and dealers — across India. I led the backend as Senior Node.js Developer for nearly 3 years on a 110-person team. The architecture is fully serverless on AWS — 245+ Lambda functions organized as nested CloudFormation stacks, with MySQL, MongoDB, Redis, OpenSearch, and 10+ third-party integrations."

<details>
<summary>Answer</summary>

**Interview tip:** Start with a 30-second elevator pitch, then go deep only if they ask.

**A (Deep version — if they say "tell me more"):** "Here's what I actually built and managed:

**Two SAM Projects — clear separation of concerns:**

1. **`utec-microservices`** — The core API backend with **245+ Lambda functions** organized as **5 nested CloudFormation stacks**:
   - `PartnerProfilesStack` (~50 functions) — Partner profiles, store management, approval workflows
   - `UserProfilesStack` (~43 functions) — IHB profiles, home-building stages, favourites
   - `AdminPanelServiceStack` (~26 functions) — Admin panel CRUD, notification management
   - `V1CcpStack` (~39 functions) — Contact Center Platform / Knowlarity telephony
   - `UtecGeographyStack` (~7 functions) — Pincode/geography management
   - Plus ~80+ functions at root level (eKYC, QR engine, style quiz, search, WebSocket, etc.)

2. **`backend-lambdas`** — ~70+ Lambda functions for **background/event processing**: Cognito triggers (custom OTP auth), S3 thumbnail generation, watermarking, PDF generation, CleverTap sync, Athena reporting, SQS processing, payment webhooks.

3. **`service-notification-engine`** — A standalone SAM app I built: **17 Lambda functions** for multi-channel notifications (Push/SMS/Email/WhatsApp) with priority-based SQS routing.

**Tech Stack:**

- **API Layer:** Node.js REST APIs behind AWS API Gateway with Lambda REQUEST authorizer (JWT + Redis-cached permissions)
- **Databases:** MySQL (RDS + Read Replicas) via Sequelize ORM + raw `mysql2` for stored procedures | MongoDB/DocumentDB for notification logs and change history | Redis (ElastiCache cluster) for caching
- **Search:** Migrated from Apache Solr → AWS OpenSearch (4 indexes: ihb, expert, dealer, nspartner) with geo_point queries
- **Storage:** S3 with presigned URLs for secure uploads, CloudFront CDN for downloads
- **Infrastructure:** Nested CloudFormation stacks (to overcome 500-resource limit), environment-specific Lambda Layers for config, RDS Proxy, VPC with conditional provisioning
- **Integrations:** Knowlarity (telephony), Firebase FCM (push), mTalkz (SMS), AWS SES (email), Yellow.ai (WhatsApp), Spring Verify (eKYC), AuthBridge, PayU (payments), CleverTap (analytics), AWS Polly (text-to-speech)
- **Scale:** 110-person team, 5 environments (test, stage, preprod, prod, production)
- **SDLC:** Jira for task tracking, Git branching per environment, code reviews mandatory, SAM CLI for local testing (`sam local invoke`), CloudFormation deployments via `sam deploy` with `samconfig.toml` per environment"

</details>

### Q2. What were the MAJOR features YOU personally built at UTEC?

<details>
<summary>Answer</summary>

**Interview tip:** Don't list all 9 features at once. Lead with your top 3 (Notification Engine, OpenSearch Migration, Nested Stacks), then say "I also built..." if time allows.

**A:** "The three biggest things I owned were: (1) a standalone multi-channel notification engine I built from scratch, (2) the full search infrastructure migration from Solr to AWS OpenSearch, and (3) the nested CloudFormation stack architecture that let us scale past 245 Lambda functions. Beyond that, I built the presigned URL service, led VAPT security fixes, authored 100+ stored procedures, built the call center module, eKYC verification, and several other features. Let me walk through the key ones:

</details>

## FEATURE 1: Notification Engine (service-notification-engine) — Built from Scratch

> This was a **greenfield project** I designed and built — a standalone multi-channel notification platform.

**Architecture:**

```text
API Request (POST /sendNotifications)
    │
    ▼
sendNotificationV2 Lambda
    │ → Validates via Joi schema
    │ → Calls MySQL SP `sendNotification` → gets templates + user preferences + profile
    │ → Formats templates with $(variable) substitution
    │ → Determines active channels per user preferences
    │
    ▼
publishNotification() → SNS Topic (HIGH or LOW priority)
    │
    ├── HIGH Priority SNS → SQS (BatchSize=10, no delay)
    │     ├── Push (FCM) Lambda
    │     ├── SMS (mTalkz) Lambda
    │     ├── Email (SES) Lambda
    │     └── WhatsApp (Yellow.ai) Lambda
    │
    └── LOW Priority SNS → SQS (BatchSize=100, 45s batching window)
          ├── Push Lambda
          ├── SMS Lambda
          ├── Email Lambda
          └── WhatsApp Lambda
    │
    ▼
Each channel Lambda → SQS → createUsersNotificationLogs → MongoDB (delivery logs)
Push failures → SQS → markInvalidFcmDevices → deactivates tokens in MySQL
Email bounces → SNS → handleEmailBounce Lambda
```

**Key technical decisions:**

- **Priority-based routing** — OTPs/login go to HIGH priority (instant delivery, SQS batch=10). General notifications go LOW priority (batch=100, 45s window to reduce Lambda invocations and costs)
- **4 Firebase apps** — IHB, Partner, BuyerApp, SellerApp — initialized separately with `admin.initializeApp`, routed by platform
- **Template management** — Templates stored in MySQL, fetched via stored procedure. Variable substitution: `$(userName)`, `$(otp)`, etc.
- **WhatsApp via Yellow.ai** — Template-based messages with params, media attachments, scheduling
- **SMS via mTalkz** — Indian SMS gateway with unicode support, shortlinks, separate OTP API key
- **Email SES** — Source: `[kept offline]`, bounce handling via SNS topic
- **FCM token lifecycle** — Invalid tokens auto-deactivated, preventing wasted push calls
- **MongoDB for logs** — DocumentDB for delivery audit trail (separate from main MySQL DB)

**Cross-questioning prep:**

- _Why SNS → SQS and not direct invocation?_ — Decoupling. If email Lambda fails, SMS still goes. SNS fan-out ensures all channels process independently. SQS provides retry with DLQ.
- _Why not direct SQS per channel?_ — SNS fan-out eliminates the need for the controller to know about all queues. Adding a new channel = add a subscription, no code change.
- _Why MongoDB for logs instead of MySQL?_ — Write-heavy, append-only, schema flexibility (different channels have different response fields). MongoDB handles document-level writes better for this pattern.
- _Cost concern?_ — Actually analyzed DocumentDB I/O costs: $922.60/month for 4.19B I/Os. Identified `notification_queues` growing ~200K records/3-4 months. Optimized by reducing unnecessary reads.

---

## FEATURE 2: OpenSearch Migration (Solr → AWS OpenSearch)

> Migrated the entire search infrastructure from self-hosted Apache Solr to AWS-managed OpenSearch.

**What I migrated:**

- **4 OpenSearch indexes:** `ihb` (Individual Home Builders), `expert` (architects/engineers/contractors), `dealer` (dealer/retailers), `nspartner` (not-selected partners)
- **Service Request index** — Admin panel listing with 60+ fields, complex geographic hierarchy (zone→state→region→depot→district→taluka→city→county→pincode)
- **Content search** — Posts, events, articles with persona-based filtering

**Technical implementation:**

1. **Index mappings with geo_point** — Enabled proximity-based search ("Find contractors within 10km"):

```json
{
  "mappings": {
    "properties": {
      "location": { "type": "geo_point" },
      "name": { "type": "text", "analyzer": "custom_edge_ngram" },
      "profession": { "type": "keyword" }
    }
  }
}
```

1. **Custom edgeNGram analyzer** — For autocomplete/typeahead on partner names and locations:
   - Built `custom_edge_ngram` analyzer with shingle tokenizer for prefix matching
   - `service_availability_management` index with specialized analyzers

2. **Dual-index management** — When a partner changes profession (e.g., contractor → dealer), auto-delete from `expert` index and re-index into `dealer` index

3. **OpenSearch client with AWS IAM auth** — Used `@opensearch-project/opensearch` + `aws-opensearch-connector` for Sigv4 authentication

4. **Bulk data migration** — Wrote SQL extraction queries (60+ field joins) → batch curl uploads. 38+ batch files for preprod alone.

5. **Hybrid transition** — Maintained Solr `readSolr/createSolr/updateSolr` alongside new OpenSearch `search/search2/update/delete/suggest` during migration window

**Result:** 30% faster query times, managed service (no Solr server maintenance), geo_distance searches that weren't possible before.

**Cross-questioning prep:**

- _Why OpenSearch over Elasticsearch?_ — AWS-managed, IAM-integrated, no cluster management overhead. Same API compatibility.
- _How did you handle zero-downtime migration?_ — Dual writes to both Solr and OpenSearch during transition. Switched reads to OpenSearch once verified. Then decommissioned Solr.
- _What about the slow admin panel?_ — Admin SR listing was doing MySQL queries with 60+ fields, multiple JOINs, LIKE conditions. Moving to OpenSearch with keyword fields and pre-indexed data made filtering instant.

---

## FEATURE 3: Nested CloudFormation Stacks Architecture

> CloudFormation has a **500 resource limit per stack**. With 245+ Lambda functions + API Gateway + roles + SQS queues, we'd blow past this. I designed the nested stack architecture.

**Architecture:**

```text
template.yml (Root Stack)
├── PartnerProfilesStack  → partnerProfile-template.yml
├── UserProfilesStack     → userProfile-template.yml
├── AdminPanelServiceStack → adminPanelService-template.yml
├── V1CcpStack            → v1Ccp-template.yml
├── UtecGeographyStack     → utecGeography-template.yml
├── Shared Resources:
│   ├── UtecMicroApi (API Gateway)
│   ├── lambdaExecutionRole (shared IAM role)
│   ├── CommonCodeLayer (business logic)
│   ├── FileOperationLayer (Puppeteer/Chromium for PDFs)
│   ├── 5x environment-specific config Layers
│   ├── SQS Queues (favourites, backend requests, TFA)
│   └── Root-level Lambda functions (~80+)
```

**Key design decisions:**

- **Domain-based splitting** — Partner, User, Admin, CCP, Geography are logical domains → each gets its own stack
- **Shared API Gateway** — Root stack creates the API, nested stacks reference it via `!GetAtt UtecMicroApi.RootResourceId`
- **Shared Lambda Authorizer** — `AUTHFUNCTIONARN` parameter passed to all nested stacks
- **Environment-conditional resources** — VPC attachment, config layers, etc. toggle via CloudFormation Conditions: `IsVPCNeeded`, `CreateProdResources`, `CreatePreprodResources`
- **Lambda Layer strategy** — `CommonCodeLayer` (shared libs, DB utils) applied to ALL functions. `FileOperationLayer` (Puppeteer/Chromium, 1.6GB) only to PDF generation functions. Config layers are conditional per environment.

**Migration process (from single stack):**

- Created new nested stack with different stack name
- Updated `samconfig.toml` with new stack name and parameters
- Managed API Gateway domain remapping for main + images + websocket endpoints
- Manually cleaned up ~100+ old Lambda functions from preprod
- Zero-downtime: created new stack → validated → switched domain → deleted old

**Result:** Reduced deployment time by 40%, overcame 500-resource limit, enabled independent stack updates (deploy just partner changes without touching CCP).

---

## FEATURE 4: Presigned URL Service (S3 Secure Upload)

> Built a centralized secure file upload system used by 30+ endpoints across the platform.

**How it works:**

```text
Client → Lambda (getPresignedURL) → Generates S3 PUT presigned URL (5-min expiry) → Client uploads directly to S3
```

**Key implementation details:**

- **Endpoint-based bucket routing** — Different endpoints upload to different S3 buckets:
  - Admin panel images → `UTEC_CONTAINER` bucket
  - User profile pics/posts → `USER_GEN_ASSETS` bucket
  - Auto-assignment data → `POLARIS` bucket
- **File extension whitelist** — Enforced per endpoint (prevents arbitrary file uploads — VAPT requirement)
- **3 access variants** — `index.js` (standard auth), `indexAuth.js` (admin auth with `getAdminId()` DB lookup), `indexNoAuth.js` (public endpoints)
- **Metadata tagging** — Each upload tagged with `isAdmin`, `platformSource`, `userId`, `platformId` for audit
- **Post-upload processing** — `move-s3-files` Lambda (SQS-triggered) moves files from `temp/` prefix to final location using `CopyObjectCommand`

**Cross-questioning prep:**

- _Why presigned URLs instead of uploading through your API?_ — Avoids Lambda memory/timeout limits for large files. Client uploads directly to S3. Lambda just generates the secure URL.
- _Security?_ — URL expires in 5 minutes. File extension whitelist. Content-Type validation. S3 bucket policies restrict public access.

---

## FEATURE 5: VAPT (Vulnerability Assessment & Penetration Testing)

> Conducted VAPT testing and fixed all reported vulnerabilities across the platform.

**What I implemented:**

1. **Input Sanitization Framework (Joi custom types):**
   - `htmlStrip()` — Removes ALL HTML tags using `sanitize-html` library (prevents XSS stored attacks)
   - `csvSanetize()` — Removes `()` and strips `= @ + -` prefixes from cell data (prevents CSV injection / DDE attacks)
   - `csvInjection()` — Regex-based CSV injection detection
   - `reqSanitize()` — Middleware that strips HTML from `body`, `queryStringParameters`, `pathParameters` using `(<([^>]+)>)` regex
   - `unescape()` — Lodash unescape for encoded entities
   - `sanetize()` — Strips `| & ; $ % @ " < > ( ) + ,` characters from inputs
   - Custom date validation, range validation, file extension validation

2. **Lambda Authorizer Security:**
   - JWT RS256 token validation
   - Redis-cached admin permissions with role-based access control
   - Origin whitelist validation (per-environment `originList.json`)
   - Module-level access checks (`module_id` permissions vs admin workgroup roles)

3. **Presigned URL hardening:**
   - File extension whitelist (no `.exe`, `.bat`, etc.)
   - Content-Type enforcement
   - 5-minute URL expiry

4. **eKYC data encryption:**
   - Aadhaar/PAN numbers arrive encrypted, decrypted server-side only
   - Fraud detection — specific document hashes blocklisted

**Business impact:** Passed VAPT audit, eliminated XSS, SQL injection, CSV injection, and unauthorized access vulnerabilities across 245+ API endpoints.

---

## FEATURE 6: Database Performance & Stored Procedures

> Authored 100+ MySQL stored procedures that form the core business logic layer. Also optimized slow queries and reduced database costs.

**Key stored procedures I built:**

- `getPartnerData` — Massive SP constructing complete partner profile as JSON (personal details, verification docs, store details/address/hours/images, products, services, expertise, projects, office address, languages, qualifications) — used by 10+ APIs
- `sendNotification` — Fetches notification templates + user preferences + profile for the notification engine
- `getUsersDeviceTokens` — Fetches FCM tokens for push notifications
- `postUserExpenses` — User construction expense tracking with bill attachments (CREATE/UPDATE/DELETE with dynamic SQL for bulk attachment insertion)
- `createServiceRequest` — Core SR creation flow
- `getInvoiceDetails`, `calculateRefund` — Financial operations
- `getSRDetailsOpenSearch` — Extracts SR data for OpenSearch indexing (60+ fields)
- `getChangeHistoryIdDataForMigration` — Uses `JSON_OBJECTAGG` for git-like change history documents

**Query optimization work:**

- **Slow query analysis** — Identified runtime distance calculations as bottleneck in partner listing, unnecessary table joins in SR count queries, missing index optimizations
- **Read/Write splitting** — Configured Sequelize with separate read replica instance for query-heavy operations (separate DB host, separate connection pool)
- **N+1 query elimination** — Dashboard queries rewritten with proper JOINs + composite indexes
- **DocumentDB cost optimization** — Analyzed $922.60/month (4.19B I/Os). Profiled read/write counts (619K reads, 214K writes). Identified high-I/O collections and optimized query patterns.

**Location data management:**

- Built `user_locations_table` — denormalized geography joining 8 tables (pincode→counties→cities→talukas→districts→depots→regions→states→zones) for flat location lookups
- Database triggers deployed across all environments for data consistency (`site_details`, `user_address_details`, `user_ekyc_details`, etc.)

---

## FEATURE 7: Contact Center Platform (CCP) — Knowlarity Integration

> Built 39 Lambda functions for the call center module integrating with Knowlarity telephony.

**What it does:**

- **Agent Management** — listing, status changes, profiles, activity logs
- **Call Configuration** — create/edit/delete/trigger call configs with working hours
- **Call Operations** — click-to-call, auto-assignment of next call, call masking (privacy), IVR callbacks
- **Call Logging** — disposition tracking, manual/auto call logs, downloadable reports
- **Upcoming/Ongoing Calls** — bulk upload call data (CSV), edit, delete, status management
- **WebSocket** — Real-time incoming call notifications for live call alerts on the admin panel

**How click-to-call works:**

```text
Agent clicks "Call" on admin panel
    │
    ▼
Lambda → Knowlarity API (initiates call)
    │
    ▼
Knowlarity connects Agent → Customer with call masking (both see a Knowlarity number, not each other's real numbers)
    │
    ▼
Call ends → IVR callback hits our webhook Lambda → logs disposition + duration to MySQL
```

**Auto-assignment logic:** When an agent becomes free, the system finds the next unassigned call from the queue based on priority + geography + working hours configuration. If no agents are available, the call stays in queue.

**Cross-questioning prep:**

- _Why Knowlarity and not Twilio?_ — Knowlarity is India-focused with local DID numbers, better compliance with TRAI regulations, and lower per-minute costs for Indian numbers.
- _How did you handle WebSocket at scale?_ — AWS API Gateway WebSocket APIs with `$connect`/`$disconnect` routes. Connection IDs stored in DynamoDB. When an incoming call event hits our webhook, we broadcast to all connected admin agents via `postToConnection`.
- _What if Knowlarity API is down?_ — Calls queue up in our system. We log failed attempts and retry. Agents see "Telephony service unavailable" status on the panel.

---

## FEATURE 8: eKYC Identity Verification

> Built 13 Lambda handlers for identity verification with multiple providers.

**Flow — Aadhaar verification (most common):**

```text
User enters Aadhaar number (encrypted on client)
    │
    ▼
sendAadhaarOTP Lambda
    │ → Decrypt Aadhaar server-side
    │ → Check fraud blocklist (known fake document hashes)
    │ → Call Spring Verify API → OTP sent to user's Aadhaar-linked mobile
    │
    ▼
User enters OTP → verifyAadhaarOTP Lambda
    │ → Validates OTP with Spring Verify
    │ → On success: saves verification status + document images to S3
    │ → Updates partner profile as "KYC Verified"
```

**Other verifications:** PAN card, Voter ID, Driving License — all via Spring Verify API. AuthBridge as secondary provider (fallback if Spring Verify is down).

**Security measures:**

- Aadhaar/PAN numbers arrive **encrypted from client**, decrypted only server-side in Lambda (never logged or stored in plain text)
- **Fraud detection** — Known fake document hashes blocklisted. If a document hash matches blocklist, verification is rejected + admin alerted
- **Document images** — Moved to S3 with presigned URLs, never stored in database

**Cross-questioning prep:**

- _Why encrypt on client?_ — UIDAI (Aadhaar authority) compliance requires Aadhaar numbers to never travel in plain text. We encrypt with RSA public key on client, decrypt with private key in Lambda environment variable (KMS-encrypted).
- _Why two providers?_ — Spring Verify was our primary but had occasional downtime. AuthBridge as fallback ensured users weren't blocked during verification. We route to AuthBridge automatically if Spring Verify returns 5xx.
- _How do you handle rate limits?_ — Both providers have API rate limits. We queue verification requests if we hit limits and process them with exponential backoff.

---

## FEATURE 9: Other Key Features I Built

> **Interview tip:** Mention these briefly — "I also built X, Y, Z" — and only go deep if the interviewer asks follow-up questions.

**Style Quiz (15+ Lambda functions):**

- Home design recommendation engine — users like/skip images, each image tagged with metatags (roof types, materials, entrance styles, window styles)
- System analyzes liked images → identifies dominant style preferences → generates personalized style recommendations
- MongoDB for storing quiz state (in-progress, completed), results stored as documents with tag frequency analysis
- PDF generation using `pdf-lib` + `handlebars` templates — user gets a downloadable style report
- Admin panel for managing quiz images, tags, and categories

**Dealer Payout / Credit Note Generation:**

- Financial module for dealer commission payouts with GST-compliant invoicing
- **Production fix:** Original code used looped `UpdateMany` on MongoDB claims collection — each payout was a separate DB round-trip. On large datasets (hundreds of dealers), the API timed out. Replaced with `bulkWrite` using `ordered: false` for parallel execution — single round-trip, fixed timeout.
- CSV credit note generation with proper GST fields (company code, HSN/SAC codes, cost centers)

**MongoDB Change History:**

- Built git-like version tracking for service requests — every field change logged as a MongoDB document with before/after values
- Complex SQL extraction using `JSON_OBJECTAGG` to structure change history from MySQL into MongoDB documents
- Admin can view full change timeline for any service request

**SLA Monitoring Dashboard:**

- Real-time SLA tracking — complex MySQL queries calculating SLA flags:
  - `Within SLA` — response/resolution within defined time
  - `Breaching Today` — approaching deadline (warning state)
  - `Breached` — past deadline (escalation needed)
- Filtered by geography (admin can only see their geo-zone), SR status, SR type, assigned workgroup
- Used date-difference calculations against SLA configuration tables

**AWS Polly Integration:**

- Text-to-speech for CMS content (articles, tips, guides) — users can listen instead of reading
- Used AWS Polly neural voice engine with Indian English locale ("Kajal" voice for natural pronunciation)
- Lambda converts text → MP3 → uploads to S3 → returns CloudFront URL for playback

**Dynamic QR Engine (10 Lambda functions):**

- Admin CRUD for QR codes, bulk upload via CSV, export/download, dynamic redirection link generation
- Each QR code maps to a configurable redirect URL — admins can change destination without reprinting QR

**SAM Stack Migration:**

- Migrated partner profile module from root stack to its own deployable nested stack
- Managed API Gateway domain remapping (main + images + websocket endpoints)
- Cleaned up ~100+ old Lambda functions from preprod after migration

**Generic Admin Table System (NodeTable):**

- Built a reusable server-side table framework — parameterized configurations define column mappings, search configs, filter types, value translations
- Any new admin panel table view could be configured via JSON instead of writing custom API logic
- Supports server-side sorting, filtering, pagination, and search across different admin views

**Geography Management (7 Lambda functions):**

- Admin CRUD for India's geographic hierarchy (zone→state→region→depot→district→taluka→city→county→pincode)
- SQS-driven pincode relocation — when a pincode is reassigned to a different district, all associated users and service requests update asynchronously via SQS queue
- Geography validation API used by partner registration flow

---

### Q3. Walk me through the UTEC architecture in terms of what YOU built

<details>
<summary>Answer</summary>

**Interview tip:** Use this table as your mental map. When they ask "What did you do?", pick 3-4 rows and go deep.

**A:** "I'll summarize my ownership across the platform:

| Area | What I Built / Owned | Scale |
|------|---------------------|-------|
| **Notification Engine** | Full multi-channel system (Push/SMS/Email/WhatsApp) with priority-based SQS routing | 17 Lambda functions, standalone SAM app |
| **OpenSearch Migration** | Replaced Solr with AWS OpenSearch for all search/listing features | 4 indexes, geo-point queries, 60+ field mappings |
| **Nested Stacks** | Designed the nested CloudFormation architecture to overcome 500-resource limit | 5 nested stacks, 245+ functions total |
| **Presigned URL Service** | Centralized secure S3 upload system | 30+ endpoints, 3 access variants |
| **VAPT Security** | Input sanitization framework, authorizer hardening, all vulnerability fixes | Platform-wide across 245+ APIs |
| **Stored Procedures** | Authored 100+ MySQL SPs forming the business logic layer | Core of the application |
| **CCP / Telephony** | Full call center module with Knowlarity — click-to-call, WebSocket alerts, auto-assignment | 39 Lambda functions |
| **eKYC** | Identity verification (Aadhaar, PAN, Voter ID) with dual providers + encryption | 13 Lambda handlers |
| **Style Quiz** | Home design recommendation engine with PDF report generation | 15+ Lambda functions |
| **SLA Dashboard** | Real-time SLA monitoring with geo-filtered views | Complex SQL + admin panel |
| **QR Engine** | Dynamic QR code management with configurable redirect URLs | 10 Lambda functions |
| **Database Optimization** | Read/write splitting, slow query fixes, DocumentDB cost analysis, denormalized geo tables | 25% latency reduction |
| **Mentoring** | Code reviews, security checklist creation, onboarding guides | 'Best Team' recognition |

</details>

### Q4. Why Node.js and not Java/Python for UTEC?

<details>
<summary>Answer</summary>

"Three reasons:

1. **I/O-heavy workload** — UTEC has 245+ Lambda functions heavily integrating with third-party services (Knowlarity telephony, Firebase FCM, mTalkz SMS, Yellow.ai WhatsApp, Spring Verify eKYC, PayU payments). Node.js's non-blocking I/O handles concurrent API calls efficiently.
2. **Real-time requirements** — WebSocket support for live incoming call notifications in the CCP module. Node.js async processing was natural for this.
3. **Shared language** — Frontend (React) and backend both in JavaScript. Shared validation schemas (Joi), shared utility patterns.
4. **Trade-off:** For CPU-heavy operations (watermarking, PDF generation with Puppeteer/Chromium), we used dedicated high-memory Lambdas (1.6GB) with separate layers."

</details>

### Q5. How did you handle scaling?

<details>
<summary>Answer</summary>

"Multi-pronged approach:

1. **Serverless auto-scaling** — 245+ Lambda functions scale independently based on request volume
2. **Database:** MySQL Read Replicas (separate Sequelize instance for reads) + connection pooling (max: 10 per pool via Sequelize, RDS Proxy for connection management)
3. **Caching:** Redis (ElastiCache cluster mode) — cache-aside for partner profiles, admin permissions, language preferences, search history
4. **Search:** OpenSearch offloaded complex text + geo queries from MySQL
5. **Async processing:** SQS queues for notifications, file moves, pincode relocation, backend requests, TFA updates
6. **Priority-based processing:** High-priority SQS (batch=10) for OTPs vs low-priority (batch=100, 45s window) for general notifications — reduces Lambda invocations by 10x for bulk"

</details>

### Q6. What were the biggest bottlenecks and how did you fix them?

<details>
<summary>Answer</summary>

"Five real bottlenecks from my actual work:

**1. Search was slow (3-5 seconds) — Solr on EC2:**

- Root cause: Apache Solr was deployed on EC2, required manual cluster management. MySQL LIKE queries as fallback were even worse.
- Fix: Full migration to AWS OpenSearch with proper index mappings, custom edgeNGram analyzers for autocomplete, geo_point for distance-based search
- Result: 30% faster queries, sub-300ms response times, managed service (no server maintenance)

**2. Admin panel SR listing unbearable:**

- Root cause: MySQL query joining 60+ fields across multiple tables with complex geography hierarchy filtering
- Fix: Created dedicated OpenSearch index with pre-indexed SR data. All keyword fields for instant filtering.
- Result: Admin panel listings went from seconds to milliseconds

**3. Dealer payout API timing out in production:**

- Root cause: Used looped `UpdateMany` on MongoDB claims collection — API timeout on large datasets
- Fix: Replaced with MongoDB `bulkWrite` with `ordered: false` for parallel execution
- Result: Fixed production timeout, credit note generation reliable

**4. DocumentDB costs spiraling — $922.60/month:**

- Root cause: 4.19 billion I/Os, `notification_queues` growing 200K records every 3-4 months
- Fix: Profiled read/write counts (619K reads, 214K writes), identified unnecessary reads in `processOfflineSMSRequests` (never invoked), optimized high-I/O collection queries
- Result: Significant cost reduction through targeted optimization

**5. Lambda cold starts in VPC-attached functions:**

- Root cause: eKYC and auth functions needed VPC access (for RDS), adding 3-5 seconds cold start
- Fix: Implemented RDS Proxy for connection management outside VPC boundary. Added provisioned concurrency for critical auth Lambda.
- Result: Cold start reduced from 5-8s to under 1s for critical paths"

</details>

### Q7. Any production issues? How did you debug?

<details>
<summary>Answer</summary>

"The most critical was the **dealer payout timeout** in production.

**Symptom:** Credit note generation API for dealers was timing out on large datasets (hundreds of dealer payouts).

**Root cause:** The `updateDealerPayoutDetailsBulk` function was using a loop with `UpdateMany` — each iteration was a separate MongoDB round-trip.

**Fix:** Replaced with `bulkWrite` using `ordered: false`:

```js
// ❌ Before: looped UpdateMany (N round trips)
for (const payout of payouts) {
  await collection.updateMany({ dealerId: payout.id }, { $set: payout.data });
}

// ✅ After: single bulkWrite (1 round trip)
const operations = payouts.map(p => ({
  updateMany: { filter: { dealerId: p.id }, update: { $set: p.data } }
}));
await collection.bulkWrite(operations, { ordered: false });
```

**Another issue — OpenSearch index corruption during migration:**
During Solr→OpenSearch migration, a batch upload failed midway leaving partial data. I wrote deletion utilities to batch-delete corrupted documents by user ID lists, then re-ran the bulk migration with proper error handling and checkpointing.

**Third issue — Lambda cold starts affecting eKYC verification:**
Users were experiencing 5-8 second delays on Aadhaar verification. Root cause: Lambda cold start + VPC attachment (required for RDS access) added ~3-5 seconds. Fix: Moved eKYC Lambda to use RDS Proxy (which sits outside VPC boundary), reducing cold start overhead. Also added provisioned concurrency for critical auth functions."

</details>

### Q8. How did you handle caching with Redis?

<details>
<summary>Answer</summary>

"We used Redis (ElastiCache in cluster mode) via `ioredis`:

**What we cached (actual patterns from the codebase):**

- **Admin permissions** — Lambda authorizer caches module access by email key in Redis. On every API call, auth checks Redis first before hitting MySQL.
- **Partner profiles** — `updatePartnerRedis` / `getPartnerFromDb` pattern. Partner profile JSON cached after DB fetch.
- **Language preferences** — User language settings cached to avoid DB lookups on every request.
- **View/like counts** — Social engagement metrics cached and flushed periodically.
- **Search history** — Recent search terms cached per user.

**Operations:** `get/set/delete/hmset/hgetall` with Promise wrappers over ioredis.

**Cache invalidation:** On profile update → invalidate specific Redis key. On permission change → immediate invalidation (no TTL-based staleness allowed for security data).

**Cross-questioning prep:**

- _What if Redis goes down?_ — Graceful fallback. Cache layer wrapped in try-catch — if Redis is unavailable, we query MySQL directly. Performance degrades but service stays available. CloudWatch alarms on Redis cluster health alert us immediately.
- _Cache stampede problem?_ — On a cache miss for popular keys (partner profile viewed by many users), multiple concurrent requests could all hit MySQL. We used Redis `SETNX` for distributed locking — only one request rebuilds cache, others wait briefly.
- _Why ElastiCache cluster mode?_ — Data sharded across multiple nodes for higher throughput. Single-node Redis would've been a bottleneck with our concurrent Lambda invocations all reading/writing cache."

</details>

### Q9. How did you design the database?

<details>
<summary>Answer</summary>

"Multi-database architecture:

| Database | Purpose | Connection Strategy |
|----------|---------|-------------------|
| **MySQL Write (RDS)** | Primary transactional data | Sequelize ORM, pool max:10, operator aliases |
| **MySQL Read (Replica)** | Query-heavy operations | Separate Sequelize instance, separate host |
| **MySQL Raw** | Stored procedure calls | `mysql2` connection pool via `dbConnector.js` |
| **MongoDB (DocumentDB)** | Notification logs, change history, notification ID aliases | Mongoose with SSL/TLS |
| **Transit DB** | Data transit operations | Separate Sequelize instance |
| **UTCL DB** | UltraTech loyalty system | Separate connection |

**Core MySQL tables:** `user_details`, `partner_profession`, `site_details`, `service_requests`, `orders`, `user_fcm_token`, `user_notification`, `notification_type`, `budget_rates`, `home_stage_epic_details`, `user_locations_table`, `audit_logs`

**Key design decisions:**

1. **100+ stored procedures** for business logic — `getPartnerData`, `sendNotification`, `createServiceRequest`, `postUserExpenses`, etc.
2. **Denormalized `user_locations_table`** — joins 8 geography tables into flat lookup for fast geo-access filtering
3. **Database triggers** — deployed across all environments for data consistency (`site_details`, `user_address_details`, `user_ekyc_details`)
4. **Soft deletes** for audit compliance
5. **`EXPLAIN`-driven optimization** — eliminated full table scans, added composite indexes on `(project_id, status, created_at)`"

</details>

### Q10. How did you handle deployments across 5 environments?

<details>
<summary>Answer</summary>

"We had 5 environments — test, stage, preprod, prod, production — each with its own AWS account/configuration.

**Deployment flow:**

```text
Developer → Git push to feature branch → Code review → Merge to environment branch
    │
    ▼
SAM CLI: sam build → sam deploy --config-env {environment}
    │
    ▼
samconfig.toml (per-environment config):
- Different stack names per env
- Different parameter overrides (DB host, Redis endpoint, API keys)
- Different S3 deployment buckets
    │
    ▼
CloudFormation creates/updates only changed resources
```

**Environment-specific Lambda Layers:** Each environment had its own config layer (DB credentials, API keys, feature flags). CloudFormation Conditions controlled which layers/resources got created: `IsVPCNeeded`, `CreateProdResources`, `CreatePreprodResources`.

**Key challenge:** With nested stacks, a deployment touching 5 nested stacks could take 15-20 minutes. We optimized by deploying only the changed nested stack when possible."

</details>

### Q11. How did you mentor junior developers and enforce code quality?

<details>
<summary>Answer</summary>

"On a 110-person team, code quality was critical:

1. **Mandatory code reviews** — Every PR required at least one senior review. I reviewed 5-10 PRs/day focused on: security (input validation, SQL injection), performance (N+1 queries, unnecessary DB calls), error handling patterns.
2. **Established coding standards** — Created Joi validation patterns, response formatting utilities, error handling middleware that the entire team followed.
3. **Knowledge sharing** — Documented architecture decisions, created onboarding guides for new developers joining specific modules.
4. **Pair programming** — For complex features (OpenSearch migration, notification engine), I paired with junior developers so they could learn the architecture firsthand.
5. **Code review checklist** — After the VAPT audit, created a security checklist: input sanitization, presigned URL validation, JWT token handling, etc.

**Impact:** Won 'Best Team' recognition on the 110-member UTEC project. Junior developers I mentored became self-sufficient within 2-3 months."

</details>

### Q12. What was your SDLC / development workflow at UTEC?

<details>
<summary>Answer</summary>

"Agile with 2-week sprints:

1. **Sprint planning** — Jira board, story points, capacity planning across 5 environments
2. **Development** — SAM CLI local testing (`sam local invoke`, `sam local start-api`), unit tests, integration tests against test environment
3. **Code review** — Mandatory PR reviews, security checklist for sensitive endpoints
4. **Testing** — Deploy to test → QA validates → promote to stage → UAT → preprod → prod
5. **Production deployment** — CloudFormation with nested stacks, only changed resources updated. Rollback capability via CloudFormation stack rollback.
6. **Monitoring** — CloudWatch for Lambda errors, API Gateway latency, RDS performance. Alerts on error thresholds.

**Key practice:** We used `samconfig.toml` with environment-specific configurations, so the same codebase deployed consistently across all 5 environments with different parameters."

</details>

### Q13. What would you improve if you rebuilt UTEC today?

<details>
<summary>Answer</summary>

"Five things based on what I learned:

1. **TypeScript everywhere** — We used plain JS; TypeScript would've caught type mismatches at compile time (e.g., the `getPartnerData` SP had issues with latitude/longitude as strings instead of numbers)
2. **Event-driven architecture** — Use EventBridge for inter-service communication. Currently we have direct API calls between services.
3. **Better observability** — Distributed tracing with X-Ray from the start. We only had CloudWatch logs.
4. **GraphQL for frontend** — Our REST API had over-fetching on the dashboard.
5. **OpenSearch from day 1** — We wasted months maintaining Solr on EC2 before migrating. Should've started with managed OpenSearch."

</details>

<!-- nav:start -->

---

[← Previous](./01-l2-interview-breakdown-to-self-introduction.md) · [Folder index](./README.md) · [Next →](./03-resume-project-defense-critical-part-2.md)

<!-- nav:end -->
