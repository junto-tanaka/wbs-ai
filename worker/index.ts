export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);

    if (request.method === "POST" && url.pathname === "/api/generate") {
      const body = await request.json();

      console.log("request:", body);

      // 👉 何も生成しない（重要）
      return Response.json({
        tasks: [],
      });
    }

    return new Response("Not Found", { status: 404 });
  },
};