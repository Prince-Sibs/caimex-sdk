/**
 * Test file for features to built through out
 */

// import caimex
import { Caimex } from "./src/client.js";


// initialize the SDK
const ai = new Caimex("sk-or-1609063b0b8962bd765d9419f5a62f632dda066563bcf03b");

// verify client loads
console.log(ai.baseURL)
console.log(!!ai.models)
console.log(typeof ai.models.generateContent)

// generate response
const res = await ai.models.generateContent({
    model: "deepseek-v4-flash",
    messages: "hello!" // messages: [{role: "user", contents: "Hello!"}]
});

// print res
console.log(res)