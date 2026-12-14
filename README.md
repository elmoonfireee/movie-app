# Movie App

A web application for searching and discovering movies, TV series
and episodes using the OMDb API. Users can explore movie details
and manage their personal list of favourites.

## Features

- Search movies by title.
- Filter results by release year and production type.
- Paginated search results.
- Detailed movie information, including plot, cast and ratings.
- Add and remove favourite movies.
- Persistent favourites using LocalStorage.
- Search parameters stored in the URL.
- Input validation and error handling.
- Fallback for unavailable movie posters.
- Responsive layout and basic accessibility support.
- Dynamic metadata for movie details pages.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- CSS Modules
- React Context API
- LocalStorage
- OMDb API
- Vitest
- ESLint

## Prerequisites

The application was developed and tested using:

- Node.js 22.24.0 (22.x LTS)
- npm 10.9.9

An OMDb API key is required to use the application.

You can obtain one at https://www.omdbapi.com/.

## Installation

Install the project dependencies:

```bash
npm ci
```

## Environment Variables

Create a `.env.local` file in the root directory of the project
using `.env.example` as a template.

```dotenv
OMDB_API_KEY=your_api_key
OMDB_API_URL=https://www.omdbapi.com/
```

Replace `your_api_key` with your own OMDb API key.

API requests are handled on the server side.

## Running the Application

### Development

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### Production

```bash
npm run build
npm run start
```

## Testing

Run unit tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

Generate a test coverage report:

```bash
npm run test:coverage
```

Run ESLint:

```bash
npm run lint
```

## Project Structure

```text
src/
├── app/
│   ├── components/     # Reusable React components
│   ├── favourites/     # Favourites page
│   ├── movie/[id]/     # Movie details page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Search page
├── services/           # OMDb API integration
├── types/              # TypeScript type definitions
└── utils/              # Validation and utility functions
```

## Known Limitations

- Favourites are stored locally in the user's browser and are
  not synchronized across devices.
- Search results and movie details depend on the availability
  and data provided by the OMDb API.
- Some external movie posters may be unavailable.
  The application displays a fallback message in such cases.
- Search pagination is limited to 100 pages.