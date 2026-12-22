const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function requestJson(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }
  return payload;
}

export async function getHealth() {
  return requestJson(`${API_BASE_URL}/health`);
}

export async function getStudents() {
  return requestJson(`${API_BASE_URL}/students`);
}

export async function searchStudents(query) {
  return requestJson(
    `${API_BASE_URL}/students/search?query=${encodeURIComponent(query)}`
  );
}

export async function createStudent(payload) {
  return requestJson(`${API_BASE_URL}/students`, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function updateStudent(id, payload) {
  return requestJson(`${API_BASE_URL}/students/${id}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function deleteStudent(id) {
  return requestJson(`${API_BASE_URL}/students/${id}`, {
    method: 'DELETE',
  });
}
