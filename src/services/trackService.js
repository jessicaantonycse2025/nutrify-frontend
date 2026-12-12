import api from './api';
import {
  buildTrackFoodPayload,
  normalizeTrackList,
} from '../utils/apiAdapters';

export async function addFoodTrack({ userId, food, quantity, eatenDate }) {
  const payload = buildTrackFoodPayload({ userId, food, quantity, eatenDate });
  const response = await api.post('/api/tracks/addfoodtrack', payload);
  return response.data;
}

export async function getMyTracks(userId) {
  const response = await api.get(`/api/tracks/mytrack/${encodeURIComponent(userId)}`);
  return normalizeTrackList(response.data);
}

export async function getMyTracksByDate(userId, date) {
  const response = await api.get(
    `/api/tracks/mytrack/${encodeURIComponent(userId)}/${encodeURIComponent(date)}`
  );
  return normalizeTrackList(response.data);
}
