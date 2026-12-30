TRAVELGO DASHBOARD INTEGRATION

This dashboard is inspired by the general travel-booking layout and booking flow on redBus, but uses original TravelGo markup and a teal/navy/white palette intended to fit your existing scenic login style.

INSTALL
1. Open your existing project folder: C:\Users\bajir\TravelGo
2. Copy dashboard.html, dashboard.css, and dashboard.js from this ZIP's public folder into your existing project's public folder.
3. Open public/auth.js. Find the redirect after successful login and change it to:
   window.location.href = 'dashboard.html';
   If you want registration to open the dashboard too, change the successful-registration redirect to the same line.
4. Save the files. Start your server from the project folder:
   node server.js
5. Open http://localhost:3000/dashboard.html

FEATURES
- Bus, Train, and Plan a Trip tabs
- From/To inputs with Indian city suggestions
- Swap origin/destination
- Departure and optional return dates
- Trip type options for custom trips
- Traveller count
- Popular destination cards that fill the To field
- Responsive desktop/mobile layout
- Search creates a trip summary only

IMPORTANT
This is front-end UI only. It does not search live bus/train operators, show real fares, reserve seats, accept payments, or create actual bookings. Photos are loaded from Unsplash and Google Fonts are loaded online. Existing homepage/login files are not included or overwritten by this ZIP.
