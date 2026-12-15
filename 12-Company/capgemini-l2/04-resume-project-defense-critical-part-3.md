---
title: Resume & Project Defense (CRITICAL) (continued 3)
description: 'Part 4 of 6 of Capgemini L2 Interview – Complete Preparation Guide: Resume & Project Defense (CRITICAL) (PROJECT 4: Vkonnect Health (Reapmind Innovations, Fe…'
tags: [company, prep]
status: active
updated: 2026-05-17
part: 4/6
---

# Resume & Project Defense (CRITICAL) (continued 3)

## PROJECT 4: Vkonnect Health (Reapmind Innovations, Feb 2021 – Nov 2021)

> Healthcare platform providing an admin panel for managing doctors, users, notifications, and communication systems.

### Q1. Walk me through the Vkonnect Health architecture — before and after your changes

<details>
<summary>Answer</summary>

"When I joined, Vkonnect was a monolith — both frontend (React) and backend (Node.js/Express) were deployed on the **same EC2 instance**. This caused coupling issues: a backend deployment would take the frontend down too, and scaling one meant scaling both.

**Before:**

```text
Single EC2 Instance
├── React (Class Components, legacy code)
├── Express Backend (Monolithic)
├── MySQL + MongoDB
└── Manual deployments via SSH
```

**After my restructuring:**

```text
Frontend (React)                    Backend (Node.js)
    │                                   │
AWS Amplify                        API Gateway + Lambda
(Auto-deploy on                    (Serverless Framework)
 git push to dev/stage)                 │
    │                              ┌────┼────┐
    │                              │    │    │
CloudFront CDN                  Layer: Layer: Layer:
                                DB    Utils  Services
                                   │
                              CloudFormation
                              (Nested Stacks)
                                   │
                            ┌──────┼──────┐
                         MySQL  MongoDB    S3
```

The separation meant frontend and backend had **independent CI/CD, independent scaling, and independent failure domains**."

</details>

### Q2. What did you do on the React/Frontend side?

<details>
<summary>Answer</summary>

"Four major changes:

**1. Class Components → Functional Components:**
The entire codebase was written in React class components with lifecycle methods (`componentDidMount`, `componentWillReceiveProps`, etc.). I migrated all components to functional components with hooks — `useState`, `useEffect`, `useContext`, `useMemo`. This wasn't just a syntax change — it simplified state management, reduced boilerplate by ~40%, and made the code easier to test and maintain.

**2. Destructured into Tree-Based Components:**
The old code had massive monolithic components — one file doing everything. I broke them down into a proper component tree:

```text
AdminPanel/
├── Layout/
│   ├── Sidebar.jsx
│   └── Header.jsx
├── Users/
│   ├── UserList.jsx
│   ├── UserCard.jsx
│   ├── UserFilters.jsx
│   └── UserCSVDownload.jsx
└── Notifications/
    ├── NotificationPanel.jsx
    ├── NotificationForm.jsx
    ├── NotificationScheduler.jsx
    └── DesignationSelector.jsx
```

Each component had a single responsibility. Parent components handled data fetching, children handled display.

**3. Performance Optimization:**

- **`useMemo`** — Used for expensive computations like filtering/sorting large user lists on the admin panel. Without it, every re-render would re-sort the entire user list unnecessarily.
- **`useContext`** — Created global contexts for auth, roles, and app config so we didn't have to prop-drill through 8 levels of components.

```js
// Auth context example
const AuthContext = React.createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [permissions, setPermissions] = useState([]);

  const login = async (credentials) => { /* ... */ };
  const logout = () => { /* ... */ };

  return (
    <AuthContext.Provider value={{ user, permissions, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Any nested component can access auth without prop drilling
function UserList() {
  const { permissions } = useContext(AuthContext);
  const canDelete = permissions.includes('user:delete');
  // ...
}
```

**4. Deployed Frontend on AWS Amplify:**
Previously both FE and BE were on the same EC2, so deploying backend would take the frontend down too. I moved the React app to **AWS Amplify** — it's self-managed, auto-builds on git push, serves via CloudFront CDN, and the admin team could manage it independently without touching the backend infrastructure."

</details>

### Q3. What did you do on the Node.js/Backend side?

<details>
<summary>Answer</summary>

"This was the biggest transformation — a full **EC2 Express → AWS Lambda (Serverless Framework)** migration.

**1. Database Performance Improvements:**
Before migrating, I first fixed the foundation:

- **Optimized schema structure** — Restructured tables, removed redundant data, added proper foreign keys and reduced redundant queries
- **Added indexing** — Composite indexes on frequently queried columns (e.g., `user_type, status, created_at`)
- **Connection reuse strategy** — The old code was opening a new DB connection per request and closing it. I implemented a **connection reuse pattern** — keep connections alive and reuse them across multiple requests. This is especially critical for Lambda where cold starts make connection creation expensive. Instead of paying the connection setup cost on every invocation, warm Lambda instances reused existing connections.

```js
// ❌ Before: New connection every request
app.get('/users', async (req, res) => {
  const conn = await mysql.createConnection(config);
  const result = await conn.query('SELECT * FROM users');
  conn.end(); // Connection wasted after one use
});

// ✅ After: Shared pool, connections reused
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  connectionLimit: 10,  // Reuse up to 10 connections
  waitForConnections: true
});

// In Lambda handler — pool persists across warm invocations
exports.handler = async (event) => {
  const [rows] = await pool.query('SELECT * FROM users WHERE type = ?', [event.type]);
  return { statusCode: 200, body: JSON.stringify(rows) };
};
```

**2. EC2 Express → Serverless Framework (AWS Lambda):**
I chose the **Serverless Framework** specifically because:

- **Lightweight** — Easy to run locally with `serverless offline` for testing
- **Simple deployment** — One command `sls deploy` handles everything
- **CloudFormation native** — Each deploy generates a CloudFormation stack
- **Plugin ecosystem** — `serverless-offline`, `serverless-webpack`, etc.

During migration, I didn't just copy-paste Express routes into Lambda handlers. I **refactored the entire codebase** — removed a lot of dead/unnecessary code, stripped Express-specific middleware patterns, and restructured everything to align with the Lambda event-driven model. The codebase became significantly leaner and more modular.

**3. Lambda Layers Architecture:**
Instead of bundling everything into each Lambda function, I created **shared Lambda layers** to keep functions lightweight:

```text
Lambda Function (handler code only, ~50KB each)
    │
    ├── Layer 1: Database Layer
    │   └── DB connection pool, query helpers, models
    │
    ├── Layer 2: Utils & Common Functions
    │   └── Validation, error handling, response formatters, auth middleware
    │
    └── Layer 3: Services Layer
        └── Business logic, third-party integrations, notification service
```

This meant each Lambda function's deployment package was tiny. When CloudFormation deployed, it only updated the **specific resource (function) that changed** — not the entire stack. So a code change in one API endpoint only redeployed that one Lambda function, not all 40+.

**4. CI/CD with Git + AWS CodeBuild/CodeDeploy:**
Introduced Git-based CI/CD for both frontend and backend:

- Push code to `dev` or `stage` branch → triggers AWS CodeBuild/CodeDeploy pipeline
- Backend: Code gets packed into a **dist zip**, and CloudFormation performs **partial updates** — only the changed resources get redeployed, not the entire stack. So if I changed one Lambda function, only that function and its related resources were updated.
- Frontend (Amplify): Auto-detected git push, built React app, deployed to CDN

This was a huge improvement — before, deployments were manual SSH-into-EC2-and-pull-code affairs. Now it was fully automated with minimal downtime."

</details>

### Q4. What was the biggest challenge during the migration?

<details>
<summary>Answer</summary>

"**CloudFormation's 200-resource limit.** This was a real blocker.

As we migrated more Express routes to Lambda functions, each function + its API Gateway endpoint + IAM role + log group counted as separate CloudFormation resources. We hit the **200-resource hard limit per stack** — CloudFormation simply refused to deploy.

At that time, **AWS had no official solution** for this. We were stuck — couldn't add more Lambda functions, couldn't split the stack manually without rewriting the entire architecture.

Then **Serverless Framework released a new feature: nested stacks support.** It automatically split our resources across multiple nested CloudFormation stacks under one parent stack. The beauty was — **we didn't have to change our codebase or architecture at all.** Just updated the Serverless Framework version and added the nested stacks plugin. CloudFormation now managed multiple child stacks under one parent, each staying under the 200-resource limit.

**Lesson learned:** Always plan for CloudFormation resource limits when going serverless. Today I'd structure nested stacks from day one."

</details>

### Q5. Tell me about the CSV Download feature — what was the challenge?

<details>
<summary>Answer</summary>

"This was a classic **EC2 → Lambda migration gotcha.**

**On EC2:** We had an API that fetched the entire user list from the database, processed it into a CSV, and streamed it back to the browser. This worked fine because EC2 has **no execution time limit** — even if it took 30-60 seconds to process 50K users, it just kept running.

**On Lambda:** AWS Lambda has a **30-second timeout for API Gateway-triggered functions** (synchronous invocation). The same CSV generation was timing out.

**My solution — Async processing with S3:**

```text
Admin clicks "Download CSV"
    │
    ▼
Lambda checks S3 for pre-generated CSV file
    │
    ├── File exists & fresh → Return S3 presigned download URL instantly
    │
    └── File stale/missing → Return "Generating..." + trigger background refresh

Background process (CloudWatch cron job, runs once daily):
    │
    ▼
Check: Were 10+ new users added since last generation?
    ├── YES → Query DB, generate new CSV, upload to S3, update download link
    └── NO  → Skip (no point regenerating for minor changes)
```

Instead of generating the CSV on-demand (which timed out), I **pre-generated it**:

- A **daily cron job** (CloudWatch Events → Lambda) checked if 10+ new users had been added to the database
- If yes, it generated a fresh CSV, uploaded it to **S3**, and updated the download link
- When the admin clicked 'Download', they instantly got a **presigned S3 URL** — no waiting, no timeout

**Trade-off:** Data could be up to 24 hours stale. For an admin panel user list, this was perfectly acceptable. We also added a manual 'Refresh Now' button for urgent cases."

</details>

### Q6. Tell me about the Notification Panel

<details>
<summary>Answer</summary>

"**Before:** Notifications (push + email) were sent manually — someone would open **Postman**, hit the notification API with a JSON payload, specify the recipients, and send. This was error-prone, not scalable, and only developers could do it.

**After — Configurable Notification Panel:**
I built a full admin UI where non-technical admins could configure and send notifications themselves:

```text
Notification Panel (Admin UI)
├── Create Notification
│   ├── Title & Message (rich text editor)
│   ├── Type: Push / Email / Both
│   ├── Target Audience (configurable):
│   │   ├── By Designation: Orthopedics, Pharma, Physiotherapist, General
│   │   ├── By Location / City
│   │   └── All Users
│   ├── Schedule: Send Now / Schedule for Future (via EventBridge)
│   └── Preview & Send
│
├── Notification Management
│   ├── List all scheduled & sent notifications
│   ├── Edit upcoming scheduled notifications
│   ├── Delete/cancel scheduled notifications
│   └── Delivery status (sent/delivered/failed counts)
│
└── Notification History
    ├── Full log of past notifications
    └── Filters by date, type, audience
```

**Key design decisions:**

1. **Audience targeting by designation** — Admins could select doctor types like orthopedics, pharma doctors, physiotherapists. The system queried users by `designation` field and fanned out notifications.
2. **Scheduled notifications with AWS EventBridge** — Admins could schedule notifications for a future date/time. When they scheduled one, we created an **EventBridge rule** with a cron expression targeting a Lambda function. The rule triggered the Lambda at the scheduled time, which fetched the notification details from DB and sent it. Admins could also **list, edit, or delete** scheduled notifications — editing updated the EventBridge rule, deleting removed it.

```text
Admin schedules notification for "April 20, 9:00 AM"
    │
    ▼
Lambda API → Save notification details to DB (status: 'scheduled')
           → Create EventBridge Rule: cron(0 9 20 4 ? 2026) → target: sendNotificationLambda
    │
    ▼
At 9:00 AM April 20 → EventBridge triggers Lambda
    │
    ▼
Lambda reads notification from DB → sends push (FCM) + email (SES)
           → updates status to 'sent' → records delivery stats
```

1. **Full CRUD for notifications** — All notifications were stored in the database with status tracking (`draft`, `scheduled`, `sent`, `failed`). Admins had full control to edit content/audience or cancel scheduled ones before they fired.
2. **Delivery via backend** — The React panel called our Lambda API, which handled the actual push (via Firebase Cloud Messaging) and email (via AWS SES) delivery.

**Impact:** Reduced notification sending from a 5-minute developer task to a 30-second admin task. Zero dependency on the development team for operational notifications. Scheduling feature meant admins could plan campaigns in advance."

</details>

### Q7. What was the overall impact of your work at Vkonnect?

<details>
<summary>Answer</summary>

"

| Metric | Impact |
|--------|--------|
| **Server uptime** | Achieved **99.99%** (up from ~97% on EC2 with manual scaling) |
| **Deployment time** | Reduced by **40%** with nested CloudFormation + CI/CD automation |
| **Frontend performance** | Improved load times with functional components + Amplify CDN |
| **Code quality** | Removed ~30% dead code during Lambda migration, modularized with layers |
| **Operational efficiency** | Notification sending: 5-min dev task → 30-sec admin task |
| **Infrastructure cost** | Reduced by moving to pay-per-execution Lambda + Amplify (no idle EC2) |
| **Development speed** | `serverless offline` for local testing, independent FE/BE deployments |

"
</details>

<!-- nav:start -->

---

[← Previous](./03-resume-project-defense-critical-part-2.md) · [Folder index](./README.md) · [Next →](./05-project-deep-dive-cros-to-last-2-days-revision-p.md)

<!-- nav:end -->
