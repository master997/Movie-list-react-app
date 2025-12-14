# React Movie Explorer

A modern, responsive movie discovery application built with React and Vite. Browse popular movies, search The Movie Database (TMDB), save favorites and watchlist items, and explore detailed movie information—all with a beautiful, dark-themed UI.

## Features

- 🎬 **Browse Popular Movies** - Discover trending movies from TMDB's popular endpoint
- 🔍 **Search Movies** - Search for movies by title with real-time results
- ❤️ **Favorites** - Save your favorite movies and access them anytime
- 📋 **Watchlist** - Keep track of movies you want to watch later
- 🎯 **Movie Details** - View comprehensive movie information including:
  - Movie overview, ratings, and release date
  - Cast and crew information
  - Director details
  - Genre tags
- 💾 **Local Storage** - All favorites and watchlist items persist in browser storage
- 🎨 **Modern UI** - Beautiful dark theme with smooth animations and responsive design

## Tech Stack

- **React 19** - Latest React with functional components and hooks
- **React Router 7** - Client-side routing for navigation
- **Vite (Rolldown)** - Fast build tool and dev server
- **TMDB API** - Movie database and metadata
- **Vanilla CSS** - Custom styling with CSS modules

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- A TMDB API key ([Get one here](https://www.themoviedb.org/settings/api))

### Installation

1. **Clone the repository and navigate to the frontend directory**

```bash
cd frontend
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the `frontend` directory:

```bash
cp env.example .env
```

Edit `.env` and add your TMDB API key:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

**Important:** Without the API key, the app will display an error message and won't be able to load movies.

4. **Start the development server**

```bash
npm run dev
```

The app will be available at `http://localhost:5173/` with hot module replacement enabled.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production bundle
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## Project Structure

```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Moviecard.jsx    # Movie card with favorites/watchlist actions
│   │   └── Navbar.jsx       # Navigation bar component
│   ├── contexts/            # React context providers
│   │   └── MovieContext.jsx # Global state for favorites and watchlist
│   ├── pages/               # Page components
│   │   ├── home.jsx         # Home page with popular movies and search
│   │   ├── favourites.jsx  # Favorites page
│   │   ├── watchlist.jsx    # Watchlist page
│   │   └── MovieDetail.jsx  # Movie detail page
│   ├── services/            # API integrations
│   │   └── api.js           # TMDB API helper functions
│   ├── css/                 # Stylesheets
│   │   ├── App.css
│   │   ├── Home.css
│   │   ├── MovieCard.css
│   │   ├── MovieDetail.css
│   │   ├── Navbar.css
│   │   ├── Favourites.css
│   │   └── Watchlist.css
│   ├── App.jsx              # Main app component with routing
│   └── main.jsx             # Entry point
├── public/                  # Static assets
├── vercel.json              # Vercel deployment configuration
└── package.json             # Dependencies and scripts
```

## Routes

- `/` - Home page (popular movies and search)
- `/favourites` - Your saved favorite movies
- `/watchlist` - Movies you want to watch
- `/movie/:id` - Detailed movie information page

## State Management

The app uses React Context API for state management:

- **MovieContext** provides:
  - `favourites` - Array of favorite movies
  - `watchlist` - Array of watchlist movies
  - `addToFavourites(movie)` - Add movie to favorites
  - `removeFromFavourites(movieId)` - Remove movie from favorites
  - `isFavourite(movieId)` - Check if movie is favorited
  - `addToWatchlist(movie)` - Add movie to watchlist
  - `removeFromWatchlist(movieId)` - Remove movie from watchlist
  - `isInWatchlist(movieId)` - Check if movie is in watchlist

All state is persisted to `localStorage` automatically, so your favorites and watchlist survive page refreshes.

## API Integration

The app uses the TMDB (The Movie Database) API. All API functions are centralized in `src/services/api.js`:

- `getPopularMovies()` - Fetch popular movies
- `searchMovies(query)` - Search movies by title
- `getMovieDetails(movieId)` - Get detailed movie information
- `getMovieCredits(movieId)` - Get cast and crew information

All API functions include error handling and API key validation.

## Deployment to Vercel

### Important: Environment Variables

Before deploying to Vercel, you **must** add your TMDB API key as an environment variable:

1. Go to your Vercel project dashboard
2. Navigate to **Settings** → **Environment Variables**
3. Add a new variable:
   - **Key:** `VITE_TMDB_API_KEY`
   - **Value:** Your TMDB API key
   - **Environments:** Select Production, Preview, and Development
4. Save and redeploy your application

Without this environment variable, the app will display "can't load movies" errors.

### Deployment Steps

1. **Push your code to GitHub** (or your preferred Git provider)

2. **Import project in Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Set the root directory to `frontend` if needed

3. **Configure environment variables** (see above)

4. **Deploy**
   - Vercel will automatically detect Vite and configure the build
   - The `vercel.json` file handles SPA routing configuration

The `vercel.json` file includes rewrite rules to ensure all routes work correctly with client-side routing.

## Error Handling

The app includes comprehensive error handling:

- API key validation with helpful error messages
- Network error handling with user-friendly messages
- Loading states for better UX
- Empty states for favorites and watchlist pages

## Performance Considerations

- Efficient re-renders with React Context
- Optimized API calls with proper error handling
- Local storage for persistence without backend
- Responsive design for all screen sizes

## Future Enhancements

Potential improvements for future versions:

- Pagination or infinite scroll for movie lists
- Genre filtering and advanced search options
- User authentication and cloud sync for favorites/watchlist
- Movie recommendations based on favorites
- Trailer integration
- Reviews and ratings
- Social features (share favorites)

## Contributing

This is a personal project, but suggestions and improvements are welcome!

## License

This project is open source and available for personal use.

---

**Note:** This app requires a valid TMDB API key to function. Make sure to add it to your `.env` file for local development and to your Vercel environment variables for production deployment.
