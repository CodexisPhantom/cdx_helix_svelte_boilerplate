# CDX Helix Svelte Boilerplate

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Svelte](https://img.shields.io/badge/Svelte-5.0-FF3E00?logo=svelte)](https://svelte.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

A premium, production-ready boilerplate for building **Helix/FiveM** NUI interfaces with **Svelte 5**, **TypeScript**, and **Tailwind CSS 4**.

## ✨ Features

- **🚀 Modern Frontend**: Svelte 5 (Runes), TypeScript, and Tailwind CSS 4.
- **⚡ High Performance**: Powered by **Rolldown-based Vite** for ultra-fast builds.
- **🔄 Event System**: Robust bidirectional communication between Lua and JavaScript.
- **👁️ View Management**: Built-in visibility system for handling multiple UI views independently.
- **🧪 Dev Experience**: Full browser development mode with mock events and styling previews.
- **🛠️ Utility Library**: Pre-configured with essential helpers (debounce, throttle, formatting, etc.).
- **🔍 Code Quality**: Consistent formatting and linting via Biome/Ultracite.

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/CodexisPhantom/cdx_helix_svelte_boilerplate.git
cd cdx_helix_svelte_boilerplate/web

# Install dependencies
bun install

# Start development server
bun run dev

# Build for production (outputs to ../build)
bun run build
```

## 📁 Project Structure

```text
cdx_helix_svelte_boilerplate/
├── build/                  # Production build output
├── client/
│   └── Main.lua            # Main Lua entry point
├── web/                    # Frontend source code
│   ├── src/
│   │   ├── lib/
│   │   │   ├── components/ # Reusable UI components
│   │   │   └── events/     # NUI Event wrappers
│   │   ├── stores/         # Svelte state management
│   │   └── types/          # TypeScript definitions
│   └── vite.config.ts      # Vite/Rolldown config
└── package.json            # Resource manifest
```

## 🧩 Core Concepts

### NUI Communication

#### Sending to Lua
```typescript
import { sendEvent } from "$lib/events/sendEvent";

// Sending data to Lua
await sendEvent("nui:submit", { name: "John", age: 25 });

// Requesting a view to close
await sendEvent("nui:requestClose", { view: "default" });
```

#### Receiving from Lua
```typescript
import { receiveEvent } from "$lib/events/receiveEvent";

receiveEvent<string>("nui:notify", (message) => {
  console.log("Received notification:", message);
});
```

### Visibility System

Manage different UI views easily using the `<Visibility />` component.

#### In Svelte
```svelte
<script lang="ts">
  import Visibility from "$lib/components/Visibility.svelte";
</script>

<Visibility view="default">
  <h1>Main Menu</h1>
</Visibility>

<Visibility view="inventory">
  <h1>Inventory</h1>
</Visibility>
```

#### In Lua
```lua
-- Open a specific view
UI:SendEvent("nui:open", { view = "inventory" })

-- Close a specific view
UI:SendEvent("nui:close", { view = "inventory" })
```

#### Handling JS Events in Lua

```lua
UI:RegisterEventHandler("nui:submitForm", function(eventData, callback)
    print("Received name: " .. eventData.data.name)
    
    -- Optional: Send data back to the JS promise
    callback({ success = true })
end)
```
```

### Browser Development

Test your UI directly in the browser with `debugEvent` to simulate game messages:

```typescript
import { debugEvent } from "$lib/events/debugEvent";

onMount(() => {
  debugEvent([{
    name: "nui:open",
    data: { view: "default" }
  }], 1000);
});
```

## 📚 API Reference

### JavaScript / TypeScript
- `sendEvent<T>(name, data?, mock?)`: Sends event to Lua. Returns a Promise.
- `receiveEvent<T>(name, handler)`: Listens for events from Lua.
- `setViewVisible(view, visible)`: Direct control over view state.
- `isEnvBrowser()`: returns `true` if running in a standard browser.

### Utility Helpers
- `clamp(val, min, max)`
- `formatNumber(val, decimals?)`
- `debounce(func, wait)` / `throttle(func, limit)`
- `copyToClipboard(text)`

## 🤝 Credits

- **Simomagy**: Logic for the event system infrastructure.

---

**Made with ❤️ by [Codexis](https://github.com/CodexisPhantom)**