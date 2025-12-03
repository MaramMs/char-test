const BASE_URL = 'https://rickandmortyapi.com/api';

const buildUrl = (path, params = {}) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.set(key, value);
    }
  });

  const query = searchParams.toString();
  return `${BASE_URL}${path}${query ? `?${query}` : ''}`;
};

const handleError = async (response) => {
  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    try {
      const data = await response.json();
      if (data?.error) {
        message = data.error;
      }
    } catch {
      // ignore JSON parse issues
    }
    throw new Error(message);
  }
};

export const fetchCharacters = async ({ page = 1, name = '' } = {}) => {
  const url = buildUrl('/character/', { page, name });
  const response = await fetch(url);
  await handleError(response);
  return response.json();
};

export const fetchCharacter = async (id) => {
  if (!id) {
    throw new Error('Character id is required');
  }
  const response = await fetch(buildUrl(`/character/${id}`));
  await handleError(response);
  return response.json();
};

export const fetchEpisodesByIds = async (ids = []) => {
  if (!ids.length) {
    return [];
  }
  const url = buildUrl(`/episode/${ids.join(',')}`);
  const response = await fetch(url);
  await handleError(response);
  const data = await response.json();
  return Array.isArray(data) ? data : [data];
};

