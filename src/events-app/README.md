# Event Manager App

A simple event manager built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.  
This app allows you to add and manage events with name and date, and view them on `/events`.

---

## 🚀 How to Run

1. Clone the repository or unzip the project.
   ```bash
   git clone <your-repo-link>
   cd my-next-app/events-app
 pnpm install  
 pnpm dev  
 Path of the page : localhost:3000/events
 Any notes/assumptions :

1.The app was built using the Next-Forge Turbo monorepo with pnpm.
2.State is managed using React’s useState hook (instead of Zustand).
3.Events are stored in-memory only; refreshing the page clears the list. (If you added localStorage persistence, mention it: “Events persist in localStorage to survive reloads.”)
4.Date input uses the default HTML5 date picker for simplicity.
5.UI is styled with TailwindCSS (kept minimal and mobile-friendly).
6.The project assumes no backend/API integration, per assignment constraints.
