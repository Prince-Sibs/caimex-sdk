# caimex-ai - JS SDK for CAIMEX

- This is an official SDK for CAIMEX, a platform with 100+ AI models in one place

> For more datils on models, pricing, rate limiting and CAIMEX API Kys, see the official CAIMEX docs

## Installation

```bash
npm install caimex-ai
```

## Quick Start

- Get your API ket from [caimex.ai](caimex.ai) / Econet AI / Cassava. For more details, see CAIMEX docs

```js
import { Caimex } from 'caimex-ai'

const ai = new Caimex("YOUR_CAIMEX_API_KEY")
```

## 1. Generate Content

```js
const res = ai.models.generateContent({
    model: "gemini-2.5-flash",
    messages: [{ role: "user", contents: "Hello!" }] // messages: "Hello!"
})

console.log(res)
```

> Note: `messages` can be a string if no history is prioritized

## For More details

- For official CAIMEX docs - model list, API Keys, pricing, baseURl, rate limits, data residency and integration - see the official XAIMEX docs from Econet AI
- This SDK follows Google GenAI SDK pattern for familiarity

## License

MIT

---
