export interface NuiMessage<T = unknown> {
    action: string;
    data: T;
}