import apiClient from './api';

export interface CreateEnergyCardSessionRequest {
  referralCode?: string;
}

export interface PaymentSessionResponse {
  url: string; // The payment gateway URL to redirect to
  sessionId: string;
}

export const paymentService = {
  /**
   * Create a checkout session for the Energy Card
   * Endpoint: POST /payments/create-energy-card-session
   */
  createEnergyCardSession: async (referralCode?: string): Promise<PaymentSessionResponse> => {
    const data: CreateEnergyCardSessionRequest = {};
    if (referralCode) {
      data.referralCode = referralCode;
    }

    const response = await apiClient.post<any>('/payments/create-energy-card-session', data);
    return response.data.data; // Backend wraps response in a data object
  },
};
