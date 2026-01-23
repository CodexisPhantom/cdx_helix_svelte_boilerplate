<script lang="ts">
  import type { Snippet } from "svelte";
  import { isViewVisible, setViewVisible } from "$stores/visibility";
  import { receiveEvent } from "../events/receiveEvent";
  import { sendEvent } from "../events/sendEvent";

  let { children, view = "default" } = $props<{
    children: Snippet;
    view?: string;
  }>();

  const visible = $derived(isViewVisible(view));

  $effect(() => {
    const handleKeydown = (e: KeyboardEvent) => {
      if ($visible && (e.key === "Escape" || e.key === "Backspace")) {
        sendEvent("nui:requestClose", {
          view,
        });
      }
    };

    document.addEventListener("keydown", handleKeydown);

    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  });

  receiveEvent<string | { view?: string }>("nui:open", (data) => {
    const targetView =
      typeof data === "string" ? data : (data?.view ?? "default");
    if (targetView === view) {
      setViewVisible(view, true);
    }
  });

  receiveEvent<string | { view?: string }>("nui:close", (data) => {
    const targetView =
      typeof data === "string" ? data : (data?.view ?? "default");
    if (targetView === view) {
      setViewVisible(view, false);
    }
  });
</script>

{#if $visible}
  {@render children()}
{/if}
