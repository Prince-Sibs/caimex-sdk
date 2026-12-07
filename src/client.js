// Import modules
import { Models } from "./models.js"; 

// main caimex class
export class Caimex {
    constructor(apiKey) {
        if (!apiKey) throw new Error("apiKey is required"); // make sure key is provided
        this.apiKey = apiKey;
        this.baseURL = "https://api.caimex.cassava.ai/v1"; // url for AI API
        this.models = new Models(this)
    }

    // internal fetch with better error handling 
    async _fetch(path, options = {}) {
        const res = await fetch(this.baseURL + path, {
            method: options.method || "GET",
            hearders: {
                Authorization: "Bearer " + this.apiKey,
                "Content-Type": "application/json"
            },
            body: options.body
        });
        
        if (!res.ok) throw new Error("Caimex Error " + res.status); // handle error if request was not successful
        
        return res; // return response from caimex
    }
}