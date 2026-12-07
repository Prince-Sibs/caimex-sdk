export class Caimex {
    constructor(apiKey) {
        if (!apiKey) throw new Error("apiKey is required")
        this.apiKey = apiKey
        this.baseURL = "https://api.caimex.cassava.ai/v1"
    }
}