const API_BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('fables_token');
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  // Auth
  register: async (userData) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    return data;
  },

  login: async (credentials) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    return data;
  },

  getMe: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  // Fictions
  getFictions: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/fictions?${query}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  getMyFictions: async () => {
    const res = await fetch(`${API_BASE}/fictions/my`, {
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  getFictionById: async (id) => {
    const res = await fetch(`${API_BASE}/fictions/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  createFiction: async (fictionData) => {
    const res = await fetch(`${API_BASE}/fictions`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(fictionData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  updateFiction: async (id, fictionData) => {
    const res = await fetch(`${API_BASE}/fictions/${id}`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(fictionData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  deleteFiction: async (id) => {
    const res = await fetch(`${API_BASE}/fictions/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  // Chapters
  getChapters: async (fictionId) => {
    const res = await fetch(`${API_BASE}/chapters/fiction/${fictionId}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  getChapterById: async (id) => {
    const res = await fetch(`${API_BASE}/chapters/${id}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  createChapter: async (chapterData) => {
    const res = await fetch(`${API_BASE}/chapters`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(chapterData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  saveDraft: async (id, draftData) => {
    const res = await fetch(`${API_BASE}/chapters/${id}/draft`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(draftData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  publishChapter: async (id) => {
    const res = await fetch(`${API_BASE}/chapters/${id}/publish`, {
      method: 'PUT',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  deleteChapter: async (id) => {
    const res = await fetch(`${API_BASE}/chapters/${id}`, {
      method: 'DELETE',
      headers: getHeaders(),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  // Users / Profile
  getUserProfile: async (username) => {
    const res = await fetch(`${API_BASE}/users/${username}`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  getUserFictions: async (username) => {
    const res = await fetch(`${API_BASE}/users/${username}/fictions`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },

  updateProfile: async (profileData) => {
    const res = await fetch(`${API_BASE}/users/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(profileData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message);
    return data;
  },
};
