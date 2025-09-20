const apiUrl = "https://hack2025-983756022176.us-central1.run.app"

export const getHistory = async () => {
    const response = await fetch(`${apiUrl}/history`)
    return await response.json()
}


export interface HistoryItem {
        "id": number,
        "created_at": string,
        "file": string,
        "is_spam": boolean,
        "user_id": number
}