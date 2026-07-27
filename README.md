# Automated CI/CD Pipeline

A simple, automated CI/CD pipeline built with **Node.js**, **Jest**, **Docker**, and **GitHub Actions**.

---

## 🔄 How It Works

```text
[ Developer Push ] 
       │
       ▼
1. Run Unit Tests (Jest)
       │  (Fails? Stop pipeline)
       ▼
2. Build & Push Docker Image (Docker Hub)
       │
       ▼
3. Trigger Deployment

```

---

## Tech Stack

* **Language:** Node.js / Express
* **Testing:** Jest & Supertest
* **Containerization:** Docker
* **Automation:** GitHub Actions

---

## Getting Started

### Local Setup

1. **Install dependencies:**
```bash
npm install

```


2. **Run tests locally:**
```bash
npm test

```


3. **Start the app:**
```bash
npm start

```



---

## CI/CD Workflow Setup

To connect GitHub Actions to Docker Hub:

1. Add your secrets in GitHub: **Settings ➔ Secrets and variables ➔ Actions**.
2. Add the following secrets:
* `DOCKERHUB_USERNAME`: Your Docker Hub username.
* `DOCKERHUB_TOKEN`: Your Docker Hub personal access token.


3. Push changes to the `dev` or `main` branch to trigger the pipeline automatically!

```

```