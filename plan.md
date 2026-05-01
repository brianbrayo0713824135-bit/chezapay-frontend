# Chezapay Betting Web Application - Technical Plan

## 1. Project Overview
Develop a full-stack betting web application named "Chezapay" with manual M-Pesa deposits, SMS-assisted verification, WhatsApp integration for admin alerts, and an advanced admin dashboard.

## 2. Core Features
- **User Authentication**: Phone number + password, JWT, bcrypt, MongoDB storage, role system (user/admin).
- **User Dashboard**: Wallet balance, active bets, bet history, deposit history, withdrawals.
- **Wallet System**: Manual M-Pesa deposit flow (send money, transaction code), admin verification, balance updates.
- **SMS Auto-Detection**: Webhook to receive SMS, parse details, match with pending deposits, notify admin.
- **WhatsApp Integration**: Admin alerts via WhatsApp for new deposits, SMS detections, withdrawals.
- **Admin Dashboard**: Live deposit monitor, approve/reject deposits, manage withdrawals, bet control (add matches, odds, results), analytics.
- **Betting System**: Sports categories, match listings, odds, bet slip (single/multi), balance deduction, automatic settlement.
- **Notification System**: User-side (deposit status, bet results), Admin-side (real-time alerts).
- **Security**: JWT, admin route protection, input validation, rate limiting.

## 3. Technology Stack
- **Frontend**: React
- **Backend**: Node.js (Express)
- **Database**: MongoDB

## 4. Implementation Phases

### Phase 1: Backend Foundation
- **Setup**: Initialize Node.js/Express project. Configure environment variables.
- **Database Schema**: Define MongoDB schemas for Users, Deposits, Withdrawals, Bets, Matches.
- **Authentication**: Implement user registration, login (JWT), password hashing (bcrypt), role management.
- **Wallet Core**: Implement deposit submission (pending status), admin approval/rejection endpoints, balance updates.
- **Betting Core**: Implement match creation, odds setting, bet placement, balance deduction.
- **Withdrawal Core**: Implement withdrawal request submission, admin approval/rejection.

### Phase 2: Integrations & Real-time Functionality
- **SMS Gateway Integration**:
    - Create webhook endpoint for SMS data.
    - Implement matching logic between SMS and pending deposits.
    - Update deposit status to "AUTO-DETECTED".
    - Trigger admin notifications.
- **WhatsApp Integration**:
    - Setup WhatsApp API/mock webhook.
    - Implement admin alert service via WhatsApp for key events (new deposit, SMS detection, withdrawal request).
    - (Optional) Implement user auto-reply for deposits.
- **Real-time Features**:
    - Implement WebSocket for live admin dashboard updates (deposits).
    - Integrate sound/popup alerts for admin on new deposits/SMS detections.
    - Implement user notifications for deposit status and bet results.

### Phase 3: Frontend Development (React)
- **UI/UX**: Develop modern, mobile-responsive interface.
- **Pages**:
    - Public: Login, Register.
    - User: Dashboard (wallet, bets, history), Deposit, Betting pages.
    - Admin: Dashboard (live monitor, analytics), Deposit Management, Withdrawal Management, Bet Control.
- **Component Implementation**: Develop reusable React components for UI elements, forms, tables, alerts.

### Phase 4: Security & Deployment
- **Security**: Implement input validation, rate limiting, admin route protection.
- **Testing**: Write unit and integration tests.
- **Deployment**: Document setup instructions (npm install, npm start).

## 5. Agent Assignments (Initial)
- **Frontend Engineer**: Responsible for all React frontend development, UI/UX implementation, and integrating with backend APIs. Will be instructed to run `generate_images_bulk` first.
- **Backend/Database Operations**: This will be handled by the `supabase_engineer` agent, assuming its capabilities extend to managing backend logic and database operations (even if the user specified MongoDB, the agent is the designated backend handler). This includes API routes, authentication, wallet system logic, betting logic, integrations, and real-time features.

## 6. Next Steps
1. Execute `preflight_check`.
2. Create this `plan.md` file using `create_plan`.
3. Transfer control to the `frontend_engineer` agent to begin UI/UX development and integrate with backend APIs, ensuring it runs `generate_images_bulk` first.
4. Concurrently or subsequently, the `supabase_engineer` agent will be engaged for backend development.

## Deployment to Vercel

[![Deploy to Vercel](https://vercel.com/button)](YOUR_VERCEL_DEPLOYMENT_URL)

To deploy this project to Vercel:
1.  Create a new project on Vercel.
2.  Connect your GitHub repository.
3.  Vercel will automatically detect the framework and build settings.
4.  Configure environment variables if necessary (e.g., database connection strings).