import api from './api';
import {
  buildAddFoodPayload,
  normalizeFoodList,
  normalizeFoodSingle,
} from '../utils/apiAdapters';

export async function getAllFoods() {
  const response = await api.get('/api/foods/foods');
  return normalizeFoodList(response.data);
}

export async function getFoodByName(name) {
  const response = await api.get(`/api/foods/foods/${encodeURIComponent(name)}`);
  return normalizeFoodSingle(response.data);
}

export async function addFood(formValues) {
  const payload = buildAddFoodPayload(formValues);
  const response = await api.post('/api/foods/addfood', payload);
  return response.data;
}
