# CDX Helix Svelte Boilerplate

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Svelte](https://img.shields.io/badge/Svelte-5.43-FF3E00?logo=svelte)](https://svelte.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)

A modern, production-ready boilerplate for building Helix/FiveM NUI interfaces with Svelte 5, TypeScript, and Tailwind CSS. Features a complete event system, multi-view management, and browser development mode for rapid iteration.

## ✨ Features

- **🚀 Modern Stack**: Svelte 5 with runes, TypeScript, Tailwind CSS 4, and Vite (Rolldown)
- **🔄 NUI Communication**: Complete event system for bidirectional Lua ↔ JavaScript communication
- **👁️ Multi-View Management**: Built-in visibility system supporting multiple independent views
- **🧪 Browser Development**: Test and develop outside the game with mock data
- **🎨 Styling Ready**: Tailwind CSS 4 with PostCSS and modern utilities
- **📦 Path Aliases**: Clean imports with `$lib`, `$types`, and `$stores`
- **🛠️ Utility Functions**: Pre-built helpers (debounce, throttle, clamp, formatting, etc.)
- **⚡ Fast Builds**: Rolldown-powered Vite for lightning-fast development and production builds
- **🔍 Code Quality**: Biome (via Ultracite) for consistent formatting and linting

## 📋 Prerequisites

- [Bun](https://bun.sh/) (recommended) or [Node.js](https://nodejs.org/) 18+
- Basic knowledge of Svelte and TypeScript
- Helix/FiveM development environment (for production use)

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/CodexisPhantom/cdx_helix_svelte_boilerplate.git
cd cdx_helix_svelte_boilerplate

# Install dependencies
bun install

# Start development server
bun run dev

# Build for production
bun run build

# Build with watch mode (auto-rebuild on changes)
bun run watch
```

Open your browser to `http://localhost:5173` to see the interface running in development mode.

## 📁 Project Structure

```
cdx_helix_svelte_boilerplate/
├── public/                 # Static assets
├── src/
│   ├── lib/
│   │   ├── components/     # Reusable Svelte components
│   │   │   └── Visibility.svelte   # View visibility wrapper
│   │   ├── events/         # NUI event handling
│   │   │   ├── sendEvent.ts        # Send events to Lua
│   │   │   ├── receiveEvent.ts     # Receive events from Lua
│   │   │   └── debugEvent.ts       # Browser testing utilities
│   │   └── utils.ts        # Utility functions
│   ├── stores/             # Svelte stores
│   │   └── visibility.ts   # Visibility state management
│   ├── types/              # TypeScript definitions
│   │   └── nui.ts          # NUI message types
│   ├── App.svelte          # Main application component
│   ├── app.css             # Global styles & Tailwind imports
│   └── main.ts             # Application entry point
├── vite.config.ts          # Vite configuration
├── svelte.config.js        # Svelte configuration
├── tsconfig.json           # TypeScript configuration
├── biome.jsonc             # Biome/Ultracite config
└── package.json
```

## 🧩 Core Concepts

### NUI Communication System

The boilerplate provides a robust event system for communication between your Svelte UI and Helix/FiveM Lua scripts.

#### Sending Events to Lua

```typescript
import { sendEvent } from "$lib/events/sendEvent";

// Simple event
await sendEvent("nui:requestClose", "default");

// Event with data
await sendEvent("nui:submitForm", {
  name: "John Doe",
  amount: 1000
});

// Event with callback data
const result = await sendEvent<{ success: boolean }>("nui:purchase", {
  itemId: 123
});

if (result.success) {
  console.log("Purchase successful!");
}
```

#### Receiving Events from Lua

```typescript
import { receiveEvent } from "$lib/events/receiveEvent";

// Listen for events (automatically manages lifecycle)
receiveEvent<string>("nui:updateStatus", (status) => {
  console.log("Status updated:", status);
});

// Typed event data
interface PlayerData {
  name: string;
  cash: number;
}

receiveEvent<PlayerData>("nui:playerData", (data) => {
  console.log(`Player: ${data.name}, Cash: ${data.cash}`);
});
```

### Visibility Management

The visibility system allows you to manage multiple independent views within your NUI interface.

#### Using the Visibility Component

```svelte
<script lang="ts">
  import Visibility from "$lib/components/Visibility.svelte";
</script>

<!-- Default view -->
<Visibility view="default">
  <div>This content shows when 'default' view is visible</div>
</Visibility>

<!-- Additional views -->
<Visibility view="inventory">
  <div>Inventory UI</div>
</Visibility>

<Visibility view="shop">
  <div>Shop UI</div>
</Visibility>
```

#### Controlling Visibility from Lua

```lua
-- Open a view
SendNUIMessage({
    action = "nui:open",
    data = "inventory"
})

-- Close a view
SendNUIMessage({
    action = "nui:close",
    data = "inventory"
})
```

#### Programmatic Visibility Control

```typescript
import { setViewVisible, isViewVisible } from "$stores/visibility";

// Show a view
setViewVisible("shop", true);

// Hide a view
setViewVisible("shop", false);

// Check if a view is visible (returns a derived store)
const shopVisible = isViewVisible("shop");
console.log($shopVisible); // true or false
```

### Browser Development Mode

Test your UI in the browser without running the game using `debugData`:

```typescript
import { debugData } from "$lib/events/debugEvent";

onMount(() => {
  // Simulate opening the UI after 1 second
  debugData([
    {
      action: "nui:open",
      data: "default",
    },
    {
      action: "nui:playerData",
      data: {
        name: "Test Player",
        cash: 5000
      }
    }
  ], 1000);
});
```

The `isEnvBrowser()` utility detects whether you're running in a browser:

```typescript
import { isEnvBrowser } from "$lib/utils";

if (isEnvBrowser()) {
  // Show background image for development
  // Mock data, debugging features, etc.
}
```

## 📚 API Reference

### Event Functions

#### `sendEvent<T>(eventName: string, data?: unknown, mock?: T): Promise<T>`

Sends an event to Lua and optionally returns a response.

- **eventName**: The event identifier (string)
- **data**: Optional data to send with the event
- **mock**: Mock response data for browser development
- **Returns**: Promise resolving to the response data

#### `receiveEvent<T>(action: string, handler: (data: T) => void): void`

Listens for events from Lua. Automatically manages event listener lifecycle.

- **action**: The event action to listen for
- **handler**: Callback function receiving the event data

#### `debugData<P>(events: NuiMessage<P>[], timer?: number): void`

Simulates NUI events in the browser for testing.

- **events**: Array of NUI messages to dispatch
- **timer**: Delay in milliseconds before dispatching (default: 1000)

### Visibility System

#### `<Visibility view="viewName">`

Svelte component that conditionally renders children based on view visibility.

- **Props**:
  - `view`: The unique identifier for this view (default: "default")
  - `children`: Content to render when visible

#### `setViewVisible(view: string, visible: boolean): void`

Sets the visibility state of a view.

#### `isViewVisible(view: string): Readable<boolean>`

Returns a derived store indicating if a view is visible.

### Utility Functions

#### `isEnvBrowser(): boolean`

Checks if the code is running in a browser (not in the game).

#### `clamp(value: number, min: number, max: number): number`

Constrains a value between min and max.

#### `formatNumber(value: number, decimals?: number): string`

Formats a number with commas and specified decimal places.

#### `debounce<T>(func: T, wait: number): T`

Creates a debounced function that delays execution until after `wait` milliseconds.

#### `throttle<T>(func: T, limit: number): T`

Creates a throttled function that only executes once per `limit` milliseconds.

#### `copyToClipboard(text: string): Promise<boolean>`

Copies text to clipboard, returns success status.

#### `randomRange(min: number, max: number): number`

Generates a random float between min and max.

#### `randomInt(min: number, max: number): number`

Generates a random integer between min and max (inclusive).

## 🎨 Styling

This boilerplate uses Tailwind CSS 4 with the Vite plugin. Add your custom styles in `src/app.css`:

```css
@import "tailwindcss";

/* Your custom styles */
body {
  font-family: 'Your Font', sans-serif;
}
```

Tailwind utilities work out of the box:

```svelte
<div class="flex items-center justify-center w-full h-screen bg-gray-900">
  <button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
    Click Me
  </button>
</div>
```

## 🔧 Configuration

### Path Aliases

Configured in `vite.config.ts`:

- `$lib` → `src/lib`
- `$types` → `src/types`
- `$stores` → `src/stores`

Usage:

```typescript
import { sendEvent } from "$lib/events/sendEvent";
import type { NuiMessage } from "$types/nui";
import { visibility } from "$stores/visibility";
```

### Build Configuration

The project uses Rolldown-powered Vite for optimal performance:

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    outDir: "build",  // Output directory
  },
  base: "./",  // Relative paths for assets
});
```

## 💡 Usage Examples

### Creating a New View

1. Add the view in your component:

```svelte
<Visibility view="settings">
  <div class="settings-panel">
    <h2>Settings</h2>
    <!-- Your settings UI -->
  </div>
</Visibility>
```

2. Open it from Lua:

```lua
ui:SendEvent("nui:updateStats", "settings")
```

### Two-Way Communication Example

**Svelte** (sending data to Lua):

```typescript
import { sendEvent } from "$lib/events/sendEvent";

async function purchaseItem(itemId: number) {
  const response = await sendEvent<{ success: boolean; message: string }>(
    "nui:purchaseItem",
    { itemId }
  );
  
  if (response.success) {
    console.log("Purchase successful!");
  } else {
    console.error(response.message);
  }
}
```

**Lua** (handling the event):

```lua
ui:RegisterEventHandler("nui:purchaseItem", function(eventData, callback)
    print(eventData.data)
    callback({ success = true })
end)
```

### Dynamic Data Updates

**Lua** (sending updates):

```lua
ui:SendEvent("nui:updateStats", {
  health = 75.0,
  armor = 25.0
})
```

**Svelte** (receiving updates):

```svelte
<script lang="ts">
  import { receiveEvent } from "$lib/events/receiveEvent";
  
  let health = $state(100);
  let armor = $state(0);
  
  receiveEvent<{ health: number; armor: number }>("nui:updateStats", (data) => {
    health = data.health;
    armor = data.armor;
  });
</script>

<div>
  <p>Health: {health}</p>
  <p>Armor: {armor}</p>
</div>
```

## 🎯 Best Practices

1. **Use Typed Events**: Always define TypeScript interfaces for your event data
2. **Leverage Stores**: Use Svelte stores for shared state across components
3. **Test in Browser**: Utilize `debugData` for rapid UI development
4. **Keep Components Small**: Break down complex UIs into reusable components
5. **Handle Errors**: Always handle promise rejections from `sendEvent`
6. **Clean Event Listeners**: `receiveEvent` automatically cleans up, but avoid creating listeners in loops
7. **Optimize Renders**: Use `$derived` and `$effect` appropriately with Svelte 5
8. **Use Path Aliases**: Keep imports clean with `$lib`, `$types`, and `$stores`

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🤝 Credits

- [Simomagy](https://github.com/Simomagy) For some parts and logic of the event system.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built for the [Helix](https://github.com/NuttyShrimp/DeGrens) framework
- Powered by [Svelte](https://svelte.dev/), [Vite](https://vitejs.dev/), and [Tailwind CSS](https://tailwindcss.com/)
- Linting by [Ultracite](https://github.com/ultracite/ultracite)

---

**Made with ❤️ by [Codexis](https://github.com/CodexisPhantom)**