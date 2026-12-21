# Karanam Venugopal — Portfolio

A personal portfolio and resume website for **Karanam Venugopal**, a backend developer focused on Python, FastAPI, PostgreSQL, Redis, Docker, and AI-powered backend applications.

The site features a responsive layout, interactive section navigation, motion effects, project showcases, skills, education, and direct resume and contact actions.

## Highlights

- Responsive portfolio for desktop and mobile
- Interactive orbit-style section navigator
- Smooth scrolling, reveal animations, and cursor effects
- Skills grouped by backend, database, DevOps, and frontend technologies
- Featured project cards with live demos and API documentation links
- Education and contact sections
- Downloadable resume
- Accessible navigation with reduced-motion support

## Featured Projects

### E-Kart

A full-stack e-commerce platform built with Python and React.

- Secure JWT authentication and role-based access
- Idempotent API processing
- Redis caching and rate limiting
- Razorpay payment integration
- Background tasks for transactional emails
- Dockerized deployment

**Live demo:** [e-kart-frontend.pages.dev](https://e-kart-frontend.pages.dev/login)  
**API documentation:** [E-Kart Swagger UI](https://e-kart-backend-qyf8.onrender.com/docs)

### PDF Insight API

A FastAPI RAG service that answers natural-language questions about uploaded PDF documents.

- PDF text extraction and chunking
- HuggingFace embeddings
- ChromaDB vector search
- LangChain and Groq LLM integration
- Pydantic validation and OpenAPI documentation

**Live demo:** [PDF Insight API](https://pdf-insight-api-1.onrender.com)  
**API documentation:** [PDF Insight Swagger UI](https://pdf-insight-api-1.onrender.com/docs)

## Tech Stack

**Application**

- React 19
- JavaScript
- Vite 6
- CSS

**Backend Technologies Featured**

- Python
- FastAPI
- PostgreSQL
- SQLAlchemy
- Redis
- Celery
- MongoDB
- Docker
- JWT
- REST APIs

**AI Technologies Featured**

- LangChain
- ChromaDB
- HuggingFace Embeddings
- Groq API

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm

### Installation

```bash
git clone https://github.com/Venukaranam98/Portfolio.git
cd Portfolio
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
```

The optimized site is generated in `dist/`.

### Preview the Build

```bash
npm run preview
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
Portfolio/
├── public/
│   ├── fonts/                         # Self-hosted portfolio fonts
│   ├── licenses/                      # Font and icon license files
│   └── Karanam_Venugopal_Resume.pdf   # Downloadable resume
├── src/
│   ├── App.jsx                        # Portfolio content and sections
│   ├── logos.js                       # Technology logo imports
│   ├── main.jsx                       # React application entry point
│   ├── motion.js                      # Scroll and motion behavior
│   ├── orbit.js                       # Interactive orbit navigation
│   └── style.css                      # Global styles and responsive layout
├── index.html
├── package.json
├── preview.html
└── vite.config.js
```

## Deployment

Vite builds static assets, so this portfolio can be deployed on services such as GitHub Pages, Cloudflare Pages, Netlify, or Vercel.

Build the project first:

```bash
npm run build
```

Deploy the generated `dist/` directory. Configure the deployment platform to use `dist` as the output directory.

> The resume and font assets in `public/` are copied into the build automatically.

## Contact

- **GitHub:** [github.com/Venukaranam98](https://github.com/Venukaranam98)
- **Email:** [venukaranam98145@gmail.com](mailto:venukaranam98145@gmail.com)
