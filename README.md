# Static Calculator App

A simple, lightweight static web calculator built with HTML, CSS, and JavaScript.

## Features
- Basic arithmetic operations: Addition, Subtraction, Multiplication, Division.
- Standard operator precedence handling.
- Clear and Delete functionality.
- Floating-point accuracy.
- Responsive design.

## Deployment

This app is designed to be easily deployed to various platforms.

### GitHub Pages (Automated)

The project includes a GitHub Actions workflow that automatically deploys the site to GitHub Pages whenever changes are pushed to the `main` branch.

To enable this:
1. Go to your repository settings on GitHub.
2. Navigate to **Pages** in the sidebar.
3. Under **Build and deployment** > **Source**, select **GitHub Actions**.

Once configured, your site will be available at `https://<your-username>.github.io/Calculator/`.

### Render

Render is another great platform for hosting static sites.

1.  **Create a New Static Site on Render**:
    - Log in to your [Render dashboard](https://dashboard.render.com/).
    - Click **New** > **Static Site**.
    - Connect your repository.
2.  **Configure Build Settings**:
    - **Name**: Choose a name for your project (e.g., `my-calculator-app`).
    - **Build Command**: Leave this empty.
    - **Publish Directory**: `.`
3.  **Deploy**: Click **Create Static Site**.

## Local Development
To run this project locally:
1.  Open `index.html` in your web browser.
2.  Alternatively, use a local server like `http-server` or VS Code's "Live Server" extension.

```bash
# Example using Python's built-in server
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.
