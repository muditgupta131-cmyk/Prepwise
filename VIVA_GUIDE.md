# 🎓 PrepWise - 1st-Year Viva Defense & Code Reference

This guide provides simple, beginner-friendly explanations for every component and line of code in **PrepWise**. It is written specifically for 1st-year students to answer any viva question with total confidence.

---

## 1. Project Overview & Architecture
- **Frontend**: React (built with Vite) running on `port 5173`.
- **Backend**: Express (Node.js) running on `port 5001`.
- **Communication**: Frontend sends files via `fetch('/api/generate-quiz', { method: 'POST' })` to the backend.

---

## 2. Component-by-Component viva Explanations

### 🟢 `ExamCalendar.jsx` (Upcoming Test Planner)
- **How it works**:
  - We store an array of upcoming test objects `upcomingTests = [{ id, title, date, subject }]`.
  - We use `.map()` to display each test card.
  - When the user clicks "Prepare Quiz", we use React Router's `navigate('/generate')` to go to the quiz generation page.
- **What to say to the teacher**:
  > *"We created an array of test objects containing the title, subject, and date. We render each test using the `.map()` method. When the student clicks 'Prepare Quiz', it redirects to the generate page."*

---

### 🟢 `SubjectPractice.jsx` (Subject Library)
- **How it works**:
  - We import `subjectQuizzes` from `subjectQuizzes.js` containing ready-made practice questions for **Python, FEE, Java, C, and Statistics**.
  - Clicking "Start Practice" loads the selected subject's questions into React state (`setQuizQuestions`) and navigates to `/quiz`.
- **What to say to the teacher**:
  > *"We stored preset practice questions for core subjects in an object `subjectQuizzes`. Clicking a subject card sets `quizQuestions` in parent state and launches the quiz view."*

---

### 🟢 `GenerateQuiz.jsx` & `FileUpload.jsx` (File Upload & Quiz Generation)
- **How it works**:
  - `FileUpload.jsx` provides an `<input type="file">` for selecting PDF, Image, or Text files.
  - `GenerateQuiz.jsx` uses `useState` to store `selectedFile` and `numQuestions`.
  - Clicking "Generate Quiz" sends a `FormData` object containing the file to Express backend (`/api/generate-quiz`).
  - When backend returns the generated questions array, we update `quizQuestions` in `App.jsx` state and route to `/quiz`.
- **What to say to the teacher**:
  > *"We use an `<input type="file">` to get the study file, wrap it in a `FormData` object, and send it to our Express backend via `fetch()`. Upon success, we save the questions in React state and open the quiz page."*

---

### 🟢 `Quiz.jsx` (Interactive Step-by-Step Quiz)
- **How it works**:
  - Uses `currentIndex` state to display 1 question at a time.
  - Radio buttons allow selecting an option.
  - Clicking "Next" saves the student's answer in `userAnswers` object and increments `currentIndex`.
  - Clicking "Submit Quiz" calculates the total score by comparing `userAnswers[idx]` with `q.answer` and routes to `/result`.
- **What to say to the teacher**:
  > *"We use `currentIndex` to render 1 question at a time. When the student selects an option, it is saved in a `userAnswers` object. On submission, we loop through the questions with `forEach()` to compare selected options with correct answers and calculate the score."*

---

### 🟢 `Result.jsx` (Performance Review)
- **How it works**:
  - Displays total score, percentage `Math.round((score / total) * 100)`, and lists each question with `.map()`.
  - Compares `userAnswers[idx] === q.answer`. Correct answers get a green border; incorrect answers get a red border and display the correct answer with an explanation.
- **What to say to the teacher**:
  > *"We calculate the percentage using basic math `(score / total) * 100`. We map through the questions to display student answers side-by-side with correct answers and explanations."*

---

### 🟢 `server.js` (Express Backend)
- **How it works**:
  - `express()` creates the server on port 5001.
  - `multer.memoryStorage()` holds the uploaded file in RAM (`file.buffer`).
  - `pdfParse(file.buffer)` extracts text if file is a PDF.
  - `file.buffer.toString('base64')` encodes images for Gemini AI.
  - `https.request` sends the prompt to Gemini REST API and receives raw JSON array of MCQs.
- **What to say to the teacher**:
  > *"Our backend receives the uploaded file using Multer. If it's a PDF, we extract text using `pdf-parse`. We send the text or image to the AI API via HTTPS POST, parse the returned JSON array of MCQs, and send it to React."*

---

### 🟢 Simple CSS Styles (`App.css`)
- **How it works**:
  - Basic CSS variables (`--bg-color: #0b0f19`, `--primary-color: #10b981`).
  - Flexbox (`display: flex`) and Grid (`display: grid`) for clean responsive layouts.
  - Hover effect: `.card:hover { border-color: var(--primary-color); }` changes the border color to green when hovered.
- **What to say to the teacher**:
  > *"We used standard CSS grid and flexbox for layout, CSS variables for color consistency, and a simple `:hover` border-color change when hovering over cards."*

---

## 🎯 Quick Viva Q&A Cheat Sheet:

1. **Q: How does state work in React?**  
   **A:** *"State is internal component data managed by `useState`. When state changes, React re-renders the component to update the UI."*

2. **Q: Why do you use `.map()` in React?**  
   **A:** *"`map()` iterates over an array of objects and returns an array of JSX elements to render lists."*

3. **Q: What is `FormData`?**  
   **A:** *"`FormData` is a built-in browser object used to send binary files (like PDFs and images) over HTTP POST requests."*

4. **Q: What is CORS?**  
   **A:** *"CORS allows our React frontend running on port 5173 to send HTTP requests to our Express backend on port 5001."*
