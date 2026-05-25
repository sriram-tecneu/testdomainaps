const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:3000";

export async function getData(endpoint) {
  const response = await fetch(
    `${API_URL}/${endpoint}`
  );

  return response.json();
}