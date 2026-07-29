const BASE_URL = "http://localhost:5000";

async function handleResponse(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || "Request failed");
  }
  return data;
}

export function getCustomers() {
  return fetch(`${BASE_URL}/accounts`).then(handleResponse);
}

export function createCustomer(customer) {
  return fetch(`${BASE_URL}/accounts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  }).then(handleResponse);
}

export function updateCustomer(id, updates) {
  return fetch(`${BASE_URL}/accounts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  }).then(handleResponse);
}

export function deleteCustomer(id) {
  return fetch(`${BASE_URL}/accounts/${id}`, {
    method: "DELETE",
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to delete customer");
    }
  });
}
