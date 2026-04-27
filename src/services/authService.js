import { apiClient } from './apiClient.js';

export const authService = {
  async login(email, password) {
  try {
    const response = await apiClient.post('/login', {
      email,
      password,
    });
    const res = response?.data || response;

    if (!res || typeof res !== 'object') {
      throw new Error('Invalid server response');
    }

    if (!res.success) {
      throw new Error(res.message || 'Invalid credentials');
    }

    const { user, token } = res.data;

    const formattedUser = {
      id: user.user_id,
      name: user.name,
      email: user.email,
      role: user.role,
    };

    apiClient.setToken(token);

    const authData = { user: formattedUser, token };
    localStorage.setItem('taskflow_auth', JSON.stringify(authData));

    return authData;

  } catch (error) {
    console.error('LOGIN ERROR:', error);

    throw new Error(
      error.response?.data?.message ||
      error.message ||
      'Login failed'
    );
  }
},

  logout() {
    apiClient.clearToken();
    localStorage.removeItem('taskflow_auth');
  },

  getStoredAuth() {
    try {
      const stored = JSON.parse(localStorage.getItem('taskflow_auth'));
      if (stored && stored.token) {
        apiClient.setToken(stored.token);
        return stored;
      }
    } catch {}
    return null;
  },

  storeAuth(data) {
    localStorage.setItem('taskflow_auth', JSON.stringify(data));
  },
};