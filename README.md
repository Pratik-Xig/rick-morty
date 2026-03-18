# Rick and Morty Characters Viewer

Simple React + TypeScript app that uses the Rick and Morty API.

## Features

- Fetches first 30 characters using Axios
- Uses TanStack Query for API state and caching
- Tabs for filtering by status (All, Alive, Dead, unknown)
- Client-side pagination (10 per page)
- Conditional rendering for status badges
- Shimmer skeleton while loading
- Episode list shown per visible character

## Tech Stack

- React
- TypeScript
- Vite
- Axios
- @tanstack/react-query

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

```bash
src/
  api/
    characterApi.ts
  components/
    CharacterCard.tsx
    Pagination.tsx
    SkeletonCard.tsx
    Tabs.tsx
  types/
    rickAndMorty.ts
  App.tsx
  main.tsx
  index.css
```
