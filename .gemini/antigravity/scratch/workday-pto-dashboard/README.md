# Workday PTO & Absence Dashboard

A full-stack dashboard for managing PTO and absences using Workday APIs.

## Prerequisites

- Node.js (v18+)
- npm

## Setup & Run

Since the environment setup was done manually, please follow these steps to run the application:

1. **Install Server Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Install Client Dependencies**
   ```bash
   cd ../client
   npm install
   ```

3. **Start the Backend Server**
   Open a terminal and run:
   ```bash
   cd server
   npm start
   ```
   The server will run on `http://localhost:5000`.

4. **Start the Frontend Client**
   Open a **new** terminal and run:
   ```bash
   cd client
   npm run dev
   ```
   The client will run on `http://localhost:5173`.

## Configuration

- The backend is configured to use Mock Data by default if no Workday credentials are provided.
- To use real Workday APIs, create a `.env` file in the `server` directory with:
  ```
  WORKDAY_BASE_URL=https://impl.workday.com/ccx/service/...
  WORKDAY_CLIENT_ID=your_client_id
  WORKDAY_CLIENT_SECRET=your_client_secret
  WORKDAY_REFRESH_TOKEN=your_refresh_token
  ```
