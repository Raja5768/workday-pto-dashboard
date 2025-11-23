@echo off
echo Starting Workday PTO Dashboard...

start "Workday Server" cmd /k "cd server && npm start"
start "Workday Client" cmd /k "cd client && npm run dev"

echo App started! Client running at http://localhost:5173
