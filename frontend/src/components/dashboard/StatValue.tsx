type StatValueProps = {
    value: number | string | null;
    error?: string | null;
    formatter?: (value: number) => string;
};

export function StatValue({
    value,
    error,
    formatter,
}: StatValueProps) {
    if (error) {
        return <span>Não foi possível carregar os dados.</span>;
    }

    if (value === null) {
        return <span>Carregando...</span>;
    }

    if (typeof value === "number" && formatter) {
        return <span>{formatter(value)}</span>;
    }

    return <span>{value}</span>;
}
