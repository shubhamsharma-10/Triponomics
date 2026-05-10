export interface MockUser {
  id: string
  name: string
  email: string
  password: string
  role: string
  avatar: string | null
  company: string
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  company: string
  email: string
  password: string
  confirmPassword: string
}

export interface AuthState {
  user: MockUser | null
  isAuthenticated: boolean
}
