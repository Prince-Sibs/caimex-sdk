import { CaimexError } from "./client.js";

export class Models {
    constructor(client) {
        if (!client) throw new CaimexError("Models requires a Caimex client");
        this.client = client;
    }

    // Normalize string, single turn, or array of turns into OpenAI chat `messages` format.
    static normalizeMessages(input) {
        if (input == null) return null;

        if (typeof input === "string") {
            return [{ role: "user", content: input }];
        }

        const turns = Array.isArray(input) ? input : [input];
        if (turns.length === 0) return [];

        return turns.map((turn) => {
            if (typeof turn === "string") {
                return { role: "user", content: turn };
            }
            if (!turn || typeof turn !== "object" || Array.isArray(turn)) {
                throw new CaimexError("Each message turn must be an object or a string");
            }
            if (turn.content !== undefined) {
                return {
                    ...turn,
                    role: turn.role === "model" ? "assistant" : turn.role || "user"
                };
            }
            // Optional tolerance for legacy Gemini-shaped { role, parts } turns
            if (Array.isArray(turn.parts)) {
                return {
                    role: turn.role === "model" ? "assistant" : turn.role || "user",
                    content: turn.parts.map((p) => p?.text ?? "").join("")
                };
            }
            throw new CaimexError("Message turn needs `content`");
        });
    }

    static extractResult(data) {
        const choice = data?.choices?.[0];
        if (choice) {
            return {
                text: choice.message?.content ?? "",
                toolCalls: choice.message?.tool_calls ?? null,
                finishReason: choice.finish_reason ?? null,
                usage: data.usage ?? null,
                raw: data
            };
        }

        throw new CaimexError("Caimex response contained no choices", { body: data });
    }

    // OpenAI-compatible options (temperature, max_tokens, response_format, tools, ...)
    // are passed straight through in the request body.
    async generateContent({ model, messages, contents, ...options } = {}) {
        if (!model) throw new CaimexError("model is required");
        if (options.stream) {
            throw new CaimexError("Streaming is not supported in generateContent");
        }

        const normalized = Models.normalizeMessages(messages ?? contents);
        if (!normalized || normalized.length === 0) {
            throw new CaimexError("messages is required (a string, a message object, or an array of messages)");
        }

        const data = await this.client._fetch("/chat/completions", {
            method: "POST",
            body: { model, messages: normalized, ...options }
        });

        return Models.extractResult(data);
    }
}