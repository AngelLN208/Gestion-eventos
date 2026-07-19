const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface ApiResponse<T> {
    success: boolean;
    message?: string;
    data: T;
}

async function request<T>(
    path: string,
    options: RequestInit = {}
): Promise<T> {
    const res = await fetch(`${API_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
        ...options,
    });

    const body: ApiResponse<T> = await res.json();

    if (!res.ok || !body.success) {
        throw new Error(body.message || "Error al comunicarse con la API");
    }

    return body.data;
}

export const api = {
    get: <T>(path: string) => request<T>(path),
    post: <T>(path: string, data: unknown) =>
        request<T>(path, { method: "POST", body: JSON.stringify(data) }),
    put: <T>(path: string, data: unknown) =>
        request<T>(path, { method: "PUT", body: JSON.stringify(data) }),
    delete: <T>(path: string) => request<T>(path, { method: "DELETE" }),
};