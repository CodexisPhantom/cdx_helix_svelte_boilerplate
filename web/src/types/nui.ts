export interface NuiMessage<T = unknown> {
    name: string;
    args: T[];
}

export interface DebugEvent<T = unknown> {
    name: string;
    data: T;
}