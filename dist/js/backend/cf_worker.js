"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const try_url = "http://localhost:3000";
const fail_url = "https://dodo-internet.github.io/dodo-storingen";
exports.default = {
    async fetch(request) {
        const url = new URL(request.url);
        const path = url.pathname + url.search;
        try {
            const response = await fetch(try_url, {
                method: "HEAD",
            });
            if (response.ok) {
                return await fetch(try_url + new URL(request.url).pathname);
            }
        }
        catch (error) {
            console.log(error);
        }
        return await fetch(fail_url + path, {
            method: request.method,
        });
    }
};
