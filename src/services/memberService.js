// Talks to our Express + MongoDB backend instead of localStorage.
// The backend must be running: cd server, then npm run dev.

const API_URL = "http://localhost:5000/api/members";

// Sends a request and returns the JSON answer, or throws an error with the server's message
async function request(url, options = {}) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data.error) message = data.error;
    } catch {
      // the answer had no JSON body
    }
    throw new Error(message);
  }

  return res.status === 204 ? null : res.json(); // 204 = deleted, no body
}

// GET /api/members
export function fetchMembers() {
  return request(API_URL);
}

// POST /api/members
export function createMember(form) {
  return request(API_URL, { method: "POST", body: JSON.stringify(form) });
}

// PUT /api/members/:id/renew
export function renewMemberApi(id, plan, amount) {
  return request(`${API_URL}/${id}/renew`, {
    method: "PUT",
    body: JSON.stringify({ plan, amount }),
  });
}

// DELETE /api/members/:id
export function deleteMemberApi(id) {
  return request(`${API_URL}/${id}`, { method: "DELETE" });
}
