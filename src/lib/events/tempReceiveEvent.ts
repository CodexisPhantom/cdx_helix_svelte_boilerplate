import type { NuiMessage } from "$types/nui";

export function tempReceiveEvent<T = unknown>(
    action: string,
    handler: (data: T) => void,
): { removeListener: () => void } {
    const eventListener = (event: MessageEvent<NuiMessage<T>>) => {
        const { action: eventAction, data } = event.data;
        eventAction === action && handler(data);
    };

    function removeListener() {
        window.removeEventListener("message", eventListener);
    }

    window.addEventListener("message", eventListener);
    return { removeListener };
}