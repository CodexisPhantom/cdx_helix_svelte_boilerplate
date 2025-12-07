/// <reference types="vite/client" />

declare function hEvent(eventName: string, data?: unknown, callback?: (response: any) => void): void;

interface Window {
    hEvent: typeof hEvent;
}