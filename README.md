# MyProject

## Playwright Page Title Extractor

This project contains a Playwright script to navigate to a webpage and extract its title.

### Files

- `extract-title.js` - Playwright script that navigates to https://www.haventech.guru and extracts the page title

### Usage

**Prerequisites:**

1. Node.js (v14 or higher)
2. Install dependencies: `npm install`
3. Install Playwright browsers: `npx playwright install chromium`

**Running the Script:**

```bash
node extract-title.js
```

### How It Works

The script:
1. Launches a headless Chromium browser using Playwright
2. Navigates to https://www.haventech.guru
3. Extracts the page title using `page.title()`
4. Displays the title in the console
5. Closes the browser

### Note

This script requires network access to the target website. In sandboxed environments with proxy restrictions, run this locally or in an environment with appropriate network permissions.