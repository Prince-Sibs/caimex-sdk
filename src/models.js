// models class
export class Models {
    constructor(client) {
        this.client = client
    }

    async generateContent({ model, messages } = {}) {

        // ensure required format
        if (typeof messages == "string") {
            messages = [
                { role: "user", contents: messages }
            ];
        };

        // make request to caimex
        const res = await this.client._fetch("/chat/completions", {
            method: "POST",
            body: JSON.stringify({
                model: model,
                messages
            })
        });

        const data = await res.json()

        return {
            text: data.choices[0].message.content // return message from caimex
        };
    }
}