/**
 * Test file for features to built through out
 */

// import caimex
import { Caimex } from "./src/client.js";


// initialize the SDK
const ai = new Caimex("my-caimex-api-key");

// verify client loads
console.log(ai.baseURL)
console.log(!!ai.models)
console.log(typeof ai.models.generateContent)

// generate response
const res = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    messages: "hello!" // messages: [{role: "user", contents: "Hello!"}]
});

// print res
console.log(res)