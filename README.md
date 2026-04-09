# FuelPredict AI

A modern mobile AI-powered motorcycle fuel prediction app that helps users estimate fuel consumption and costs for motorcycle trips in the Philippines.

## Features

- **Motorcycle Selection**: Choose from popular models (Honda Click, Yamaha NMAX, various CC options) or add custom motorcycles
- **Smart Destination Search**: Search and select destinations with popular Manila locations
- **Interactive Map View**: View predictions on an interactive map powered by Leaflet
- **Fuel Predictions**: See fuel consumption (liters), costs (₱), distance, and travel time
- **Trip History**: Save and review past trip predictions
- **Fuel Stations**: Find nearby fuel stations
- **Motorcycle Comparison**: Compare fuel efficiency across different models
- **Fuel Saving Tips**: Get helpful tips to save fuel
- **Settings**: Customize fuel prices and average speed

## Tech Stack

- **React 18.3** with TypeScript
- **Vite** for fast development and building
- **React Router 7** for navigation
- **Tailwind CSS v4** for styling
- **Leaflet** for interactive maps
- **Motion** (Framer Motion) for animations
- **Lucide React** for icons
- **Radix UI** for accessible components

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- pnpm (recommended) or npm

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fuelpredict-ai
```

2. Install dependencies:
```bash
pnpm install
# or
npm install
```

3. Start the development server:
```bash
pnpm dev
# or
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
pnpm build
# or
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

```bash
pnpm preview
# or
npm run preview
```

## Project Structure

```
src/
├── app/
│   ├── components/        # Reusable components
│   │   ├── bottom-nav.tsx
│   │   ├── motorcycle-selector.tsx
│   │   ├── destination-search.tsx
│   │   ├── map-view.tsx
│   │   └── ui/           # UI components (buttons, dialogs, etc.)
│   ├── pages/            # Page components
│   │   ├── home.tsx
│   │   ├── history.tsx
│   │   ├── stations.tsx
│   │   ├── compare.tsx
│   │   ├── tips.tsx
│   │   ├── settings.tsx
│   │   ├── login.tsx
│   │   └── signup.tsx
│   ├── routes.ts         # Route configuration
│   ├── root.tsx          # Root layout with shared state
│   └── App.tsx           # Main app component
├── styles/               # Global styles
│   ├── fonts.css
│   ├── theme.css
│   └── app.css
└── main.tsx             # Application entry point
```

## Development Mode

The app currently runs in **Development Mode** with UI-only authentication. The login and signup pages will navigate to the home page without actual authentication.

To implement real authentication, you can integrate services like:
- Supabase
- Firebase Auth
- Auth0
- Custom backend API

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
