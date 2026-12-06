# 📚 BookScope — Book Discovery & Reading List Dashboard

A responsive Single Page Application (SPA) built with **React**, **TypeScript**, and **Tailwind CSS** that lets users discover sci-fi classics, search millions of books in real time, inspect detailed synopses, and curate a persistent personal reading list.

🔗 **Live Demo:** [Add your Vercel/Netlify URL here]

---

## ✨ Key Features
- **Live Debounced Search:** Custom generic `useDebounce<T>` hook delays API calls by 500ms after typing stops, reducing network overhead and preventing race conditions.
- **Dynamic Client-Side Routing:** Multi-view navigation powered by `react-router-dom` (`/book/:id`) with deep-linking support and graceful error fallbacks.
- **Persistent Global Reading List:** Built with **React Context API** and lazy-initialized `localStorage` synchronization so saved books persist across browser reloads.
- **Service-Layer Data Normalization:** Decouples UI components from external API quirks by normalizing polymorphic Open Library responses into strict TypeScript interfaces.

---

## 🛠️ Tech Stack
- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS, Lucide React Icons
- **Routing:** React Router DOM (`v7`)
- **API:** [Open Library REST API](https://openlibrary.org)

---

## 📂 Project Architecture
```text
src/
├── components/     # Reusable UI components (ShowCard)
├── context/        # Global state management (ReadingListContext)
├── hooks/          # Custom reusable hooks (useDebounce)
├── pages/          # Route-level views (BookDetailsPage)
├── services/       # API integration & data normalization layer
└── types/          # Strict TypeScript interfaces
```

---

## 🚀 Running Locally
```bash
# 1. Clone the repository
git clone https://github.com<your-username>/bookscope.git
cd bookscope

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

---

## 🧠 Technical Decisions & Trade-offs
- **Why a Custom `useDebounce<T>` Hook?** Firing a network request on every `onChange` event creates unnecessary load and out-of-order UI flashes. Using `setTimeout` + `useEffect` cleanup ensures only the user's final query is fetched.
- **Why Context API over Redux?** The global state surface (saving/removing book IDs) is compact and low-frequency, making React Context + a custom `useReadingList` consumer hook ideal without adding external bundle weight.
