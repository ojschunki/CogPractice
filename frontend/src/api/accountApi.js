const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

async function handleResponse(response) {
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.error || "Request failed");
  }
  return data;
}

function authHeaders(token) {
  return { Authorization: `Bearer ${token}` };
}

export function login(username, password) {
  return fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  }).then(handleResponse);
}

export function getCustomers(token) {
  return fetch(`${BASE_URL}/accounts`, {
    headers: authHeaders(token),
  }).then(handleResponse);
}

export function createCustomer(customer) {
  return fetch(`${BASE_URL}/accounts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  }).then(handleResponse);
}

export function updateCustomer(id, updates, token) {
  return fetch(`${BASE_URL}/accounts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify(updates),
  }).then(handleResponse);
}

export function deleteCustomer(id, token) {
  return fetch(`${BASE_URL}/accounts/${id}`, {
    method: "DELETE",
    headers: authHeaders(token),
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Failed to delete customer");
    }
  });
}

export function getAccount(id, token) {
  return fetch(`${BASE_URL}/accounts/${id}`, {
    headers: authHeaders(token),
  }).then(handleResponse);
}

export function deposit(id, amount, token) {
  return fetch(`${BASE_URL}/accounts/${id}/deposit`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify({ amount }),
  }).then(handleResponse);
}

export function withdraw(id, amount, token) {
  return fetch(`${BASE_URL}/accounts/${id}/withdraw`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify({ amount }),
  }).then(handleResponse);
}

export function getTransactions(id, token) {
  return fetch(`${BASE_URL}/accounts/${id}/transactions`, {
    headers: authHeaders(token),
  }).then(handleResponse);
}
