# Static Calculator App

A simple, lightweight static web calculator built with HTML, CSS, and JavaScript.

## Features
- Basic arithmetic operations: Addition, Subtraction, Multiplication, Division.
- Standard operator precedence handling.
- Clear and Delete functionality.
- Floating-point accuracy.
- Responsive design.

## Deployment

### How to Deploy to GitHub Pages

This project is configured to be automatically deployed to GitHub Pages using GitHub Actions.

1.  **Push to GitHub**: Push this code to a repository on GitHub.
2.  **Enable GitHub Pages**:
    - Go to your repository settings on GitHub.
    - Click on **Pages** in the sidebar.
    - Under **Build and deployment** > **Source**, select **GitHub Actions**.
3.  **Deploy**: The workflow in `.github/workflows/deploy.yml` will automatically trigger whenever you push to the `main` branch.

### How to Deploy to Render

Render is another great platform for hosting static sites for free. Follow these steps:

1.  **Push to GitHub/GitLab/Bitbucket**: Ensure this code is in a repository on one of these platforms.
2.  **Create a New Static Site on Render**:
    - Log in to your [Render dashboard](https://dashboard.render.com/).
    - Click **New** > **Static Site**.
    - Connect your repository.
3.  **Configure Build Settings**:
    - **Name**: Choose a name for your project (e.g., `my-calculator-app`).
    - **Build Command**: Leave this empty (since it's a static app without a build step).
    - **Publish Directory**: `.` (or leave it as the root directory).
4.  **Deploy**: Click **Create Static Site**. Render will automatically deploy your site and provide a URL.

## Local Development
To run this project locally:
1.  Open `index.html` in your web browser.
2.  Alternatively, use a local server like `http-server` or VS Code's "Live Server" extension.

```bash
# Example using Python's built-in server
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.
