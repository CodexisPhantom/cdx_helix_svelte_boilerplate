import { writable } from "svelte/store";

export const IS_ENV_BROWSER = writable<boolean>(!(window as any).hEvent);