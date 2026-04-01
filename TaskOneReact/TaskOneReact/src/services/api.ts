export async function get<TResult>(url: string) {
  return await request<TResult>("GET", url);
}

export async function post<TResult>(url: string, body: unknown) {
  return await request<TResult>("POST", url, body);
}
async function request<TResult>(method: string, url: string, body?: unknown) {
  const response = await fetch("http://localhost:5197/api/" + url, {
    method: method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      Origin: window.location.host,
      "Content-Type": "application/json; charset=utf-8",
    },
  });

  const json = await response.json();

  return json as TResult;
}
