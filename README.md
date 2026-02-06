# In-Store Preview MVP

Preview digital signage campaigns in a 3D fast-food store environment.

## What it does

Renders a simple 3D store with 2-3 screens showing real campaign content (images/videos) from a CMS. Lets designers answer: *"Does this content work when seen by a customer inside the store?"*

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:5173/preview/demo` in your browser.

The `demo` campaign uses mock data. To use a real CMS, update `src/api/campaignLoader.ts` to fetch from `/preview/{campaignId}`.

## Controls

- **Camera** — switch between 3 fixed viewpoints (entrance, queue, counter)
- **Play / Pause** — controls all video playback globally
- **Reload** — re-mounts the entire 3D scene

## Project structure

```
src/
  api/           Campaign data loader (fetch + mock)
  camera/        Fixed viewpoints + smooth camera transitions
  controls/      Play/pause/reload UI overlay
  hooks/         useCampaign hook
  screens/       Video and image texture components
  store/         3D store template + screen slots
  types/         Shared TypeScript types
  App.tsx        Main scene component
  main.tsx       Entry point with routing
```

## CMS integration

The app expects a campaign payload at `GET /preview/{campaignId}`:

```json
{
  "screens": [
    { "id": "screen-1", "type": "video", "url": "https://..." },
    { "id": "screen-2", "type": "image", "url": "https://..." }
  ]
}
```

Screen IDs map to physical slot positions in the store template.

## Stack

- React + TypeScript
- Three.js via React Three Fiber
- Vite
