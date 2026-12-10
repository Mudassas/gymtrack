# GymTrack

A simple full-stack web application for a gym or fitness centre. It tracks members, their payments and when their membership expires, so the owner can see at a glance who is active, whose membership is about to end, and who has expired.

Course project for Full Stack Development, Metropolia University of Applied Sciences.

## Features

- **Dashboard:** total members, active, expiring soon (7 days or less), expired, and money paid this month, plus a list of memberships expiring in the next 7 days
- **Add member:** name, phone, plan (1, 3 or 12 months), start date and amount paid; the expiry date is calculated automatically
- **Members list:** search by name and filter by status (Active, Expiring soon, Expired)
- **Member details:** contact and plan information, days left, payment history
- **Renew membership:** adds a payment and extends the expiry date (from the old expiry date if still active, from today if expired)
- **Delete member** with confirmation
- **Data stored in MongoDB**, shared by everyone who runs the app
- Loading, saving and error messages; responsive layout for small screens

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React, Vite, React Router, Context API (`useContext`) |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Styling | Plain CSS with CSS variables |
| Tools | IntelliJ IDEA, Git and GitHub |

## Project structure

```
gymtrack/
├── server/                 Backend (Express + MongoDB)
│   ├── index.js            Starts the server and connects to MongoDB
│   ├── models/Member.js    Member schema
│   ├── routes/members.js   REST API routes
│   ├── utils/dates.js      Expiry date logic
│   ├── seed.js             Adds 3 sample members
│   └── .env.example        Template for the database connection
├── src/                    Frontend (React)
│   ├── components/         StatCard, StatusBadge
│   ├── context/            MembersContext and MembersProvider (shared state)
│   ├── layouts/            MainLayout (sidebar + top bar)
│   ├── pages/              Dashboard, Members, AddMember, MemberDetails
│   ├── services/           memberService.js (calls the API with fetch)
│   ├── utils/dates.js      Status and days-left logic
│   ├── App.jsx             Routes
│   └── index.css           Design
└── public/                 Static files (banner image)
```

## REST API

Base address: `http://localhost:5000/api/members`

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/members` | List all members |
| POST | `/api/members` | Add a member (returns 201) |
| PUT | `/api/members/:id/renew` | Renew a membership |
| DELETE | `/api/members/:id` | Delete a member (returns 204) |

Invalid data returns **400** and an unknown member returns **404**, each with an `error` message.

## How to run

You need **Node.js** (version 20 or newer) and a **MongoDB** connection string (for example a free MongoDB Atlas cluster).

**1. Clone the project**
```
git clone https://github.com/Mudassas/gymtrack.git
cd gymtrack
```

**2. Set up the backend**
```
cd server
npm install
```
Copy `.env.example` to a new file called `.env` and put your MongoDB connection string in it:
```
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/
PORT=5000
```
Optionally add sample data, then start the server:
```
npm run seed
npm run dev
```
The terminal shows `Connected to MongoDB` and `Server running on http://localhost:5000`.

**3. Start the frontend** (in a second terminal, from the `gymtrack` folder)
```
npm install
npm run dev
```
Open **http://localhost:5173** in the browser.

> The `.env` file with the real database password is not on GitHub, for security. The team can provide the connection string on request.

## Team and contributions

| Member | GitHub | Contributions |
| --- | --- | --- |
| Mudassar Seemab | [Mudassas](https://github.com/Mudassas) | Project setup and repository; subscription date logic; Context API; routing and layout; Dashboard; MongoDB Atlas database; Express backend with REST API, schema and seed script |
| Muhammad Subhan | [MuhammadSubhan34](https://github.com/MuhammadSubhan34) | Add Member form with validation; Members list with search and status filter; connecting the frontend to the backend with `fetch` and `async/await`; loading, saving and error states |
| Sheraz Malik | [Sherazmalik443](https://github.com/Sherazmalik443) | Member Details page with renew, payment history and delete; new design: sidebar layout, coloured stat cards, tables, badges, forms and responsive CSS |

The full history of who did what is in the [commit history](https://github.com/Mudassas/gymtrack/commits/main).

## Credits

Dashboard banner photo by Ambitious Studio* | Rick Barrett on [Unsplash](https://unsplash.com/photos/a-large-gym-with-a-lot-of-machines-w7jYaN7GqyA), free to use under the Unsplash License.
