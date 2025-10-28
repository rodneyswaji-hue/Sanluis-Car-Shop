# TODO.md — Car Marketplace React SPA

## 1. PROJECT SETUP
- [x] Initialize React project with Create React App
- [x] Initialize backend with json-server
- [x] Create db.json with cars and chats data
- [x] Run JSON Server on port 3005

## 2. FRONTEND STRUCTURE
- [x] Create components:
  - [x] Navbar.jsx
  - [x] CarList.jsx
  - [x] CarCard.jsx
  - [x] SellCarForm.jsx
  - [x] Chat.jsx
- [x] Organize components under /src/components
- [x] Configure routes using React Router:
  - [x] `/` → Home (CarList)
  - [x] `/sell` → SellCarForm
  - [x] `/chat/:id` → Chat page
- [x] Add navigation links in Navbar

## 3. API INTEGRATION
- [x] Connect to backend at http://localhost:3005
- [x] Fetch cars (GET /cars)
- [x] Add car (POST /cars)
- [x] Update state with new car data
- [x] Fetch chats per car (GET /chats?carId=:id)
- [x] Create new chat (POST /chats)
- [x] Update chat messages (PATCH /chats/:id)

## 4. FUNCTIONALITY
- [x] Display all cars with details
- [x] Add "Contact Seller" button
- [x] Open chat popup when button clicked
- [x] Controlled form for selling cars
- [x] Reset form after successful POST
- [x] Chat interface with send and receive simulation
- [x] Persist messages via JSON Server

## 5. STYLING & UI
- [x] Add navbar and page layout
- [x] Grid layout for car cards
- [x] Style Chat popup overlay
- [x] Add hover effects and shadows
- [x] Ensure mobile responsiveness
- [ ] Optional: Add TailwindCSS or Material UI

## 6. TESTING
- [x] Verify GET and POST requests work
- [x] Test chat send/update flow
- [x] Confirm routing between pages
- [x] Validate form inputs
- [x] Test responsive design

## 7. DEPLOYMENT
- [ ] Push backend repo to GitHub (car-marketplace-backend)
- [ ] Deploy backend on Render
- [ ] Update `.env.production` API URL
- [ ] Push frontend repo to GitHub (car-marketplace-frontend)
- [ ] Add `_redirects` file to `/public`:
