# SideQuest/s frontend (React + Vite)

The React app for SideQuest/s. It gets all its data from the Spring Boot backend's `/api` endpoints.

This repo holds the frontend only. The backend is in its own repo, `sidequest-backend`, and the repo `sidequest` has both together for the client to test the whole app.

## Run it

You need two terminals, one per repo.

```powershell
# Terminal 1, in the sidequest-backend folder: the backend on http://localhost:8080
git checkout objective-5/4-controller   # the branch with the endpoints your pages call
.\mvnw.cmd spring-boot:run
```

```powershell
# Terminal 2, in this folder: the frontend on http://localhost:5173
npm install   # only the first time, or after package.json changes
npm run dev
```

Open <http://localhost:5173>.

Each person runs their own backend branch (`objective-5/...`, `objective-1-2/...` or `objective-3-4/...`), so a page only gets data from endpoints that branch has. For example, `objective-5/4-controller` has profiles, messages, reviews, reports and the admin pages, but not `GET /api/quests` (Objective 2), so the Quest Board stays empty there. The `sidequest` repo has every endpoint.

The backend's default profile uses an in-memory database with sample data that resets on every start. To use the shared Supabase database instead, see the backend's README.

## How React reaches the backend

`vite.config.js` has a proxy, so a request to `/api/...` from React is passed on to `http://localhost:8080/api/...`. That's why the code can call `fetch('/api/health')` without the full address. If your backend runs on another port, change it there.

## What the backend sends

The backend repo's `postman/` folder has a Postman collection with a sample request for every Objective 5 endpoint. Open a response there to see the exact JSON a page gets. Some fields the Messages page uses:

| Endpoint | Fields |
|---|---|
| `GET /api/messages/conversations?userId=` | `questId`, `questTitle`, `questLocation`, `questDeadline`, `questReward`, `questStatus`, `acceptanceId`, `acceptanceStatus`, `closed`, `otherUserId`, `otherUserName`, `lastMessage`, `lastSenderId`, `lastSentAt`, `unreadCount` |
| `GET /api/messages?questId=&userId=` | one chat, oldest message first |
| `POST /api/messages` | `{questId, senderId, body}`; a closed chat answers 409 with `{"error": "This chat is closed because the quest was cancelled"}` |

`closed` is `true` when the quest was cancelled or refunded: show the chat read-only. The quest strip (location, deadline, reward) comes from the conversation row, so it needs no second request. The sample data has one closed chat: Juan's "Borrow a USB-C charger".

## Files

| File | What it does |
|---|---|
| `index.html` | The single HTML page. React draws everything inside `<div id="root">`. |
| `src/main.jsx` | Starts React and renders `<App />` into `#root`. |
| `src/App.jsx` | The root component. Decides which page to show. |
| `src/pages/` | One component per screen, e.g. `QuestBoard.jsx`. Pages fetch their data from `/api`. |
| `src/components/` | Smaller pieces used by pages, e.g. `QuestCard.jsx`. They get their data through props. |
| `src/pages/<name>/` and `src/components/<name>/` | Each teammate keeps their own pages and components in folders named after them, e.g. `src/pages/Sanchez/Messages.jsx` and `src/components/Sanchez/messages/`. Only edit your own folders. |
| `src/utils/format.js` | Helpers that format values for the screen (`peso`, `titleCase`, `shortName`). |
| `src/index.css` | Colors, fonts and styles from the Figma prototype. |
