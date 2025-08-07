# Doctors Without Borders - Frontend

This is the React TypeScript frontend for the Doctors Without Borders medical portal project.

## Architecture

The frontend follows a modular architecture that mirrors the Django backend structure:

```
src/
├── components/
│   └── common/           # Reusable global components
├── layouts/              # Layout components
├── modules/              # Feature modules (mirrors Django apps)
│   ├── appointments/
│   ├── chat/
│   ├── users/
│   └── dwb_calendar/
├── services/             # API client and utilities
├── App.tsx
└── main.tsx
```

## Tech Stack

- **React 18** with TypeScript
- **Vite** for development and building
- **React Router v6** for routing
- **TanStack Query** for server state management
- **Axios** for HTTP requests
- **TailwindCSS** for styling

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Features

- **Modular Architecture**: Each Django app has a corresponding frontend module
- **Type Safety**: Full TypeScript support
- **Responsive Design**: Built with TailwindCSS
- **API Integration**: Ready to connect with Django REST APIs
- **Authentication**: Token-based auth with automatic refresh

## Development

The project is set up to proxy API requests to `http://localhost:8000` during development.

## Project Status

This is the initial setup. Components are created but need:
- [ ] Install dependencies
- [ ] Connect to Django APIs
- [ ] Implement authentication
- [ ] Add real-time features
- [ ] Enhance UI/UX
