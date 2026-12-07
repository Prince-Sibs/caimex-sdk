export class Caimex {
    constructor(apiKey) {
        if (!apiKey) throw new Error("apiKey is required")
            this.apiKey = apiKey
    }
}