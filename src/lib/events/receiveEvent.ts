import { onDestroy, onMount } from "svelte";
import type { NuiMessage } from "$types/nui";

export function receiveEvent<T = unknown>(
    action: string,
    handler: (data: T) => void,
): void {
    const eventListener = (event: MessageEvent<NuiMessage<T>>) => {
        const { action: eventAction, data } = event.data;
        eventAction === action && handler(data);
    };

    onMount(() => window.addEventListener("message", eventListener));
    onDestroy(() => window.removeEventListener("message", eventListener));
}