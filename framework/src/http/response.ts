export function toResponse(result: unknown): Response {
  if (result instanceof Response) return result;
  if (result === null || result === undefined) return new Response(null, { status: 204 });
  if (typeof result === 'string')
    return new Response(result, {
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    });
  if (typeof result === 'object') return Response.json(result);
  return new Response(String(result));
}
