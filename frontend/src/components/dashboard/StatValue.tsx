type StatValueProps = {
    value: number | string | null;
    error?: string | null;
    loading?: boolean;
    formatter?: (value: number) => string;
};

export function StatValue({
    value,
    error,
    loading,
    formatter,
}: StatValueProps) {
    if (error) {
        return <span>Não foi possível carregar os dados.</span>;
    }

    if (loading || value === null) {
        return <span>Carregando...</span>;
    }

    if (typeof value === "number" && formatter) {
        return <span>{formatter(value)}</span>;
    }

    return <span>{value}</span>;
}
