import { writable, derived } from "svelte/store";

type VisibilityState = Record<string, boolean>;

export function setViewVisible(view: string, visible: boolean): void {
    visibility.update((state) => ({
        ...state,
        [view]: visible,
    }));
}

export function isViewVisible(view: string) {
    return derived(visibility, ($visibility) => $visibility[view] ?? false);
}

export const visibility = writable<VisibilityState>({});