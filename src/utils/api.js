const API_URL = import.meta.env.VITE_API_URL;

async function readResponse(res) {
  if (res.status >= 500) {
    throw new Error(
      "The server answered " + res.status + ". Is Spring Boot running?",
    );
  }
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error);
  }
  return data;
}

export async function getJson(path) {
  const res = await fetch(API_URL + path);
  return readResponse(res);
}

export async function postJson(path, body) {
  const res = await fetch(API_URL + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return readResponse(res);
}
