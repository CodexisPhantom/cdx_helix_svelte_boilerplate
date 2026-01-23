<script lang="ts">
  import { onMount } from "svelte";
  import { IS_ENV_BROWSER } from "$stores/nui";
  import { debugEvent } from "$lib/events/debugEvent";
  import { sendEvent } from "$lib/events/sendEvent";
  import Visibility from "$lib/components/Visibility.svelte";

  onMount(() => {
    debugEvent(
      [
        {
          name: "nui:open",
          data: { view: "default" },
        },
      ],
      0,
    );
  });
</script>

<main class="w-screen h-screen fixed top-0 left-0 bg-transparent">
  {#if $IS_ENV_BROWSER}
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
          sendEvent("nui:requestClose", {
            view: "default",
          });

          debugEvent(
            [
              {
                name: "nui:close",
                data: { view: "default" },
              },
            ],
            0,
          );
        }}>Close</button
      >
    </div>
  </Visibility>
</main>
