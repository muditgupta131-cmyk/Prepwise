# 🎓 Academic Group Project Presentation Document
## Project Title: **PrepWise - AI-Powered Study & Practice Quiz Generator**

---

### 1. Executive Summary
**PrepWise** is a web-based educational software solution designed to assist students in preparing for academic examinations. By leveraging Generative Artificial Intelligence (Google Gemini AI), PrepWise automatically transforms raw study notes, lecture slides, and PDF documents into custom multiple-choice quizzes (MCQs). This document provides a complete project overview suitable for academic evaluation and professor presentation.

---

### 2. Problem Statement
In modern higher education, students receive vast amounts of learning material in the form of lecture notes, PDFs, and slide decks. To test their understanding before examinations, students face two primary challenges:
1. **Time-Consuming Flashcard Creation**: Manually drafting practice questions from lengthy notes requires hours of effort that could be spent studying.
2. **Lack of Customized Practice Questions**: Online generic quizzes often do not align with the specific syllabus or material covered in class.

---

### 3. Proposed Solution
**PrepWise** solves this problem by providing an automated, AI-driven study platform. 
The student simply uploads their course document or image notes. PrepWise's backend extracts the material, communicates with Google's Gemini AI to parse key concepts, and generates structured multiple-choice questions. The student can instantly attempt the quiz, receive immediate scoring feedback, and review detailed explanations for every question.

---

### 4. Project Objectives
- **Automate Assessment Creation**: Generate tailored MCQs within seconds from raw study materials.
- **Enhance Active Recall**: Promote effective learning techniques through interactive testing and immediate score feedback.
- **Deliver a Responsive & Intuitive UI**: Provide an accessible, user-friendly Single Page Application (SPA) built using React.
- **Ensure Security & Scalability**: Isolate API credentials on a lightweight backend server to prevent security leaks while maintaining clean architecture.

---

### 5. Core Features
1. **Multi-Format Document Ingestion**: Supports PDF files, PNG/JPG images of handwritten/printed notes, and raw text.
2. **AI Question Synthesis**: Utilizes Gemini 2.5 Flash to synthesize factual questions strictly bound to the uploaded study material.
3. **Customizable Quiz Size**: Allows students to select question count (5, 10, or 15 questions).
4. **Interactive Quiz Interface**: Step-by-step 1-question display with real-time answer selection tracking.
5. **Instant Evaluation & Review**: Calculates total score, percentage, correct/incorrect badges, and provides detailed reasoning for each answer.
6. **Offline Demo Fallback**: Built-in fallback dataset ensures uninterrupted functionality during offline presentations.

---

### 6. Architectural System Diagram

```text
+-----------------------+           +-----------------------------+
|    React Frontend     |  HTTP     |    Node / Express Backend   |
| (Vite, React Router)  |  POST     |        (server.js)          |
|  - File Upload Form   |---------->|  - Multer Memory Handling   |
|  - Interactive Quiz   |<----------|  - PDF / Base64 Parsing     |
|  - Score & Review UI  |  JSON     |  - Secure API Key via .env  |
+-----------------------+           +-----------------------------+
                                                   |
                                                   |  API Request
                                                   v
                                    +-----------------------------+
                                    |    Google Gemini AI API     |
                                    |     (gemini-2.5-flash)      |
                                    |  - Generates Structured JSON|
                                    +-----------------------------+
```

---

### 7. Future Scope & Enhancements
- **Persistent User Accounts**: Allow students to sign in and save their subject profiles.
- **Quiz History & Progress Analytics**: Store historical quiz scores in a database to track learning progress over time.
- **Adaptive Difficulty Selection**: Option to select difficulty levels (Easy, Medium, Hard).
- **Exporting Quizzes**: Export generated quizzes and answer keys as downloadable PDF worksheets.
