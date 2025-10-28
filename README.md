# React Movie Explorer

React Movie Explorer is a lightweight single-page application for discovering popular movies, searching The Movie Database (TMDB) catalog, and curating a personal list of favourites stored in the browser. The app is built with Vite and React Router and keeps client-side state in a dedicated React context so the UI stays responsive without a backend.

## Features

- Browse trending titles fetched from the TMDB `movie/popular` endpoint on load
- Search for movies by title with debounced form submission and error handling
- Save and remove favourites with one click; the list persists in `localStorage`
- Navigate between `Home` and `Favourites` views via a shared navigation bar
- Reusable movie card component that encapsulates poster, metadata, and favourite state

## Tech Stack

- React 19 with functional components and hooks
- React Router 7 for client-side routing
- Vite (Rolldown build) for dev server and production builds
- Vanilla CSS modules co-located under `src/css`
- TMDB REST API for movie data

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A TMDB API key (https://www.themoviedb.org/settings/api)

### 1. Clone and install dependencies

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file in the `frontend` directory using `env.example` as a reference:

```bash
cp env.example .env
```

Set `VITE_TMDB_API_KEY` to your TMDB API key. Without it the app throws an error at startup in `src/services/api.js`.

### 3. Run the development server

```bash
npm run dev
```

This starts Vite on `http://localhost:5173/` with hot module replacement.

### 4. Production build & preview

- `npm run build` – compile an optimized production bundle
- `npm run preview` – serve the production build locally for smoke testing

### 5. Linting

```bash
npm run lint
```

Runs ESLint with the React hooks and refresh plugins.

## Project Structure

- `src/App.jsx` – top-level router and layout wrapper
- `src/pages/home.jsx` – popular feed, search form, and results grid
- `src/pages/favourites.jsx` – renders movies saved to favourites via context
- `src/components/Moviecard.jsx` – reusable movie tile with favourite toggle
- `src/components/Navbar.jsx` – global navigation between routes
- `src/contexts/MovieContext.jsx` – centralised favourites state stored in `localStorage`
- `src/services/api.js` – TMDB API helper functions with response validation
- `src/css/` – styling for individual views and components

The project follows the SaaS frontend structure guidelines: reusable components under `src/components`, feature views in `src/pages`, shared state in `src/contexts`, and API integrations in `src/services`.

## Data Flow & State Management

- `MovieContext` exposes `favourites`, `addToFavourites`, `removeFromFavourites`, and `isFavourite`. Movies are persisted to `localStorage` so a user’s list survives reloads.
- `Home` fetches data through `getPopularMovies` on mount and swaps to `searchMovies` on form submission, surfacing loading and error states to the UI.
- `Moviecard` delegates favourite actions to the context, ensuring consistent behaviour across pages.

## API Usage

All requests target the TMDB REST API:

- `GET /movie/popular` for the landing grid
- `GET /search/movie` for keyword search

Requests include the `VITE_TMDB_API_KEY` and rely on the TMDB image CDN for poster assets (`https://image.tmdb.org/t/p/w500`).

## Performance & Accessibility Notes

- Network calls are wrapped in `try/catch` with inline loading/error feedback to keep UX smooth.
- The favourites list uses memoized context state so only relevant cards re-render when favourites change.
- Consider future enhancements such as code-splitting per route, lazy loading posters, and skeleton placeholders for improved perceived performance.

## Testing

Automated tests are not yet configured. To add coverage, follow the SaaS testing guidelines: focus on integration tests for the search and favourites flows using React Testing Library, and unit test helpers in `src/services`.

## Future Improvements

- Add pagination or infinite scroll for larger result sets
- Support filtering by genre or rating
- Introduce user authentication and sync favourites to a backend
- Expand accessibility with keyboard shortcuts and ARIA labels

---

Need guidance for deploying this app or integrating additional services? Let us know!
