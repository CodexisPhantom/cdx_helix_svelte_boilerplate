import type { NuiMessage } from "$types/nui";
import { isEnvBrowser } from "../utils";

export const debugEvent = <P>(events: NuiMessage<P>[], timer = 1000): void => {
    if (isEnvBrowser()) {
        for (const event of events) {
            setTimeout(() => {
                window.dispatchEvent(
                    new MessageEvent("message", {
                        data: {
                            action: event.action,
                            data: event.data,
                        },
                    }),
                );
            }, timer);
        }
    }
};
