import { IS_ENV_BROWSER } from "$stores/nui";
import { get } from "svelte/store";

const isBrowser = get(IS_ENV_BROWSER);
export async function sendEvent<T = unknown>(
    eventName: string,
    data?: unknown,
    mock?: T
): Promise<T> {
    if (isBrowser && mock) return mock;
    return new Promise((resolve) => {
        const hEvent = (window as any).hEvent;
        if (hEvent) {
            hEvent(eventName, data, (result: T) => {
                resolve(result);
            });
        } else {
            resolve(mock as T);
        }
    });
}