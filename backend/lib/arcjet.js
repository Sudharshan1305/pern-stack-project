import arcjet, { tokenBucket, shield, detectBot } from "@arcjet/node";

import "dotenv/config";

// init arcjet
export const aj = arcjet({
    key: process.env.ARCJET_KEY,
    characteristics: ["ip.src"],
    rules: [
        // Shield protects your app from common attacks (e.g., SQL injection, XSS, CSRF)
        shield({ mode: "LIVE" }),

        // Detect and block bots (except search engines)
        detectBot({
            mode: "LIVE",
            allow: [
                "CATEGORY: SEARCH_ENGINE"
                // See the full list at https://docs.arcjet.com/reference/bot-categories
            ]
        }),
        // Rate limiting rule
        tokenBucket({
            mode: "LIVE",
            refillRate: 5,  // tokens added per interval
            interval: 10,   // seconds between refills
            capacity: 10    // max tokens allowed
        }),
    ],
});
