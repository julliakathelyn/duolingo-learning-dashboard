
const API_URL = "http://localhost:8080/api/duolingo";

export async function fetchApi<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${API_URL}${endpoint}`);

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Erro ao comunicar com a API.");
    }

    return data;
}
