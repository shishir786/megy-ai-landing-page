import apiClient from './api';

export interface LegalDocResponse {
  title: string;
  content: string; // HTML or Markdown
  updatedAt?: string;
}

export const legalService = {
  getAboutUs: async (): Promise<LegalDocResponse> => {
    const response = await apiClient.get<any>('/legal-docs/about-us');
    return response.data.data || response.data;
  },

  getPrivacyPolicy: async (): Promise<LegalDocResponse> => {
    const response = await apiClient.get<any>('/legal-docs/privacy-policy');
    return response.data.data || response.data;
  },

  getTermsConditions: async (): Promise<LegalDocResponse> => {
    const response = await apiClient.get<any>('/legal-docs/terms-conditions');
    return response.data.data || response.data;
  },
};
