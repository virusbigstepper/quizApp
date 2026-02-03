# Quiz App (Vanilla JavaScript)

A simple quiz application built using vanilla JavaScript that presents questions one at a time, tracks the user’s score, and displays results at the end.

## Features
- Start quiz with a button
- One question displayed at a time
- Multiple choice answers
- Prevents multiple answers for the same question
- Next button appears only after answering
- Score calculation
- Result screen at the end of the quiz
- Restart quiz functionality
- Clean state-driven UI updates

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript

## How It Works
- Questions are stored as an array of objects
- Each question contains:
  - question text
  - multiple choices
  - correct answer
- An index (`questionCount`) controls which question is displayed
- User answers are validated once per question using a boolean lock
- Score updates only on correct answers
- UI updates are based on application state

## Key Concepts Used
- DOM manipulation
- Event listeners
- State management using variables
- Conditional rendering
- Array traversal
- Preventing multiple event execution
- Clean quiz flow control

## What I Learned
- Managing UI state without frameworks
- Controlling application flow using indexes
- Preventing duplicate user actions
- Separating logic for rendering, input handling, and results
- Building sequential interfaces (step-by-step UI)

## Possible Improvements
- Highlight correct and incorrect answers
- Add a progress indicator (e.g., Question 2 of 5)
- Add timer-based questions
- Shuffle questions and choices
- Store high scores using localStorage

---

Built as a learning project to strengthen JavaScript fundamentals and interactive UI logic.
