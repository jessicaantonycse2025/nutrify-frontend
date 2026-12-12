/**
 * Isolated Backend Contract Adapters
 * ----------------------------------
 * All backend response parsing and request payload construction lives here
 * so exact API contracts remain decoupled from UI components.
 */

export function extractToken(data) {
  if (!data || typeof data !== 'object') return null;
  // Backend login contract returns `Token` with a capital T
  return data.Token ?? data.token ?? null;
}

export function decodeJwtPayload(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), '=');
    const json = atob(padded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function extractAuthSession(data) {
  const token = extractToken(data);
  const jwtClaims = decodeJwtPayload(token) || {};
  const sourceUser = data?.user && typeof data.user === 'object' ? data.user : data || {};

  const id =
    sourceUser._id ??
    sourceUser.id ??
    sourceUser.userid ??
    sourceUser.userId ??
    jwtClaims._id ??
    jwtClaims.id ??
    jwtClaims.userid ??
    jwtClaims.userId ??
    null;

  const role =
    sourceUser.role ??
    data?.role ??
    jwtClaims.role ??
    null;

  const user = {
    id,
    name: sourceUser.name ?? data?.name ?? jwtClaims.name ?? null,
    email: sourceUser.email ?? data?.email ?? jwtClaims.email ?? null,
    role,
    age: sourceUser.age ?? null,
    height: sourceUser.height ?? null,
    weight: sourceUser.weight ?? null,
    raw: sourceUser,
  };

  return { token, user };
}

export function extractApiError(error, fallback = 'Something went wrong. Please try again.') {
  if (!error) return fallback;
  const resData = error.response?.data;
  if (typeof resData === 'string' && resData.trim()) {
    return resData;
  }
  if (resData && typeof resData === 'object') {
    return resData.message || resData.error || resData.msg || fallback;
  }
  if (error.code === 'ERR_NETWORK') {
    return 'Unable to reach the NUTRIFY server. Please verify the backend service is online.';
  }
  return error.message || fallback;
}

function toFiniteNumber(val) {
  if (val === null || val === undefined || val === '') return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

export function normalizeFood(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    id: item._id ?? item.id ?? item.foodId ?? null,
    name: item.name ?? item.foodName ?? item.title ?? 'Unnamed Food',
    calories: toFiniteNumber(item.calories ?? item.energy ?? item.kcal),
    protein: toFiniteNumber(item.protein ?? item.proteins),
    carbohydrates: toFiniteNumber(item.carbohydrates ?? item.carbs),
    fat: toFiniteNumber(item.fat ?? item.fats),
    fiber: toFiniteNumber(item.fiber ?? item.fibre),
    imageUrl: item.imageUrl ?? item.image ?? item.img ?? item.photo ?? null,
    category: item.category ?? item.type ?? null,
    servingSize: item.servingSize ?? item.serving ?? item.unit ?? null,
    description: item.description ?? item.summary ?? null,
    raw: item,
  };
}

export function normalizeFoodList(payload) {
  const list = Array.isArray(payload)
    ? payload
    : payload?.foods || payload?.data || payload?.results || payload?.items || [];
  if (!Array.isArray(list)) return [];
  return list.map(normalizeFood).filter(Boolean);
}

export function normalizeFoodSingle(payload) {
  if (!payload) return null;
  if (Array.isArray(payload)) {
    return normalizeFood(payload[0]);
  }
  if (payload.food && typeof payload.food === 'object') {
    return normalizeFood(payload.food);
  }
  if (payload.data && typeof payload.data === 'object' && !Array.isArray(payload.data)) {
    return normalizeFood(payload.data);
  }
  return normalizeFood(payload);
}

export function normalizeTrackEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;
  const foodObj =
    (entry.foodId && typeof entry.foodId === 'object' && entry.foodId) ||
    (entry.food && typeof entry.food === 'object' && entry.food) ||
    null;

  const details = entry.details && typeof entry.details === 'object' ? entry.details : {};
  const quantity = toFiniteNumber(entry.quantity ?? entry.servings ?? entry.grams) ?? 1;

  const foodName =
    foodObj?.name ??
    entry.foodName ??
    entry.name ??
    'Tracked Item';

  return {
    id: entry._id ?? entry.id ?? `${foodName}-${entry.eatenDate || entry.date || entry.createdAt || Math.random()}`,
    foodId: typeof entry.foodId === 'string' ? entry.foodId : foodObj?._id ?? foodObj?.id ?? null,
    foodName,
    imageUrl: foodObj?.imageUrl ?? foodObj?.image ?? entry.imageUrl ?? null,
    quantity,
    eatenDate: entry.eatenDate ?? entry.date ?? entry.createdAt ?? null,
    calories: toFiniteNumber(details.calories ?? entry.calories ?? foodObj?.calories),
    protein: toFiniteNumber(details.protein ?? entry.protein ?? foodObj?.protein),
    carbohydrates: toFiniteNumber(
      details.carbohydrates ?? details.carbs ?? entry.carbohydrates ?? entry.carbs ?? foodObj?.carbohydrates ?? foodObj?.carbs
    ),
    fat: toFiniteNumber(details.fat ?? details.fats ?? entry.fat ?? entry.fats ?? foodObj?.fat),
    fiber: toFiniteNumber(details.fiber ?? details.fibre ?? entry.fiber ?? entry.fibre ?? foodObj?.fiber),
    raw: entry,
  };
}

export function normalizeTrackList(payload) {
  const list = Array.isArray(payload)
    ? payload
    : payload?.tracks || payload?.foodTracks || payload?.data || payload?.results || [];
  if (!Array.isArray(list)) return [];
  return list.map(normalizeTrackEntry).filter(Boolean);
}

export function buildAddFoodPayload(formValues) {
  const payload = {
    name: formValues.name.trim(),
    calories: Number(formValues.calories),
    protein: Number(formValues.protein),
    carbohydrates: Number(formValues.carbohydrates),
    fat: Number(formValues.fat),
    fiber: Number(formValues.fiber),
  };

  if (formValues.imageUrl?.trim()) payload.imageUrl = formValues.imageUrl.trim();
  if (formValues.category?.trim()) payload.category = formValues.category.trim();
  if (formValues.servingSize?.trim()) payload.servingSize = formValues.servingSize.trim();
  if (formValues.description?.trim()) payload.description = formValues.description.trim();

  return payload;
}

export function buildTrackFoodPayload({ userId, food, quantity, eatenDate }) {
  const qty = Number(quantity) || 1;
  const scale = (val) => (val !== null && val !== undefined ? Math.round(val * qty * 10) / 10 : undefined);

  const details = {};
  const cals = scale(food?.calories);
  const prot = scale(food?.protein);
  const carbs = scale(food?.carbohydrates);
  const fat = scale(food?.fat);
  const fiber = scale(food?.fiber);

  if (cals !== undefined) details.calories = cals;
  if (prot !== undefined) details.protein = prot;
  if (carbs !== undefined) details.carbohydrates = carbs;
  if (fat !== undefined) details.fat = fat;
  if (fiber !== undefined) details.fiber = fiber;

  return {
    userId,
    foodId: food?.id,
    details,
    quantity: qty,
    eatenDate,
  };
}
