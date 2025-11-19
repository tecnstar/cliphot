# AI Rules for Rosto Trocado App

## Tech Stack

- **React 18.3.1** - Main UI framework with TypeScript support
- **Vite 5.4.19** - Build tool and development server
- **TypeScript 5.8.3** - Type-safe JavaScript development
- **Tailwind CSS 3.4.17** - Utility-first CSS framework with custom design system
- **shadcn/ui** - Component library built on Radix UI primitives
- **React Router DOM 6.30.1** - Client-side routing
- **React Hook Form 7.61.1** - Form management with Zod validation
- **TanStack Query 5.83.0** - Server state management
- **Lucide React 0.462.0** - Icon library
- **Sonner 1.7.4** - Toast notifications

## Library Usage Rules

### UI Components
- **Always use shadcn/ui components** when available
- **Never create custom UI components** that duplicate existing shadcn/ui functionality
- **Import shadcn/ui components** from `@/components/ui/[component-name]`
- **Use Tailwind CSS classes** for all styling, never inline styles
- **Follow the existing design system** defined in `src/index.css` with HSL color variables

### Forms
- **Always use React Hook Form** for form management
- **Always use Zod** for form validation with `@hookform/resolvers`
- **Import form components** from `@/components/ui/form`
- **Use the `useForm` hook** with resolver configuration

### State Management
- **Use React state** for local component state
- **Use TanStack Query** for server state and API calls
- **Never use Redux or Zustand** - they're not in the tech stack
- **Use the `useQuery` and `useMutation` hooks** from `@tanstack/react-query`

### Routing
- **Always use React Router DOM** for navigation
- **Import routing components** from `react-router-dom`
- **Define routes in `src/App.tsx`** using the Routes and Route components
- **Use the `useNavigate` hook** for programmatic navigation

### Icons
- **Always use Lucide React** icons
- **Import icons** directly from `lucide-react`
- **Never use other icon libraries** or SVG icons directly

### Styling
- **Always use Tailwind CSS classes** for styling
- **Never use CSS files** or styled-components
- **Use the utility classes** defined in the design system
- **Follow the existing naming conventions** for CSS classes

### Data Fetching
- **Always use TanStack Query** for API calls
- **Never use fetch or axios directly**
- **Use the `useQuery` hook** for GET requests
- **Use the `useMutation` hook** for POST/PUT/DELETE requests

### Authentication
- **Use the existing `useAuth` hook** from `@/hooks/useAuth`
- **Never implement custom auth logic**
- **Follow the existing auth flow** with localStorage simulation

### File Structure
- **Keep components in `src/components/`**
- **Keep pages in `src/pages/`**
- **Keep hooks in `src/hooks/`**
- **Keep utilities in `src/lib/`**
- **Use kebab-case for folder names**
- **Use PascalCase for component filenames**

### Code Quality
- **Always use TypeScript** with proper type definitions
- **Follow ESLint rules** defined in the project
- **Use functional components** with hooks
- **Never use class components**
- **Write clean, readable code** with proper indentation

### Performance
- **Use React.memo** for expensive components
- **Use useCallback and useMemo** for optimization
- **Lazy load components** when appropriate
- **Minimize re-renders** with proper state management

### Testing
- **Never write tests** - testing is not configured in this project
- **Focus on functionality** rather than test coverage