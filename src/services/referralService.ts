import apiClient from './api';

export interface ReferralStatsResponse {
  statusCode: number;
  data: {
    successfulReferrals: number;
    milestoneReached: boolean;
    totalCommissionEarned: number;
    extraReferralsBeyondTen: number;
  };
  message: string;
  success: boolean;
}

export const referralService = {
  /**
   * Get current user's referral statistics
   * Endpoint: GET /referral/me
   */
  getReferralStats: async (): Promise<ReferralStatsResponse> => {
    const response = await apiClient.get<ReferralStatsResponse>('/referral/me');
    return response.data;
  },
};
