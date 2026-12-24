# Meridian

Design studies about places and time, built as a React site.

| Route | Concept |
|---|---|
| `/concepts/waypoint` | Travel website for eight landmarks, with a trip planner |
| `/concepts/rome` | Destination website for Rome |
| `/concepts/celestial-sky-complication` | Watch-style sky simulation with time controls |

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS 3, Ant Design, GSAP and SunCalc.

## Getting Started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

| Script | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```
public/          Images, favicon and manifest
src/
├── components/  Shared site header
├── concepts/    One folder per concept
├── hooks/       Shared hooks
├── pages/       Home and 404
├── App.tsx      Routes
└── main.tsx     Entry point
```

## License

MIT. See [LICENSE](LICENSE).
