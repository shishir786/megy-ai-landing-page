import apiClient from './api';

export interface ContactRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}

export const contactService = {
  /**
   * Send a contact form message
   * Endpoint: POST /contact
   */
  sendMessage: async (data: ContactRequest): Promise<ContactResponse> => {
    const response = await apiClient.post<any>('/contact', data);
    return response.data;
  },
};
