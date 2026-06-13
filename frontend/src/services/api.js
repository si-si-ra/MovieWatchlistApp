const BASE = 'http://localhost:8000/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(err || `HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  getMovies: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/movies/${qs ? `?${qs}` : ''}`);
  },
  getMovie: (id) => request(`/movies/${id}/`),
  createMovie: (data) => request('/movies/', { method: 'POST', body: JSON.stringify(data) }),
  updateMovie: (id, data) => request(`/movies/${id}/`, { method: 'PUT', body: JSON.stringify(data) }),
  patchMovie: (id, data) => request(`/movies/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteMovie: (id) => request(`/movies/${id}/`, { method: 'DELETE' }),
};
