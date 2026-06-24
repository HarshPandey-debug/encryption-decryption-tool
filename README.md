# Encryption-Decryption Website

A full-stack encryption and decryption web app with a React frontend and an Express backend.

## Overview

- **Frontend**: React app in `frontend/` with text and file encryption/decryption UI.
- **Backend**: Express API in `backend/` exposing `POST /encrypt` and `POST /decrypt`.

## Features

- Encrypt and decrypt text in the browser with Base64.
- Upload files and encrypt file contents.
- Download decrypted files after decoding.
- Backend API endpoints for encryption and decryption.

> Note: The frontend currently performs client-side Base64 encryption/decryption. The backend is available as a separate API service.

## Project structure

- `backend/` - Express server and API routes.
- `frontend/` - React app and UI components.

## Setup

### 1. Install backend dependencies

```bash
cd backend
npm install
```

### 2. Install frontend dependencies

```bash
cd ../frontend
npm install
```

## Run the app

### Start backend

```bash
cd backend
npm start
```

### Start frontend

```bash
cd frontend
npm start
```

Open the frontend at `http://localhost:3000`.

## Available backend routes

- `POST /encrypt` - accepts `{ text }` and returns `{ encryptedText }`
- `POST /decrypt` - accepts `{ text }` and returns `{ decryptedText }`

## GitHub repository

This project is published at:

https://github.com/HarshPandey-debug/encryption-decryption-tool

## Deployment notes

- Frontend: run `npm install` and `npm start` in `frontend/`.
- Backend: run `npm install` and `npm start` in `backend/`.
- For production, consider using a hosted Node/Express service and building the React app with `npm run build`.

## GitHub upload

1. Initialize git if needed: `git init`
2. Add files: `git add .`
3. Commit: `git commit -m "Initial commit"
4. Add GitHub remote: `git remote add origin https://github.com/HarshPandey-debug/encryption-decryption-tool.git`
5. Push: `git push -u origin main`

## Notes

- The backend currently generates a new encryption key and IV on each startup.
- For production, add secure key storage and use HTTPS.
