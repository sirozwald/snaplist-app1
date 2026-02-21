# How to Upload to GitHub

This guide will walk you through uploading your project to GitHub so you can deploy it.

## Prerequisites

1.  **Git Installed:** Make sure you have Git installed on your computer.
    -   [Download Git](https://git-scm.com/downloads)
2.  **GitHub Account:** You need a GitHub account.
    -   [Sign up for GitHub](https://github.com/join)

## Step-by-Step Instructions

### 1. Create a New Repository on GitHub

1.  Go to [github.com/new](https://github.com/new).
2.  **Repository name:** Enter a name (e.g., `snaplist-app`).
3.  **Public/Private:** Choose "Public" (easier for free hosting) or "Private".
4.  **Initialize this repository with:** Leave all checkboxes **unchecked** (no README, no .gitignore, no license). We already have these files locally.
5.  Click **Create repository**.

### 2. Prepare Your Local Project

1.  **Unzip the folder** you downloaded from the app.
2.  Open your terminal (Command Prompt on Windows, Terminal on Mac/Linux).
3.  Navigate to the unzipped folder:
    ```bash
    cd path/to/unzipped/folder
    ```

### 3. Initialize Git and Push

Run the following commands in your terminal, one by one:

1.  **Initialize Git:**
    ```bash
    git init
    ```

2.  **Add all files:**
    ```bash
    git add .
    ```

3.  **Commit the files:**
    ```bash
    git commit -m "Initial commit"
    ```

4.  **Link to your GitHub repository:**
    *(Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual details. You can copy this line from the GitHub page you just created)*
    ```bash
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    ```

5.  **Push the code:**
    ```bash
    git push -u origin main
    ```
    *(If `main` doesn't work, try `git push -u origin master`)*

### 4. Done!

Refresh your GitHub repository page. You should now see all your code files listed there.

## Next Steps: Deploying

Now that your code is on GitHub, you can easily deploy it to Render:

1.  Go to [dashboard.render.com](https://dashboard.render.com).
2.  Click **New +** -> **Web Service**.
3.  Connect your GitHub account and select your new repository.
4.  Render will automatically detect the configuration. Click **Create Web Service**.
