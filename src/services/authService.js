import api from './api';
import { extractAuthSession } from '../utils/apiAdapters';

export async function registerUser({ name, age, email, password, height, weight }) {
  const payload = {
    name: name.trim(),
    age: Number(age),
    email: email.trim().toLowerCase(),
    password,
    height: Number(height),
    weight: Number(weight),
  };

  const response = await api.post('/api/users/register', payload);
  return response.data;
}

export async function loginUser({ email, password }) {
  const payload = {
    email: email.trim().toLowerCase(),
    password,
  };

  const response = await api.post('/api/users/login', payload);
  const session = extractAuthSession(response.data);
  return {
    raw: response.data,
    ...session,
  };
}
