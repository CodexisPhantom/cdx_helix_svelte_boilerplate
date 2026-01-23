import type { NuiMessage } from "$types/nui";

export function tempReceiveEvent<T = unknown>(
    action: string,
    handler: (data: T) => void,
): { removeListener: () => void } {
    const eventListener = (event: MessageEvent<NuiMessage<T>>) => {
        const { name, args } = event.data;
        name === action && handler(args?.[0] as T);
    };

    function removeListener() {
        window.removeEventListener("message", eventListener);
    }

    window.addEventListener("message", eventListener);
    return { removeListener };
}