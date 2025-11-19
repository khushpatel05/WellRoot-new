const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface SignupData {
  name: string;
  email: string;
  password: string;
  terms: boolean;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: string;
    };
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: Array<{ msg: string; param: string }>;
  error?: string;
}

export interface PersonalizationPayload {
  planId: string;
  planTitle: string;
  ageGroup: string;
  startDate: string;
  goalFocus: string;
  activityWindow: string;
  mealStructure: string;
  nonNegotiables: string;
  coachingPreferences: string[];
}

export interface PersonalizationResponse {
  success: boolean;
  message: string;
  data: {
    personalization: PersonalizationPayload & {
      _id: string;
      createdAt: string;
      updatedAt: string;
    };
  };
}

// Helper function to handle API responses
const handleResponse = async <T>(response: Response): Promise<T> => {
  let data;
  const contentType = response.headers.get('content-type');
  
  try {
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      throw new Error(text || `Server error: ${response.status} ${response.statusText}`);
    }
  } catch (parseError: any) {
    if (parseError instanceof Error && parseError.message) {
      throw parseError;
    }
    throw new Error(`Failed to parse response: ${response.status} ${response.statusText}`);
  }
  
  if (!response.ok) {
    const error: ApiError = data;
    
    // Format validation errors if they exist
    if (error.errors && Array.isArray(error.errors) && error.errors.length > 0) {
      const errorMessages = error.errors.map((err: any) => {
        return err.msg || err.message || `${err.param}: ${err.msg || 'Invalid value'}`;
      }).join(', ');
      throw new Error(errorMessages || error.message || 'Validation failed');
    }
    
    throw new Error(error.message || `Server error: ${response.status} ${response.statusText}`);
  }
  
  return data as T;
};

// Auth API functions
export const authAPI = {
  // Signup
  signup: async (data: SignupData): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    return handleResponse<AuthResponse>(response);
  },

  // Login
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    return handleResponse<AuthResponse>(response);
  },

  // Get current user
  getMe: async (token: string) => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  },
};

export const personalizationAPI = {
  submit: async (data: PersonalizationPayload): Promise<PersonalizationResponse> => {
    const response = await fetch(`${API_BASE_URL}/personalizations`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    return handleResponse<PersonalizationResponse>(response);
  },
};

// Token management
export const tokenManager = {
  setToken: (token: string) => {
    localStorage.setItem('wellroot_token', token);
  },
  
  getToken: (): string | null => {
    return localStorage.getItem('wellroot_token');
  },
  
  removeToken: () => {
    localStorage.removeItem('wellroot_token');
  },
};

