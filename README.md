# SharkTime v5 Calendar with Geolocation

What this is
- Minimal Next.js app.
- Calendar page asks for your location and calls /api/calendar with lat and lon.
- If blocked, API uses DEFAULT_LAT and DEFAULT_LON so it never renders empty.

Run local
- npm install
- npm run dev
- http://localhost:3000/calendar

Deploy on Vercel
- Add env vars in Project Settings:
  - DEFAULT_LAT=29.285
  - DEFAULT_LON=-81.055
- Deploy.
- Open /calendar and allow location.

Where to plug your logic
- app/api/calendar/route.js
  Replace the sample windows with your tide and forecast logic. Use the lat and lon already parsed.
