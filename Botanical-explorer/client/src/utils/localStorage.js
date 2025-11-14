// Helper functions untuk localStorage

export const setToken = (token) => {
  localStorage.setItem('access_token', token);
};

export const getToken = () => {
  return localStorage.getItem('access_token');
};

export const removeToken = () => {
  localStorage.removeItem('access_token');
};

export const setUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const removeUser = () => {
  localStorage.removeItem('user');
};

export const clearAuth = () => {
  removeToken();
  removeUser();
};

// AI Request date tracking
export const getLastAIRequestDate = () => {
  return localStorage.getItem('lastAIRequestDate');
};

export const setLastAIRequestDate = (date) => {
  localStorage.setItem('lastAIRequestDate', date);
};

export const canRequestAIToday = () => {
  const lastDate = getLastAIRequestDate();
  const today = new Date().toISOString().split('T')[0];
  return lastDate !== today;
};