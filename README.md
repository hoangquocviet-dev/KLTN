# EnTalk - AI English Pronunciation Learning App (Graduation Thesis 2026)

Full-stack mobile application designed to help English learners improve pronunciation through automated speech assessment, conversational AI practice, and structured lesson tracking.

## Architecture

```text
Mobile App (React Native 0.73 + TypeScript, Android)
    | REST API
Backend API (Node.js + Express.js)
    |
    +--> Firebase (Authentication, Firestore, Cloud Storage)
    +--> Azure Speech Service (Pronunciation Assessment, STT, TTS)
    +--> Google Gemini API (AI Tutor Chatbot & Role-Play)
```

## Core Features
- **Pronunciation Assessment**: Record audio, score Accuracy, Fluency, Completeness, and Prosody with word-level feedback via Azure Speech Service.
- **Structured & Freestyle Lessons**: Practice curated CEFR (A1-C2) lessons or import custom text to auto-generate sentence-by-sentence pronunciation drills.
- **AI Chatbot & Role-Play**: Real-time English dialogue scenarios and grammar explanations powered by Google Gemini.
- **Vocabulary Notebook & Progress Tracking**: Save words with definitions, track practice streaks, history charts, and per-lesson scores.
- **User Accounts & Profiles**: Email/password authentication, profile management, and avatar upload via Firebase.

## Project Structure
- `entalk-backend/` — Node.js + Express REST API, Firebase Admin integration, Azure Speech & Gemini services.
- `entalk-frontend/` — React Native (TypeScript) Android mobile client.
- `docs/API_DOCUMENTATION.md` — REST API endpoints and payload reference.

## Quick Start

### 1. Backend Setup
```bash
cd entalk-backend
npm install
cp env.example .env
# Fill in your Firebase Admin SDK, Azure Speech, and Gemini API credentials in .env
npm run dev
```

### 2. Mobile Frontend Setup (Android)
```bash
cd entalk-frontend
npm install
# Place your own Firebase google-services.json in entalk-frontend/android/app/
npm run android
```

## License
MIT License — see [LICENSE](LICENSE) for details.
