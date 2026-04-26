# Honey, Don't Forget

A simple web application for managing short-term and long-term to-do lists.

## Features

- **Short Term To Do List**: For tasks to be done today or this weekend.
- **Long Term To Do List**: For tasks that take more time or are on the horizon.
- Persistent storage using localStorage.
- Add, mark as done, and delete tasks.

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173` (the port may change if 5173 is already in use).

## Packaging for iOS

1. Build the web app:
   ```
   npm run build
   ```
2. Sync with Capacitor:
   ```
   npm run cap:sync
   ```
3. Open the iOS project in Xcode:
   ```
   npm run cap:open:ios
   ```

> Note: Building a native iOS app requires a Mac with Xcode.

## Deploy to a Web Server

This app is a static web app, so it can be hosted on any static site provider.

1. Build the production files:
   ```
   npm run build
   ```
2. Upload the contents of the `dist/` folder to your web host.

Recommended hosts:
- GitHub Pages
- Netlify
- Vercel
- Surge
- Any static web server or shared hosting provider

If you want the app to behave like a native app on iPhone, open it in Safari and choose **Add to Home Screen** after deployment.

## Usage

- Add tasks by typing in the input field and pressing Enter or clicking Add.
- Check the checkbox to mark tasks as done.
- Click Delete to remove tasks.
- Tasks are automatically saved to your browser's local storage.