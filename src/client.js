// client.js
import { Models } from "./models.js";

export class CaimexError extends Error {
    constructor(message, { status, details, body } = {}) {
        super(message);
        this.name = "CaimexError";
        this.status = status;
        this.details = details;
        this.body = body;
    }
}

export class Caimex {
    constructor(apiKey, { baseURL = "https://api.caimex.ai/v1", timeout = 60000, fetch: fetchImpl } = {}) {
        if (!apiKey) throw new CaimexError("apiKey is required");
        this.apiKey = apiKey;
        this.baseURL = baseURL.replace(/\/+$/, "");
        this.timeout = timeout;
        this._fetchImpl = fetchImpl || globalThis.fetch;
        if (typeof this._fetchImpl !== "function") throw new Error("No fetch available");
        this.models = new Models(this);
    }

    async _fetch(path, { method = "POST", body, headers = {}, query, timeout = this.timeout, signal } = {}) {
        const url = new URL(this.baseURL + (path.startsWith("/") ? path : "/" + path));
        if (query) for (const [k, v] of Object.entries(query)) {
            if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
        }

        const controller = new AbortController();
        const timer = timeout ? setTimeout(() => controller.abort(), timeout) : null;
        const onAbort = () => controller.abort();
        if (signal) {
            if (signal.aborted) controller.abort();
            else signal.addEventListener("abort", onAbort, { once: true });
        }

        const isBodyless = method === "GET" || method === "HEAD";
        const payload = body === undefined ? undefined
            : typeof body === "string" ? body : JSON.stringify(body);

        let res;
        try {
            res = await this._fetchImpl(url.toString(), {
                method,
                headers: {
                    Authorization: `Bearer ${this.apiKey}`,
                    ...(payload !== undefined ? {"Content-Type": "application/json"} : {}),
                    Accept: "application/json",
                    ...headers
                },
                ...(payload !== undefined && !isBodyless ? { body: payload } : {}),
                signal: controller.signal
            });
        } catch (err) {
            if (err.name === "AbortError") throw new CaimexError(`Request to ${path} timed out after ${timeout}ms`, { details: "timeout" });
            throw new CaimexError(`Network error on ${path}: ${err.message}`, { details: err.message });
        } finally {
            if (timer) clearTimeout(timer);
            if (signal) signal.removeEventListener("abort", onAbort);
        }

        const raw = await res.text();

        if (!res.ok) {
            let parsed; try { parsed = raw ? JSON.parse(raw) : null; } catch { parsed = null; }
            const detail = parsed?.error?.message || parsed?.message || raw.slice(0, 500) || res.statusText;
            throw new CaimexError(`Caimex Error ${res.status}: ${detail}`, { status: res.status, details: detail, body: parsed ?? raw });
        }

        if (!raw) return null;
        try { return JSON.parse(raw); }
        catch { throw new CaimexError(`Invalid JSON from ${path}`, { body: raw.slice(0, 500) }); }
    }
}