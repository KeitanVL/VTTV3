# Overview

VittaVerde is a pioneering Brazilian platform for legal access to CBD medical products. It manages the entire patient journey from telemedicine consultations and ANVISA authorization to import intermediation of cannabis-based products, ensuring compliance with RDC 660/2022. The platform serves patients, consultants, doctors, and administrators through web and PWA interfaces. Its core purpose is to lead the Brazilian medical cannabis market by providing empathetic, health-focused, and scientifically-backed information on medicinal cannabis.

**Payment & Checkout**: Integrated exclusively with YAMPI for a complete e-commerce solution handling cart, checkout, payment processing, and shipping calculations.

# User Preferences

Preferred communication style: Simple, everyday language.
Key requirements:
- Always emphasize "intermediação da importação" (import intermediation) in all contexts
- All buttons must be functional with real navigation, not just visual
- Platform must work as both web application and mobile app (PWA)
- Tracking system with codes for ANVISA authorization monitoring
- Hierarchical user system with administration capabilities
- All university content MUST come from Content Management system (database), not hardcoded
- **CRITICAL RULE**: Patient intake form (/patologias) is shown ONLY ONCE. After patient completes it (has pathologies in database), login ALWAYS redirects to /bem-estar dashboard, NEVER back to the form

# System Architecture

## Frontend
- **Framework**: React with TypeScript (Vite)
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query)
- **UI Framework**: Shadcn/ui (built on Radix UI)
- **Styling**: Tailwind CSS (VittaVerde branding, glassmorphism, mobile-first, responsive, modern gradient backgrounds, card-based sections, simplified hero sections on mobile)
- **Form Handling**: React Hook Form with Zod validation
- **Language**: 100% Portuguese only

## Backend
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM
- **Database**: PostgreSQL (configured for Neon serverless)
- **API Design**: RESTful APIs

## Database Design
- **User Management**: Role-based (patient, consultant, doctor, admin) with email verification and intelligent login redirects. Includes external vendor/affiliate system with unique tracking codes.
- **Patient Flow**: Tracks consultation to delivery, ANVISA authorization, and order details. Implemented cascade deletes via PostgreSQL triggers for data integrity. Supports vendor attribution.
- **Product Catalog**: CBD products with categories (oil, gummies, cream, cosmetic, topical, clothing), stock management, QTD, THC, Supplier, Brand, with YAMPI synchronization (yampiSkuId, yampiProductId, yampiSyncedAt).
- **Consultation System**: Telemedicine integration, prescription management.
- **CRM System**: Lead management with kanban stages, inline editing, vendor ranking, real-time data, drag & drop, lead history timeline, prescription document viewer, backward movement lock, smart currency parser, dynamic kanban columns with stage management permissions. Admin can assign any external vendor to leads, vendors see "Assign to Me" button.
- **YAMPI E-commerce Integration**: Complete checkout solution with product sync, cart management, dynamic checkout creation, webhook processing, and transaction tracking.
- **Educational Content**: Articles, videos, courses, news, and a professional course module system.
- **Expenses**: Cost tracking with categories, revenue, and profit analysis.
- **Affiliate/External Vendor System**: Unique tracking links per vendor, automatic click/registration/purchase tracking, commission calculations, vendor attribution in CRM, comprehensive metrics and reporting.

## Key Business Logic & Features
- **ANVISA Integration**: Automated regulatory authorization assistance, compliance with RDC 660/2022 and CFM Resolution 2314/2022.
- **Authentication & Authorization**: Role-based access control, secure session management, HIPAA-like data privacy, 6-digit email verification system (OTP-style).
- **Flexible Payment Gateway System**: Supports multiple configurable gateways.
- **Professional Tools**: Dosage Calculator, Knowledge Base.
- **Patient Wellness Monitoring**: Comprehensive dashboard.
- **Order Management System**: Admin order management with real-time metrics, tracking for transport, ANVISA, and import.
- **YAMPI Checkout System**: Modern cart page (/carrinho) allows customers to add products, adjust quantities, and checkout securely. System automatically syncs products to YAMPI, creates dynamic checkout sessions, and redirects to YAMPI's payment platform for Pix, credit card, and boleto processing.
- **Document Approval System**: Admin approval for prescription and ANVISA documents, unified interface for simultaneous upload and tracking.
- **Email Configuration System**: Manual Microsoft 365 setup via `/admin/email-config` with database storage. Priority: Database config → Environment variables → Replit OAuth (disabled). All email functions use `outlook-email-vm.ts` for unified credential management across all environments.
- **SMS Verification System**: Multi-provider support (Twilio, Vonage, AWS SNS, Generic API). Mutual exclusivity with Email (only one active at a time). Provider selection with visual cards at `/admin/sms-config`.
- **WhatsApp Business Integration**: Modern configuration page with Meta API + N8N workflow integration. Clear flow documentation: Client → Meta API → Backend → N8N → Response.
- **N8N API**: Full bidirectional data access for N8N workflows.
- **International Phone Validation**: Utilizes `react-phone-number-input` for country-specific formatting and validation.
- **Username Management**: Auto-generated from full name, hidden from user-facing UI.
- **External Vendor/Affiliate System**: Automatic link generation (`vittaverde.com/?ref=CODE` or `vittaverde.com/CODE`), click tracking with IP/user-agent, registration and purchase attribution, commission rate configuration (default 10%), real-time metrics dashboard with clicks, conversions, revenue, and commissions. CRM integration with vendor assignment (Admin: dropdown selector, Vendor: self-assign button). **System activated with middleware in routes.ts** - tracks clicks → saves to session → associates clients on registration → calculates commissions on purchases.
- **Commission System**: Two types of sales roles:
  - **Comercial (Internal Consultant)**: Commission-based employee tracked via CRM lead attribution only. No tracking links.
  - **Vendedor Externo (External Vendor)**: Affiliate partner with personalized tracking link + code, automatic click/conversion tracking, and commission calculation on attributed sales.

# External Dependencies

- **Database**: Neon Serverless PostgreSQL
- **UI Components**: Radix UI
- **Validation**: Zod, react-phone-number-input
- **Development Tools**: Vite, Drizzle Kit, ESLint, Prettier
- **Object Storage**: For all file uploads
- **Payment Gateway**: YAMPI (exclusive integration) - handles all e-commerce operations including cart, checkout, payment (Pix/Credit/Boleto), shipping calculations via Envia.com
- **Email Service**: Microsoft 365 manual configuration via `/admin/email-config` (database-stored credentials, OAuth disabled due to connection issues)
- **SMS Services**: Twilio, Vonage (ex-Nexmo), AWS SNS, Generic REST API (configured via `/admin/sms-config`)
- **WhatsApp**: Meta Business API with N8N workflow automation (configured via `/admin/whatsapp-config`)
- **YAMPI Integration**: API Base: `https://api.dooki.com.br/v2/{alias}/`. Authentication via User-Token + Secret-Key headers. Configured at `/admin/yampi-config`.

# YAMPI Integration Architecture

## Overview
VittaVerde uses YAMPI as the exclusive e-commerce solution for handling all payment and checkout operations. This provides a robust, PCI-compliant payment infrastructure with automatic shipping calculations, multiple payment methods, and webhook-based transaction tracking.

## Configuration (`/admin/yampi-config`)
Admins configure YAMPI credentials:
- **Alias**: Store identifier (e.g., "vittaverde")
- **User Token**: API authentication token
- **Secret Key**: API secret key
- **Auto Sync**: Toggle automatic product synchronization
- **Status**: Active/Inactive toggle

Features:
- ✅ Test Connection button validates credentials
- 🔄 Sync Products button syncs all active products to YAMPI
- 📊 Last Sync timestamp tracking
- 🔐 Secure credential storage in database

## Product Synchronization
Products in VittaVerde automatically sync to YAMPI catalog:
- Maps local products to YAMPI SKUs
- Stores `yampiSkuId`, `yampiProductId`, `yampiSyncedAt`
- Syncs: name, description, price, stock, images, dimensions
- Can sync individually or all at once
- Tracks sync status and errors

## Cart & Checkout Flow (`/carrinho`)
Modern, professional shopping cart interface:
1. Browse available products with images and prices
2. Add to cart with quantity controls
3. Review cart with real-time total calculation
4. Click "Finalizar Compra" → Creates YAMPI checkout session
5. Redirects to YAMPI hosted checkout
6. Customer completes payment on YAMPI (Pix/Card/Boleto)
7. Webhooks notify platform of payment status

## Backend Services

### YampiService (`server/services/yampi.service.ts`)
Core integration logic:
- `getActiveConfig()`: Retrieves active YAMPI configuration
- `testConnection()`: Validates API credentials
- `syncProduct(productId)`: Syncs single product
- `syncAllProducts()`: Bulk product sync
- `createCheckout(items, customerData)`: Creates dynamic checkout session
- `processWebhook(webhookData)`: Handles payment notifications
- `getTransactions()`: Fetches transaction history

### API Routes (`server/routes.ts`)
- `GET/POST /api/admin/yampi-config`: Manage configuration
- `POST /api/admin/yampi-test`: Test credentials
- `POST /api/admin/yampi-sync-products`: Sync all products
- `POST /api/admin/yampi-sync-product/:id`: Sync single product
- `POST /api/yampi-checkout`: Create checkout (customer-facing)
- `POST /api/yampi-webhook`: Receive payment webhooks (public)
- `GET /api/yampi-transactions`: View transaction history

## Database Schema

### `yampi_config`
- `alias`: Store identifier
- `userToken`: API token
- `secretKey`: API secret
- `isActive`: Enable/disable integration
- `autoSyncProducts`: Toggle automatic sync
- `lastSync`: Last successful sync timestamp
- `webhookSecret`: Webhook verification secret

### `yampi_transactions`
- `yampiTransactionId`: YAMPI transaction ID (unique)
- `yampiOrderId`: YAMPI order ID
- `orderId`: Link to internal order
- `customerId`: Link to customer
- `status`: pending, waiting_payment, paid, cancelled, refunded
- `paymentMethod`: credit_card, pix, boleto
- `amount`: Transaction amount
- `items`: Products purchased (JSON)
- `customerData`: Customer info (JSON)
- `paymentData`: Payment details (JSON)
- `webhookData`: Raw webhook payload (JSON)
- `paidAt`: Payment timestamp

### Products (YAMPI fields)
- `yampiSkuId`: SKU ID in YAMPI
- `yampiProductId`: Product ID in YAMPI
- `yampiSyncedAt`: Last sync timestamp

## Webhook Flow
1. Customer completes payment on YAMPI
2. YAMPI sends POST to `/api/yampi-webhook`
3. Platform saves/updates transaction in `yampi_transactions`
4. Status mapped: waiting_payment → pending, paid → paid, etc.
5. Admin can view all transactions and statuses

## Security
- Credentials stored encrypted in database
- API requests use HTTPS only
- Webhook signature verification (optional)
- No sensitive data in client-side code
- PCI compliance handled by YAMPI

## Future Enhancements
- Automatic stock updates on payment
- Order status sync from YAMPI
- Shipping tracking integration
- Abandoned cart recovery
- Customer purchase history

---

**Migration Note**: Previous generic checkout configuration system (checkout-config.tsx, multiple gateways) was removed in favor of exclusive YAMPI integration for simplified, robust e-commerce operations.