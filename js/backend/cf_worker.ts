const try_url = "http://localhost:3000";
const fail_url = "https://dodo-internet.github.io/dodo-storingen";

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname + url.search;
    try {
      const response = await fetch(try_url, {
        method: "HEAD",
      });

      if (response.ok) {
        return Response.redirect(
          try_url + url.pathname + url.search,
          302
        );
      }
    } catch (error) {
      console.log(error);
    }

    return await fetch(fail_url + path, {
      method: request.method,
    });
  }
};