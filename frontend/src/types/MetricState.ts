export type MetricState<T> = {
    value: T | null;
    error: string | null;
    loading: boolean;
};