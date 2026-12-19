
const API_BASE_URL =
  "https://builders-principle-logo-burlington.trycloudflare.com";

export function isApiConfigured() {
  return API_BASE_URL.trim().length > 0;
}

export async function getRecommendations(customerId) {
  if (!API_BASE_URL) {
    throw new Error("API URL is not configured yet.");
  }

  if (!customerId || !customerId.trim()) {
    throw new Error("Please enter a valid Customer ID.");
  }

  const response = await fetch(
    `${API_BASE_URL}/api/Recommendations/${encodeURIComponent(
      customerId.trim()
    )}`
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch recommendations. Status: ${response.status}`
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid API response format.");
  }

  return data;
}
