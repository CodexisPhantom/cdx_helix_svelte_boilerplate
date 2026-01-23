import { IS_ENV_BROWSER } from "$stores/nui";
import type { DebugEvent } from "$types/nui";
import { get } from "svelte/store";

const isBrower = get(IS_ENV_BROWSER);
export const debugEvent = <P>(events: DebugEvent<P>[], timer = 1000): void => {
    if (isBrower) {
        for (const event of events) {
            setTimeout(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            name: event.name,
                            args: [event.data],
                        },
                    }),
                );
            }, timer);
        }
    }
};
