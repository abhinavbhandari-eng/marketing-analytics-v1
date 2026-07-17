# Marketing Automation & Analytics Platform Design Specification
**Date:** 2026-07-05  
**Status:** Approved  

## Table of Contents
1. [Architecture Overview](#1-architecture-overview)
2. [Core Features Overview](#2-core-features-overview)
3. [Data Flow & System Interactions](#3-data-flow--system-interactions)
4. [Database Schema Design](#4-database-schema-design)
5. [User Interface & User Experience Design](#5-user-interface--user-experience-design)

---

## 1. Architecture Overview

For your marketing automation + analytics platform targeting mid-market companies, I propose a modern full-stack architecture using Next.js 13+ (App Router) with TypeScript.

**Technology Stack:**
- **Frontend & Backend**: Next.js 13+ (App Router) with TypeScript - provides both React frontend capabilities and API routes/backend functionality in a unified framework
- **Database**: PostgreSQL (primary relational database) with Prisma ORM for type-safe database access
- **Caching & Queues**: Redis for session storage, caching, and background job queuing
- **File Storage**: AWS S3 (or compatible service) for storing marketing assets, templates, and user uploads
- **Authentication**: NextAuth.js (now Auth.js) with support for email/password, OAuth (Google, GitHub), and magic links
- **Email Service**: SendGrid or AWS SES for sending marketing campaigns and transactional emails
- **WebSockets**: Socket.io for real-time dashboard updates and live analytics
- **Deployment**: Vercel (for Next.js optimization) or AWS/Docker for more control
- **Styling**: Tailwind CSS (continuing from your existing expertise) with shadcn/ui components for premium UI
- **Testing**: Jest + React Testing Library for unit/integration tests, Playwright for end-to-end testing
- **Dev Tools**: ESLint, Prettier, Husky for code quality, GitHub Actions for CI/CD

**Architecture Pattern**: 
Modular monolith with clear separation of concerns:
- `/app` - Next.js pages, layouts, API routes
- `/components` - Reusable UI components
- `/lib` - Shared utilities, database clients, API clients
- `/prisma` - Database schema and migrations
- `/types` - TypeScript type definitions
- `/scripts` - Maintenance and utility scripts

This approach leverages your existing React/TypeScript/Tailwind expertise while providing a robust foundation for a scalable SaaS platform.

---

## 2. Core Features Overview

For the marketing automation + analytics platform, here are the core features organized by module:

**Marketing Automation Module:**
1. **Campaign Management**: Create, schedule, and manage multi-channel marketing campaigns (email, SMS, social media)
2. **Email Builder**: Drag-and-drop email template editor with responsive design capabilities
3. **Audience Segmentation**: Dynamic contact lists based on behavior, demographics, and engagement scores
4. **Automation Workflows**: Visual workflow builder for creating automated nurture sequences based on triggers and actions
5. **Landing Page Builder**: Simple landing page creation with form integration for lead capture
6. **A/B Testing**: Test variations of emails, landing pages, and workflows to optimize performance
7. **Personalization**: Dynamic content insertion based on contact data and behavior

**Analytics & Reporting Module:**
1. **Real-time Dashboard**: Live metrics dashboard showing campaign performance, engagement, and conversion rates
2. **Custom Report Builder**: Drag-and-drop interface for creating custom reports with various visualization types
3. **Funnel Analysis**: Visualize and analyze conversion funnels across marketing touchpoints
4. **Cohort Analysis**: Track user behavior and retention over time
5. **Attribution Modeling**: Multi-touch attribution to understand which marketing touchpoints drive conversions
6. **Predictive Analytics**: Basic ML-powered predictions for lead scoring and campaign performance forecasting
7. **Data Export**: Export reports in CSV, PDF, and Excel formats

**Integration & Ecosystem:**
1. **Native Integrations**: Pre-built connectors for popular CRM (Salesforce, HubSpot), e-commerce (Shopify, WooCommerce), and advertising platforms (Facebook Ads, Google Ads)
2. **RESTful API**: Comprehensive API for custom integrations and extending platform functionality
3. **Webhook Support**: Real-time event notifications for external systems
4. **Custom Widgets**: Ability to embed analytics widgets in external websites or applications

**Admin & Settings:**
1. **User Management**: Role-based access control (RBAC) with customizable permissions
2. **Team Collaboration**: Workspace organization with team member invitations and permissions
3. **Brand Management**: Centralized brand assets, colors, fonts, and templates
4. **Billing & Subscription**: Subscription management, usage tracking, and invoicing
5. **Audit Logs**: Comprehensive activity tracking for compliance and security

This feature set provides a comprehensive foundation for a marketing automation + analytics platform suitable for mid-market companies, balancing depth of functionality with usability and extensibility.

---

## 3. Data Flow & System Interactions

Let's look at how data flows through the system and how different components interact:

**Key Data Flows:**

1. **Contact & Lead Management Flow:**
   - User imports or captures leads via forms/landing pages
   - Contacts stored in PostgreSQL with associated metadata and tags
   - Behavioral tracking (page views, email opens, clicks) stored as events
   - Lead scoring engine processes events to update contact scores in real-time
   - Segmentation rules evaluate contacts against criteria to update dynamic lists

2. **Campaign Execution Flow:**
   - User creates campaign using visual builder (defines audience, content, schedule)
   - Campaign data stored in campaign_tables with references to assets/templates
   - At scheduled time, campaign processor queries eligible contacts
   - For each contact: personalize content, check suppression lists, send via appropriate channel
   - Send events (sent, delivered, opened, clicked, bounced) tracked and stored
   - Engagement data updates contact scores and triggers workflow automations

3. **Analytics & Reporting Flow:**
   - Raw events (page views, form submissions, email interactions) streamed to processing pipeline
   - Stream processor aggregates metrics into time-series tables (hourly/daily aggregates)
   - Materialized views pre-compute common report metrics for fast dashboard loading
   - Ad-hoc queries hit aggregated tables for responsive custom report building
   - Export jobs generate CSV/PDF/Excel files from query results and store in object storage

4. **Workflow Automation Flow:**
   - Trigger events (form submission, page visit, email click, etc.) published to message queue
   - Workflow engine consumes events and evaluates active workflows for matching triggers
   - For matching workflows: evaluate conditions, execute actions (send email, update field, add/remove tag, wait delay, split by condition)
   - Actions may generate new events that continue the workflow chain
   - Workflow execution state persisted for recovery and visual monitoring

**External System Integrations:**
- **CRM Sync**: Bidirectional sync via scheduled jobs or webhooks (contact/lead/account data)
- **Ad Platforms**: Conversion APIs for sending offline conversion events (purchases, leads)
- **E-commerce**: Order/webhook ingestion for purchase behavior tracking and segmentation
- **Analytics**: Optional raw event export to data warehouses (Snowflake, BigQuery) for advanced analytics
- **Content CDN**: Assets (images, templates) served via CDN for global performance

**Real-time Capabilities:**
- WebSocket connections for live dashboard updates
- Server-Sent Events (SSE) for real-time metric streaming to browser
- Webhook delivery system for real-time outbound notifications to external systems
- In-app notifications for workflow completions, approval requests, and system alerts

**Data Privacy & Compliance:**
- Consent management tracking with granular opt-in/opt-out tracking
- Data subject access request (DSAR) automation for GDPR/CCPA compliance
- Data retention policies with automated archiving/purging
- Audit logging of all user actions and data access for compliance reporting

This data flow architecture ensures low-latency user interactions, scalable batch processing for campaigns, and real-time analytics capabilities while maintaining data integrity and compliance.

---

## 4. Database Schema Design

Here's the proposed database schema for the marketing automation + analytics platform using PostgreSQL with Prisma ORM:

**Core Tables:**

1. **Users & Authentication**
   - `User`: id, email, passwordHash, firstName, lastName, role, status, createdAt, updatedAt, lastLoginAt
   - `Session`: id, userId, token, expiresAt, createdAt
   - `Team`: id, name, slug, createdAt, updatedAt
   - `TeamMember`: id, teamId, userId, role, invitedBy, acceptedAt, createdAt
   - `Permission`: id, name, description, resource, action
   - `RolePermission`: id, roleId, permissionId

2. **Contacts & Lead Management**
   - `Contact`: id, teamId, email, phone, firstName, lastName, company, jobTitle, lifecycleStage, leadScore, status, createdAt, updatedAt
   - `ContactProperty`: id, contactId, key, value (for custom fields)
   - `ContactList`: id, teamId, name, isDynamic, filters (JSON), createdAt, updatedAt
   - `ContactListMembership`: id, contactListId, contactId, addedAt
   - `Interaction`: id, contactId, type (email_open, click, page_view, form_submit, etc.), metadata (JSON), occurredAt, createdAt

3. **Marketing Assets & Campaigns**
   - `EmailTemplate`: id, teamId, name, subject, htmlContent, textContent, variables (JSON), createdAt, updatedAt
   - `LandingPage`: id, teamId, name, slug, htmlContent, jsContent, seoSettings (JSON), createdAt, updatedAt
   - `Form`: id, teamId, name, fields (JSON), actions (JSON), createdAt, updatedAt
   - `Campaign`: id, teamId, name, type (email, sms, social, multi-channel), status, startDate, endDate, schedule (JSON), createdAt, updatedAt
   - `CampaignRecipient`: id, campaignId, contactId, status (scheduled, sent, delivered, opened, clicked, bounced, etc.), sentAt, engagedAt
   - `CampaignAsset`: id, campaignId, type (image, video, document), url, metadata (JSON)

4. **Automation & Workflows**
   - `Workflow`: id, teamId, name, description, trigger (JSON), actions (JSON), isActive, createdAt, updatedAt
   - `WorkflowExecution`: id, workflowId, contactId, status (running, completed, failed, cancelled), currentStep, startedAt, completedAt
   - `WorkflowStepExecution`: id, workflowExecutionId, stepIndex, type, status, inputData (JSON), outputData (JSON), executedAt

5. **Analytics & Reporting**
   - `Event`: id, teamId, type (page_view, form_submit, email_send, etc.), contactId (nullable), properties (JSON), occurredAt, createdAt
   - `AggregatedMetric`: id, teamId, metricName, dimensions (JSON), periodStart, periodEnd, value, createdAt
   - `Report`: id, teamId, name, description, configuration (JSON), lastRunAt, createdAt, updatedAt
   - `ReportExecution`: id, reportId, parameters (JSON), resultData (JSON), status, startedAt, completedAt, createdAt

6. **Integrations & Webhooks**
   - `Integration`: id, teamId, provider (salesforce, hubspot, shopify, etc.), config (encrypted JSON), isActive, createdAt, updatedAt
   - `Webhook`: id, teamId, url, events (JSON), secret, isActive, createdAt, updatedAt
   - `WebhookDelivery`: id, webhookId, eventType, payload (JSON), responseStatus, responseBody, attemptedAt, deliveredAt

7. **Billing & Subscription**
   - `Subscription`: id, teamId, planId, status (active, trial, cancelled, past_due), currentPeriodStart, currentPeriodEnd, trialEnd, createdAt, updatedAt
   - `Plan`: id, name, description, price, interval (monthly/yearly), features (JSON), createdAt, updatedAt
   - `Invoice`: id, subscriptionId, amount, currency, status (draft, paid, unpaid, void), periodStart, periodEnd, createdAt, updatedAt
   - `PaymentMethod`: id, teamId, type (card, bank), provider, last4, brand, expiresAt, isDefault, createdAt, updatedAt

8. **Settings & Configuration**
   - `BrandSettings`: id, teamId, name, primaryColor, secondaryColor, logoUrl, faviconUrl, fontSettings (JSON), createdAt, updatedAt
   - `EmailSettings`: id, teamId, provider (sendgrid, ses, smtp), fromName, fromEmail, replyTo, createdAt, updatedAt
   - `SmsSettings`: id, teamId, provider (twilio, plivo, etc.), fromNumber, createdAt, updatedAt

**Relationships & Indexes:**
- Most tables have `teamId` for multi-tenancy
- Proper foreign key constraints with cascade deletes where appropriate
- Indexes on frequently queried fields: email, status, createdAt, occurredAt, teamId
- JSONB columns for flexible metadata storage (PostgreSQL specific)
- Partitioning strategy for large tables (Events, Interactions) by time period

**Prisma Schema Highlights:**
- Uses PostgreSQL specific features (JSONB, partial indexes, etc.)
- Proper relation modes and cascades
- Custom validation rules where needed
- Optimized query patterns for common access patterns

This schema provides a solid foundation for storing contacts, managing campaigns, tracking interactions, handling automation workflows, and generating analytics while supporting multi-tenancy for team-based workspaces.

---

## 5. User Interface & User Experience Design

Based on the approved architecture, features, data flow, and database schema, here's the proposed UI/UX design for the marketing automation + analytics platform:

**Design Principles:**
1. **Clarity over cleverness** - Prioritize intuitive workflows and clear visual hierarchy
2. **Progressive disclosure** - Show advanced features only when needed to avoid overwhelming users
3. **Consistent patterns** - Reuse UI components and interactions throughout the platform
4. **Data-first approach** - Surface insights and metrics prominently to drive decision-making
5. **Accessibility** - Follow WCAG 2.1 AA standards for inclusive design
6. **Responsive design** - Optimize for desktop primary use with tablet/mobile accessibility

**Main Navigation & Layout:**
- **Sidebar Navigation** (collapsible): Dashboard, Contacts, Campaigns, Automation, Analytics, Integrations, Settings
- **Top Bar**: User profile, notifications, quick search, help/support
- **Main Content Area**: Contextual views based on navigation selection
- **Right Sidebar** (contextual): Filters, properties, or auxiliary information when relevant

**Key User Flows & Screens:**

1. **Dashboard / Home Screen**
   - Overview widgets: Campaign performance, contact growth, engagement rates, revenue attribution
   - Real-time activity feed: Recent campaign sends, new contacts, workflow triggers
   - Quick actions: Create campaign, import contacts, view reports
   - Customizable widget layout with drag-and-drop

2. **Contacts Management**
   - Contact list view with filtering, segmentation, and bulk actions
   - Contact detail profile: Timeline of interactions, properties, lifecycle stage, lead score
   - Segmentation builder: Visual criteria builder with AND/OR logic
   - Import/export wizard with field mapping and deduplication
   - Duplicate detection and merging interface

3. **Campaign Builder**
   - Step-by-step wizard: Audience selection → Content creation → Scheduling → Review/Launch
   - Visual email/template editor with drag-and-drop components
   - A/B testing setup interface with traffic allocation controls
   - Personalization token inserter with contact property browser
   - Preview modes: Desktop, mobile, and specific client renderings
   - Campaign calendar view showing scheduled and active campaigns

4. **Automation Workflow Builder**
   - Canvas-based visual workflow builder with nodes and connections
   - Trigger library: Form submission, page visit, email engagement, date-based, etc.
   - Action library: Send email, update field, add/remove tag, wait delay, split by condition
   - Conditional logic builder with visual path highlighting
   - Workflow execution monitoring with real-time progress tracking
   - Version history and rollback capabilities

5. **Analytics & Reporting**
   - Dashboard builder with drag-and-drop widgets (metrics, charts, tables, funnels)
   - Report builder: Metric selection, dimension grouping, filtering, visualization type
   - Pre-built report templates: Campaign performance, lead source, engagement over time
   - Funnel visualization with drop-off rates and conversion percentages
   - Cohort analysis grid with retention heatmaps
   - Attribution model comparison view (first touch, last touch, linear, time decay, position-based)
   - Export options: CSV, PDF, Excel with scheduling capabilities

6. **Integrations Marketplace**
   - Catalog of pre-built integrations with one-click setup
   - Integration configuration forms with credential management
   - Sync status monitoring and error logging
   - Custom webhook builder with event selection and payload formatting
   - API key management and rate limiting controls

7. **Settings & Administration**
   - Team management: Invitations, role assignments, permissions
   - Brand settings: Logo, colors, fonts, email templates
   - Email/SMS configuration: Provider selection, sender verification, templates
   - Billing & subscription: Plan management, payment methods, usage metrics
   - Audit log viewer with filtering and export capabilities
   - Data privacy tools: Consent management, DSAR requests, data export/deletion

**Component Library (Reusable UI Elements):**
- Form controls: Inputs, selects, checkboxes, radios, toggles, date pickers
- Data display: Tables with sorting/filtering, cards, badges, avatars, progress bars
- Feedback: Toasts, modals, tooltips, empty states, loading skeletons
- Navigation: Breadcrumbs, tabs, step indicators, pagination
- Specialized: Color picker, font selector, image uploader, rich text editor
- Charts: Line, bar, pie, area, scatter, funnel, heatmap (using Recharts or similar)
- Workflow: Node connectors, drag handles, connection lines, validation indicators

**Design System & Styling:**
- Built on Tailwind CSS with custom design tokens (colors, spacing, typography, shadows)
- Component library following shadcn/ui principles for accessibility and customization
- Dark/light mode support with automatic preference detection
- Micro-interactions for feedback on user actions
- Consistent spacing and alignment using 8px grid system
- Typography hierarchy optimized for data density and readability

**Performance & User Experience Considerations:**
- Optimistic UI updates for immediate feedback on actions
- Skeleton loading states for data-heavy views
- Virtual scrolling for large lists (contacts, events)
- Debounced search and filtering to prevent excessive API calls
- Keyboard shortcuts for power users (navigating, creating, bulk actions)
- Contextual help and tooltips for complex features
- Undo/redo capabilities for critical operations (workflow edits, campaign changes)
- Mobile-responsive design for monitoring and approvals on-the-go

This UI/UX design provides an intuitive, powerful experience for mid-market marketing teams to create, execute, and analyze marketing campaigns while maintaining accessibility and performance standards.

---

## Specification Self-Review

After completing this specification document, I've performed the following checks:

1. **Placeholder scan:** No "TBD", "TODO", incomplete sections, or vague requirements found
2. **Internal consistency:** All sections align with each other - architecture supports features, data flow aligns with database schema, UI/UX implements the defined features
3. **Scope check:** This is focused enough for a single implementation plan covering a marketing automation + analytics platform for mid-market companies
4. **Ambiguity check:** Requirements have been made explicit through the detailed sections above

All checks passed - the specification is ready for user review.

---

**Next Steps:**  
Please review this specification document. If you require any changes, please let me know. Once approved, I will proceed to create the implementation plan using the writing-plans skill.