# ⚡ PrepWise - AI-Powered Study & Quiz Generator

**PrepWise** is a modern, beginner-friendly React group project designed to help students convert lecture notes, PDF documents, and images into custom multiple-choice quizzes (MCQs) powered by Google's **Gemini AI**.

---

## 🌟 Features

- **📄 Document & Image Upload**: Upload PDFs, PNG/JPG images of notes, or text files.
- **🤖 AI MCQ Generation**: Uses Google Gemini 2.5 Flash model to generate accurate questions strictly from uploaded material.
- **🔢 Custom Question Count**: Choose between 5, 10, or 15 questions.
- **🎯 Interactive Quiz Interface**: Step-by-step 1-question view with real-time selection tracking.
- **📊 Instant Score & Answer Review**: Displays final score, percentage, correct/incorrect badges, and detailed explanations.
- **💡 Demo / Fallback Mode**: Test full quiz functionality offline without an active Gemini API key.
- **📱 Fully Responsive**: Clean, mobile-friendly design built with plain CSS.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router DOM (v6), Plain CSS3
- **Backend**: Node.js, Express, Multer, PDF-Parse
- **AI Integration**: Google Gemini API (`@google/genai` SDK)

---

## 🚀 Quick Setup & Running Guide

### Step 1: Install Dependencies
Open terminal in the project directory and run:
```bash
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to create a `.env` file:
```bash
cp .env.example .env
```
Open `.env` and add your Gemini API Key:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
PORT=5000
```
> *Note: Get a free API key from [Google AI Studio](https://aistudio.google.com/). If no API key is provided, you can still test the app using **Demo Mode**.*

### Step 3: Start the Backend Server
In one terminal window, run:
```bash
npm run server
```
*(Runs backend on `http://localhost:5000`)*

### Step 4: Start the Frontend Application
In a second terminal window, run:
```bash
npm run dev
```
*(Runs frontend on `http://localhost:5173`)*

---

## 📁 Project Folder Structure

```text
PrepWise/
├── server.js               # Express backend handling Gemini API & Multer file uploads
├── package.json            # Dependencies configuration
├── .env.example            # Environment variables template
├── vite.config.js          # Vite config with API proxy
├── README.md               # Setup and usage guide
├── VIVA_GUIDE.md           # Comprehensive viva Q&A and technical breakdown
├── PROJECT_EXPLANATION.md  # Group project presentation document
├── index.html              # Entry HTML shell
└── src/
    ├── main.jsx            # Entry point for React DOM
    ├── App.jsx             # Top-level component with React Router & State
    ├── index.css           # CSS Reset & Design Tokens
    ├── App.css             # Component layout and responsive styles
    ├── components/
    │   ├── Navbar.jsx      # Navigation header (Home, Generate, About)
    │   ├── Button.jsx      # Reusable button component
    │   ├── FileUpload.jsx  # File dropzone & question count selector
    │   ├── QuestionCard.jsx# Interactive single-question card
    │   └── FeatureCard.jsx # Feature card for homepage
    ├── pages/
    │   ├── Home.jsx        # Landing page
    │   ├── GenerateQuiz.jsx# Upload form & Gemini API trigger
    │   ├── Quiz.jsx        # Quiz execution page
    │   ├── Result.jsx      # Performance summary & detailed review
    │   └── About.jsx       # About & tech stack overview
    └── data/
        └── sampleQuiz.js   # Offline fallback sample questions
```

---

## 💡 How the Application Works

1. **Upload**: User selects a file (PDF/Image/Text) on `/generate`.
2. **Backend Processing**: `server.js` parses text from PDF or base64 image data.
3. **AI Generation**: Prompt sent to Gemini requesting structured JSON MCQs.
4. **Quiz Execution**: React state manages current question, option selection, and navigation.
5. **Scoring & Review**: Calculates total score and displays answer review with explanations.

---

## 🔮 Future Improvements

- Save quiz history in browser `localStorage`.
- Support multiple choice selection (select all that apply).
- Add difficulty selection options (Easy, Medium, Hard).
