"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const PRIMARY_URL = "http://localhost:3000";
const FALLBACK_URL = "https://dodo-internet.github.io/dodo-storingen/";
exports.default = {
    async fetch(request, env, ctx) {
        try {
            const response = await fetch(PRIMARY_URL, {
                method: "HEAD",
                signal: AbortSignal.timeout(3000)
            });
            if (response.ok) {
                return Response.redirect(new URL(request.url).origin === PRIMARY_URL
                    ? PRIMARY_URL
                    : PRIMARY_URL + new URL(request.url).pathname, 302);
            }
        }
        catch (error) {
            console.log("Primary website is unavailable");
        }
        return Response.redirect(FALLBACK_URL, 302);
    },
};
