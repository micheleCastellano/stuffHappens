const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
const API_BASE_URL = SERVER_URL + '/api';

export const authAPI = {
  login: (username, password) => post('/auth/login', { username, password }),
  logout: () => post('/auth/logout'),
  check: () => get('/auth/check'),
};

export const gameAPI = {
  start: () => post('/game/start'),
  check: () => get('/game/check'),
  nextRound: () => post('/game/round'),
  guess: (position) => post('/game/guess', { position }),
  history: () => get('/game/history'),
};

function get(endpoint) {
  return request(endpoint);
}

function post(endpoint, data) {
  return request(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const init = {
    credentials: 'include',
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },  
  }  

  const response = await fetch(url, init);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }  

  return response.json().catch(() => null);
}  


