
const apiUrl = "https://hack2025-983756022176.us-central1.run.app"


export const getPrompt = async () => {
    const response = await fetch(`${apiUrl}/prompt`)
    return  await response.json()
}

export interface IPrompt {
    id: number,
    created_at: string,
    coupons: boolean,
    Feedback: boolean,
    Newsletters: boolean,
    exclusions: string
}


export const putPrompt = async (coupons: boolean, feedback: boolean, newsletters: boolean, exclusions: string)  => {
    const payload = {
        id: 123,
        "coupons": coupons,
        "Feedback": feedback,
        "Newsletters": newsletters,
        "exclusions": exclusions
    }
    const response = await fetch(`${apiUrl}/prompt`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
    })
    return response
}