import apiClient from './api';

export const wishlistService = {
  join: async (email: string) => {
    const response = await apiClient.post('/wishlist/join', { email });
    return response.data;
  },
};
