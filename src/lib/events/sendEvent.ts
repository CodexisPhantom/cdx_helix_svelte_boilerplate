import { isEnvBrowser } from "../utils";

export async function sendEvent<T = unknown>(
    eventName: string,
    data?: unknown,
    mock?: T
): Promise<T> {
    if (isEnvBrowser() && mock) return mock;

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