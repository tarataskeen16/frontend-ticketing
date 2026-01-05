import api from "./api";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

/**
 * Ambil list event (pakai movie popular)
 */
export const getEventList = async () => {
  const response = await api.get(
    `/movie/popular?api_key=${API_KEY}&language=id-ID`
  );
  return response.data.results;
};

/**
 * Ambil detail event
 */
export const getEventDetail = async (id) => {
  const response = await api.get(
    `/movie/${id}?api_key=${API_KEY}&language=id-ID`
  );
  return response.data;
};
