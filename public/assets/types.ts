export enum AuthMethod {
  Password = 'password',
  Oauth = 'oauth',
  SAML = 'saml',
}

export enum AuthStatus {
  Pending = 'pending',
  Success = 'success',
  Failure = 'failure',
  Expired = 'expired',
}

export enum AuthFlow {
  Login = 'login',
  Register = 'register',
  Logout = 'logout',
}

export interface User {
  id: string;
  email: string;
  username: string;
  password: string;
  authMethod: AuthMethod;
}

export interface AuthRequest {
  method: AuthMethod;
  data: any;
}

export interface AuthResponse {
  status: AuthStatus;
  message: string;
  data: any;
}

export interface AuthContext {
  user: User | null;
  token: string | null;
  error: string | null;
}

export interface AuthConfig {
  authMethod: AuthMethod;
  oauthConfig: any;
  samlConfig: any;
}