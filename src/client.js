export class Caimex {
    constructor(apiKey) {
        if (!apiKey) throw new Error("apiKey is required");
        this.apiKey = apiKey;
        this.baseURL = "https://api.caimex.cassava.ai/v1";
    }

    async _fetch(path, options = {}) {
        const res = fetch(this.baseURL + path, {
            method: options.method || "GET",
            hearders: {
                Authorization: "Bearer " + this.apiKey,
                "Content-Type": "application/json"
            },
            body: options.body
        });
        if (!res.ok) throw new Error("Caimex Error " + res.status);
        return res;
    }
}