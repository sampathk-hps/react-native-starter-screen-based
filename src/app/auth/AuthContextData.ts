export type AuthContextData = {
  authData?: AuthData;
  loading: boolean;
  signIn(data: any): Promise<any>;
  signOut(): void;
};

export type AuthData = {
  isAuthenticated: boolean;
};
