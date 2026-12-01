import { handler } from "./submissions.mjs";

export function createVercelSubmissionHandler(path) {
  async function handle(request) {
    const result = await handler({
      rawPath: path,
      requestContext: { http: { method: request.method } },
      headers: Object.fromEntries(request.headers.entries()),
      body: await request.text(),
    });

    return new Response(result.statusCode === 204 ? null : result.body, {
      status: result.statusCode,
      headers: result.headers,
    });
  }

  return {
    POST: handle,
    OPTIONS: handle,
    GET: handle,
  };
}
