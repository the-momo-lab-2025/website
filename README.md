# Vite + React + Firebase + Resend Starter

This is a starter project that integrates:

- **Vite + React 18**
- **Firebase v10**
- **React Router v6**
- **react-icons**
- **Firebase Functions with Resend for email sending**

## Quick Start

### Frontend
```bash
npm install
cp .env.sample .env
# fill Firebase config values
npm run dev
```

### Backend (Functions)
```bash
cd functions
npm install
firebase functions:config:set resend.key="YOUR_RESEND_API_KEY"
firebase deploy --only functions
```

### Sending Emails
From React you can call `sendEmail` function:
```js
const sendEmail = httpsCallable(functions, "sendEmail")
sendEmail({ to, subject, html })
```
