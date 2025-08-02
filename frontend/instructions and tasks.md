# Doctors Without Borders – Frontend Architecture Plan

## **Project Overview**
We currently have a **Django backend** for the *Doctors Without Borders* project.  
The backend includes a fully defined user flow and REST APIs, with apps such as:

- `appointments`
- `chat`
- `users`
- `dwb_calendar`
- `notifications`
- `media` (for file handling)

Currently, the backend serves **static and template-based views**, but we aim to **transition to a decoupled frontend** built with **React (TypeScript)** while Django continues to serve as the API backend.

## IMPORTANT
!!!!!!!!!!!!!!!!!!!!!!!!!!!!!  DO NOT CHANGE ANY INFORMATION OR CODE INSIDE THE DJANGO PROJECT!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
---

## **Frontend Goal**
We will build a **scalable React frontend** that mirrors the backend’s app structure for clarity and maintainability.

Key objectives:

1. **Use React (TypeScript)** with **Vite** for a modern development experience.
2. **Follow modular architecture** so that the frontend structure reflects the Django apps.
3. **Integrate with Django REST APIs** for all data operations.
4. Maintain **reusable UI/UX patterns** for consistency.
5. Prepare for **future scalability**:
   - Role-based dashboards
   - Notification system
   - Real-time chat integration

---

## **Proposed Frontend Structure**

frontend/
src/
components/
    common/ # Reusable global UI components (Navbar, Sidebar, Footer)
modules/
    appointments/
    components/ # Local reusable components
    pages/ # Page-level components (AppointmentList, AppointmentDetail)
    chat/
    components/
    pages/
    users/
    components/
    pages/
    dwb_calendar/
    components/
    pages/
    layouts/
    DashboardLayout.tsx
services/
    apiClient.ts # Axios setup
    queryHooks.ts # React Query hooks per module
App.tsx # Root app with routing
main.tsx # Entry point with providers (Router, QueryClient)


---

## **Routing Strategy**
- **React Router v6+** will handle routing.
- Each module maps to its own route group:
  - `/appointments`
  - `/chat`
  - `/users`
  - `/calendar`
- `DashboardLayout` will wrap all authenticated routes.

---

## **State Management**
- **React Query** for server state and API integration.
- Local state handled by React hooks.
- Future-ready for Redux if global state grows.

---

## **Styling**
- **TailwindCSS** for fast and responsive UI development.
- Utility-first approach with `clsx` or `tailwind-merge` for conditional styling.

---

## **Next Steps**
1. **Initialize React project** in the `frontend` folder using Vite + TypeScript.
2. **Set up folder structure** mirroring the Django apps.
3. **Create reusable components** like:
   - `Navbar`
   - `Sidebar`
   - `DashboardLayout`
4. **Connect to Django REST APIs** (start with `users` for authentication and profiles).
5. **Develop pages iteratively**, aligned with backend endpoints and user flow.

---

This blueprint ensures the React frontend remains **modular, maintainable, and aligned** with the backend project.


