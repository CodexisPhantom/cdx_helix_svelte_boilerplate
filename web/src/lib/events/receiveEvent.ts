import { onDestroy, onMount } from "svelte";
import type { NuiMessage } from "$types/nui";

export function receiveEvent<T = unknown>(
    action: string,
    handler: (data: T) => void,
): void {
    const eventListener = (event: MessageEvent<NuiMessage<T>>) => {
        const { name, args } = event.data;
        if (name === action) {
            handler(args?.[0] as T);
        }
    };

    onMount(() => window.addEventListener("message", eventListener));
    onDestroy(() => window.removeEventListener("message", eventListener));
}