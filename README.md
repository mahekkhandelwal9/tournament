# Xplode Tournament Module 🏆

This repository contains the prototype for the **Xplode Tournament Module**, a comprehensive web application designed to centralize tournament operations for organizers and streamline the registration experience for participants.

## 🚀 Overview

The prototype was developed to demonstrate the core flows and features needed to manage a sporting event, with a specific focus on mitigating common friction points in team registration and fee collection.

### Key Features
- **Multi-Step Tournament Creation Wizard:** A guided flow for organizers to set up a tournament (Sport Selection, Basic Info, and Advanced Configuration).
- **Organizer Dashboard:** A centralized control panel providing real-time tracking of team registrations, pending payments, and overall event status.
- **Delegated Registration & Escrow-Style Payments:** Facilitates a flow where team captains can register their team, aggregate player payments securely, and finalize the team's participation, reducing the burden on the main organizer.

## 📁 Technical Architecture
- **Framework:** React + Vite
- **State Management / Storage:** Currently backed by a local storage wrapper (`src/utils/storage.js`) for rapid prototyping.
- **Styling:** CSS / JS-based styling (Refer to the component files for exact implementation).

## 🛠️ Key Components
- `src/pages/OrganizerDashboard.jsx`: The main view for tournament organizers to monitor the state of their events.
- `src/components/CreateTournamentWizard/`: Contains the wizard steps:
  - `Step1Sport.jsx`: Sport selection.
  - `Step2BasicInfo.jsx`: Entering fundamental details of the event.
  - `Step3Config.jsx`: Advanced pricing, rules, and configuration.
- `src/utils/storage.js`: Handles data persistence during this prototype phase.

## 💻 Developer Instructions

To get started with local development and continue building upon this prototype:

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the development server:**
   ```bash
   npm run dev
   ```
3. **Build for production:**
   ```bash
   npm run build
   ```

## 📋 Next Steps for Developers
- Replace the local storage module (`storage.js`) with API integrations to a real backend.
- Connect the escrow payment prototype to an actual payment gateway (e.g., Stripe, Razorpay).
- Build out the Participant/Captain facing views for registration using the established API patterns.
