import apiClient from './api';

// Types for auth requests and responses
export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  password: string;
}

export interface VerifyOTPRequest {
  email: string;
  otp: string;
}

export interface ResetPasswordRequest {
  newPassword: string;
  confirmPassword: string;
}

export interface AuthResponse {
  user?: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
  };
  message?: string;
}

// Auth service methods
export const authService = {
  /**
   * Login user with email and password
   * Endpoint: POST /auth/login
   * Cookies are automatically handled by the browser
   */
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  /**
   * Register new user
   * Endpoint: POST /auth/signup
   * Cookies are automatically handled by the browser
   */
  signup: async (data: SignupRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/signup', data);
    return response.data;
  },

  /**
   * Verify OTP for signup
   * Endpoint: POST /auth/verify-signup-otp
   * Cookies are automatically handled by the browser
   */
  verifySignupOTP: async (data: VerifyOTPRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/verify-signup-otp', data);
    return response.data;
  },

  /**
   * Resend OTP for signup
   * Endpoint: POST /auth/resend-signup-otp
   * Cookies are automatically handled by the browser
   */
  resendSignupOTP: async (email: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/resend-signup-otp', { email });
    return response.data;
  },

  /**
   * Request password reset OTP
   * Endpoint: POST /auth/forgot-password
   */
  forgotPassword: async (email: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/forgot-password', { email });
    return response.data;
  },

  /**
   * Verify OTP for password reset
   * Endpoint: POST /auth/verify-forgot-password-otp
   */
  verifyResetOTP: async (data: VerifyOTPRequest): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/verify-reset-otp', data);
    return response.data;
  },

  /**
   * Reset password with OTP
   * Endpoint: POST /auth/reset-password
   */
  resetPassword: async (data: ResetPasswordRequest, email: string, otp: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>(`/auth/reset-password?email=${email}&otp=${otp}`, data);
    return response.data;
  },

  /**
   * Resend OTP for password reset
   * Endpoint: POST /auth/resend-reset-otp
   */
  resendResetOTP: async (email: string): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/resend-otp', { email });
    return response.data;
  },
};
