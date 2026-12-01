// lib/http.ts

export function jsonError(
  status: number,
  error: string,
  fields?: Record<string, string>,
): Response {
  return Response.json(
    fields ? { error, fields } : { error },
    { status },
  );
}

// Safely read JSON from a request
export async function readJson(
  request: Request,
): Promise<
  { ok: true; body: unknown } |
  { ok: false; response: Response }
> {
  try {
    return {
      ok: true,
      body: await request.json(),
    };
  } catch {
    return {
      ok: false,
      response: jsonError(400, "The body must be valid JSON"),
    };
  }
}

// Handle unexpected server errors
export function serverError(err: unknown): Response {
  console.error(err);
  return jsonError(500, "Internal server error");
}