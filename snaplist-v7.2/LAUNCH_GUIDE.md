# SnapList Launch & Google Play Store Guide

Congratulations! SnapList is ready to launch. Here is your step-by-step guide to going live and getting on the Google Play Store.

## Phase 1: Web Deployment (Go Live)

Before you can be on the App Store, your website must be live on the internet with HTTPS.

1.  **Build the Project**
    Run this command in your terminal to create the production version of your app:
    ```bash
    npm run build
    ```
    This creates a `dist` folder with your optimized app.

2.  **Deploy to a Host**
    We recommend **Vercel** or **Netlify** (easiest and free for starters).
    *   **Vercel:** Install Vercel CLI (`npm i -g vercel`) and run `vercel deploy`.
    *   **Netlify:** Drag and drop the `dist` folder into the Netlify dashboard.

    *Note: Your app URL (e.g., `https://snaplist.vercel.app`) is now your **Start URL**.*

## Phase 2: Package for Google Play Store

Since SnapList is a Progressive Web App (PWA), we use a technology called **Trusted Web Activity (TWA)** to wrap it for the Play Store.

### Step 1: Use PWABuilder (Easiest Method)
1.  Go to [PWABuilder.com](https://www.pwabuilder.com).
2.  Enter your live app URL (from Phase 1).
3.  Click **Start**.
4.  It will score your PWA. Since we added the manifest and service worker, you should get a high score!
5.  Click **Package for Stores**.
6.  Select **Android** (Google Play).
7.  Fill in the details:
    *   **Package ID:** `com.snaplist.app` (or similar unique ID).
    *   **App Name:** SnapList.
    *   **Launcher Icon:** Upload your icon if needed.
8.  Click **Generate**.
9.  Download the **Signed APK/AAB** file.

### Step 2: Google Play Console
1.  Sign up for a [Google Play Developer Account](https://play.google.com/console) ($25 one-time fee).
2.  Click **Create App**.
3.  Fill in the store listing details (Title, Description, Screenshots).
    *   *Tip: Use the screenshots you generated in the app!*
4.  Go to **Production** -> **Create new release**.
5.  Upload the `.aab` file you downloaded from PWABuilder.
6.  Complete the Content Rating and Privacy Policy sections.
    *   *Note: You'll need a simple privacy policy URL. You can generate a free one online.*

### Step 3: Digital Asset Links (Verification)
Google needs to know you own the website.
1.  In the Play Console, look for **App Integrity** or **Setup** -> **App signing**.
2.  Copy the **SHA-256 certificate fingerprint**.
3.  Go back to PWABuilder (or use a generator tool) to create an `assetlinks.json` file using that fingerprint.
4.  Upload this file to your website at: `https://your-domain.com/.well-known/assetlinks.json`.
5.  Once uploaded, Google will verify your app, and the address bar will disappear in the Android app (making it look native!).

## Phase 3: Marketing
*   **Screenshots:** Take screenshots of the "AI Studio" and "Competitor Spy" features.
*   **Keywords:** Use terms like "eBay Listing Tool", "Reseller App", "Poshmark Bot".

Good luck with the launch! 🚀
