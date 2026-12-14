# Playwright Learning

A shared repository for practicing [Playwright](https://playwright.dev/) automation testing. Each member has their own personal folder containing all of their exercises, and everyone contributes their own solutions via pull requests.

## 📁 Repository Structure

Exercises are organized by member, not by date. Every contributor has their **own folder** at the root of the repo (e.g., using their name or GitHub username), and all of their exercises/solutions live inside that folder.

```
playwright_learning/
├── diendoan/
│   └── ...exercise files
├── quyentran/
│   └── ...exercise files
└── README.md
```

> Example: Your name is **diendoan**, so you would create a folder like `diendoan/` at the root of the repo and do all your exercises inside it.

## 🚀 Getting Started

### 1. Prerequisites

- [Node.js](https://nodejs.org/) (v16 or later recommended) installed on your machine.
- [Git](https://git-scm.com/) installed on your machine.
- A [GitHub](https://github.com/) account.

### 2. Install Playwright

You can install Playwright in two ways:

**Option A: Quick install (recommended for a new project)**

```bash
npm init playwright@latest
```

This will walk you through setup (TypeScript/JavaScript, test folder name, GitHub Actions, browsers to install, etc.) and install everything needed.

**Option B: Manual install (if adding to an existing project)**

```bash
npm install -D @playwright/test
npx playwright install
```

`npx playwright install` downloads the required browser binaries (Chromium, Firefox, WebKit).

### 3. Verify the Installation

Run the example test (if generated) to confirm everything works:

```bash
npx playwright test
```

Open the HTML report to see results:

```bash
npx playwright show-report
```

## 🔧 How to Contribute Your Exercises

> ⚠️ **Note:** You do **not** have direct push access to [doandien015/playwright_learning](https://github.com/doandien015/playwright_learning.git). You must **fork** the repository to your own GitHub account and contribute via a Pull Request from your fork.

Follow these steps every time you want to work on an exercise:

### Step 1: Fork the repository

1. Go to [https://github.com/doandien015/playwright_learning](https://github.com/doandien015/playwright_learning).
2. Click the **Fork** button (top-right corner) to create a copy of the repo under your own GitHub account.

### Step 2: Clone your fork

```bash
git clone https://github.com/<your-github-username>/playwright_learning.git
cd playwright_learning
```

### Step 3: Add the original repo as a remote (`upstream`)

This lets you keep your fork up to date with the original repo:

```bash
git remote add upstream https://github.com/doandien015/playwright_learning.git
```

Verify your remotes:

```bash
git remote -v
```

You should see `origin` (your fork) and `upstream` (the original repo).

### Step 4: Sync your fork before starting new work

```bash
git checkout main
git pull upstream main
git push origin main
```

### Step 5: Create your own branch

Use a descriptive branch name, e.g. `<your-name>` or `<your-name>-exercise`:

```bash
git checkout -b quyentran
```

### Step 6: Create your folder

If you don't already have a personal folder in the repo, create one for yourself at the root:

```bash
mkdir quyentran
```

Do your exercises inside `quyentran/`.

### Step 7: Commit your changes

```bash
git add quyentran
git commit -m "Add Quyen's exercise"
```

### Step 8: Push your branch to your fork

```bash
git push origin quyentran
```

### Step 9: Create a Pull Request

1. Go to your fork on GitHub.
2. You'll see a prompt to create a Pull Request (PR) for your recently pushed branch — click **Compare & pull request**.
3. Make sure the PR base repository is `doandien015/playwright_learning` (base: `diendoan`) and the head repository is your fork (compare: `<your-name>`).
4. Fill in a clear title and description of what you did.
5. Submit the PR for review.
6. Once approved, it will be merged into `main` by a maintainer.

## ✅ Contribution Rules

- **Fork, don't clone directly.** Everyone works from their own fork; no one has direct push access to the main repo.
- **One folder per person.** Don't edit other people's folders.
- **Branch per exercise.** Don't commit directly to `main`.
- **Sync your fork regularly** with `upstream` to avoid conflicts (see Step 4 above).
- Keep commits small and descriptive.
- Make sure your code runs (`npx playwright test`) before opening a PR.
- Be respectful in PR reviews and discussions — we're all here to learn! 🎉

## 📚 Useful Playwright Resources

- [Official Documentation](https://playwright.dev/docs/intro)
- [API Reference](https://playwright.dev/docs/api/class-playwright)
- [Playwright GitHub Repo](https://github.com/microsoft/playwright)

Happy testing! 🚀

