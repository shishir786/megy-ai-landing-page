import axios from 'axios';

// Base URL for the API
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

if (typeof window !== 'undefined') {
  console.log('API Base URL Initialize:', BASE_URL);
}

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable sending cookies with requests
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error cases
    if (error.response?.status === 401) {
      // Unauthorized - could redirect to login if needed
      console.error('Unauthorized request');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
