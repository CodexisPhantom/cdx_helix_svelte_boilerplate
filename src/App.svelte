<script lang="ts">
  import { onMount } from "svelte";
  import "./app.css";
  import Visibility from "$lib/components/Visibility.svelte";
  import { debugEvent } from "$lib/events/debugEvent";
  import { sendEvent } from "$lib/events/sendEvent";
  import { isEnvBrowser } from "$lib/utils";

  onMount(() => {
    debugEvent(
      [
        {
          action: "nui:open",
          data: "default",
        },
      ],
      0,
    );
  });
</script>

<main class="w-screen h-screen fixed top-0 left-0 bg-transparent">
  {#if isEnvBrowser()}
    <img
      src="/background.png"
      alt="Background"
      class="absolute w-full h-full object-cover -z-10"
    />
  {/if}

  <Visibility view="default">
    <div class="w-full h-full flex flex-col items-center justify-center">
      <h1 class="text-3xl">Hello, Svelte!</h1>
      <button
        class="m-2 p-2 bg-red-500 text-white rounded cursor-pointer"
        onclick={() => {
          sendEvent("nui:requestClose", "default");
          debugEvent(
            [
              {
                action: "nui:close",
                data: "default",
              },
            ],
            0,
          );
        }}>Close</button
      >
    </div>
  </Visibility>
</main>
