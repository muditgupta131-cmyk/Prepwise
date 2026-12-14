# 🎓 PrepWise — Viva Guide (Front End Engineering-II, 25CSE0203)

Where each syllabus topic is used in PrepWise, so you can open the file and explain it.

## 1. Architecture
- **Frontend:** React 18 + Vite (port 5173). **Backend:** Express (port 5001), or the Vercel function in `api/` when deployed.
- The frontend calls `fetch('/api/generate-quiz', { method: 'POST', body: formData })`. Vite's proxy (`vite.config.js`) forwards `/api` to the backend.

## 2. Syllabus topic → where to find it

| Syllabus topic | File | What to say |
|---|---|---|
| HTML5 semantic tags, accessibility | `Layout.jsx`, `Navbar.jsx`, `Quiz.jsx` | We use `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`, `<aside>`, `aria-label`, `role="dialog"` and `alt` text on images. |
| CSS3: variables, box model, flexbox, grid | `src/index.css` | All colors are CSS variables. `.row` is flexbox, `.grid-2/3/4` and `.split` are CSS grid. |
| Responsive design, media queries, mobile-first | `src/index.css` | Styles start for phones; `@media (min-width: 768px)` and `1024px` add columns. Phones get a bottom tab bar instead of the top links. |
| ES6+: arrow functions, destructuring, spread/rest, template literals, modules | everywhere | e.g. `const { name, setName } = useUser()`, `{ ...form, [e.target.name]: value }`, `function Button({ children, ...props })`. |
| Promises, async/await, fetch API | `GenerateQuiz.jsx` → `handleSubmit` | `await fetch(...)`, `await response.json()`, `try / catch / finally` for errors. |
| Browser storage, JSON | `hooks/useLocalStorage.js`, `data/quizHistory.js` | `localStorage.setItem(key, JSON.stringify(value))`, read back with `JSON.parse`. |
| Events, forms, controlled components | `CalendarPage.jsx`, `GenerateQuiz.jsx` | Every input has `value` + `onChange`, the form uses `onSubmit` + `e.preventDefault()`. |
| Form validation | `CalendarPage.jsx` → `validate()` | Name ≥ 3 characters, date required and not in the past; errors shown in an alert. |
| Components, props, JSX | `Button.jsx`, `QuestionCard.jsx`, `FileUpload.jsx` | Small reusable components; the parent passes data and callbacks as props. |
| Rendering lists, conditional rendering | `Subjects.jsx`, `Result.jsx`, `Home.jsx` | `.map()` with a `key`; `cond ? a : b` and `cond && <Thing />`. |
| `useState`, `useEffect` | `Quiz.jsx` | Timer with `setInterval` in `useEffect`, cleaned up with `clearInterval`; Escape key closes the modal. |
| `useRef` | `CalendarPage.jsx` | `titleRef.current.focus()` puts the cursor back in the name box after adding an exam. |
| `useMemo` | `Subjects.jsx` | The filtered subject list is recalculated only when the search text changes. |
| Custom hooks | `hooks/useLocalStorage.js`, `useExams()`, `useUser()`, `useTheme()` | `useLocalStorage` works like `useState` but saves the value, so it survives a refresh. |
| Lifting state up | `Quiz.jsx` + `QuestionCard.jsx` | The selected answers live in `Quiz`; `QuestionCard` only gets `selected` and `onSelect`. |
| React Router: nested routes, `<Outlet />` | `App.jsx`, `Layout.jsx`, `Dashboard.jsx` | All pages render inside `Layout`; Dashboard has its own nested Profile/Stats tabs. |
| Dynamic routes, route params | `SubjectDetail.jsx` | `/subjects/:subjectId` → `useParams()`. |
| Protected routes, 404 | `App.jsx` → `RequireQuiz`, `NotFound.jsx` | `/quiz` and `/result` redirect to `/generate` with `<Navigate>` when no quiz was started; `path="*"` shows the 404 page. |
| Context API, global vs local state | `context/*.jsx` | Exams, user name and theme are global (Context); form fields are local (`useState`). |
| Redux Toolkit | `store/store.js`, `store/quizSlice.js` | `createSlice` with `startQuiz` and `submitQuiz`; pages use `useSelector` and `useDispatch`. The score is calculated in the reducer. |
| Async state, loading/error handling | `GenerateQuiz.jsx` | `loading` disables the button and shows a spinner; `error` shows a friendly message. |
| UI patterns: modal, tabs, search/filter, sort | `Quiz.jsx` (modal), `GenerateQuiz.jsx` (tabs), `Subjects.jsx` (search), `CalendarPage.jsx` (exams sorted by date) | |
| CRUD | `ExamContext.jsx` + `CalendarPage.jsx` | Create (`addExam`), read (list), delete (`deleteExam`), saved in localStorage. |
| REST API | `server.js`, `lib/generateQuiz.js` | `POST /api/generate-quiz` with `multipart/form-data`, answers JSON with status codes (400, 413, 502). |
| Performance: lazy loading, code splitting | `App.jsx`, `Layout.jsx` | `lazy(() => import('./pages/Home'))` + `<Suspense>`: each page is a separate file downloaded only when opened. |
| Testing | `src/data/quizHistory.check.js` (`npm run check`) | Assert-based checks for the streak and date maths. |
| Environment variables, deployment | `.env.example`, `vercel.json`, `api/generate-quiz.js` | `GEMINI_API_KEY` stays on the server; on Vercel, `vercel.json` sends every page URL to `index.html` so refresh works. |

## 3. Quick Q&A
1. **What is state?** Data a component remembers. Changing it with the setter re-renders the component.
2. **Props vs state?** Props come from the parent and are read-only; state belongs to the component and can change.
3. **Why a `key` in `.map()`?** It lets React tell list items apart when the list changes.
4. **Why the cleanup function in `useEffect`?** To stop the timer or remove the listener when the component leaves the screen, so nothing leaks.
5. **Context vs Redux?** We use Context for small shared values (theme, name, exams) and Redux Toolkit for the quiz session, which several pages read and update.
6. **What is `FormData`?** A browser object for sending files over HTTP POST.
7. **What is CORS?** It allows a page on one origin (port 5173) to call a server on another (port 5001).
8. **Why lazy loading?** The first page loads faster because the browser doesn't download code for pages you haven't opened yet.
