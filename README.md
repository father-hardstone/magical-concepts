# Ibrahim's Gallery of Magical Concepts

A React landing page linking to animated visual concepts.

| Route | Concept |
|---|---|
| `/concepts/tourist-destination` | Day and night backgrounds cycling through landmarks |
| `/concepts/tourist-destination-two` | Buckingham Palace with a celestial disk |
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
├── components/  Header and explore menu
├── concepts/    One folder per concept
├── hooks/       Shared hooks
├── pages/       Home and 404
├── App.tsx      Routes
└── main.tsx     Entry point
```

## License

MIT. See [LICENSE](LICENSE).
