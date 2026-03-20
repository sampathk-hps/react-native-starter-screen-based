import {
  PropsWithChildren,
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';
import { TokenStorageService } from '../storage/TokenStorageService';
import { AuthContextData, AuthData } from './AuthContextData';
import { GlobalUtils } from '../../utils/GlobalUtils';

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const useAuthContext = () => useContext(AuthContext);

interface AuthProviderProps extends PropsWithChildren<{}> {}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authData, setAuthData] = useState<AuthData>();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStorageData();
  }, []);

  const loadStorageData = async () => {
    try {
      const token = await TokenStorageService.retrieveAccessToken();
      console.log('token got::: ', token);
      if (token) {
        // try {
        //   const response = await AuthViewModel.refreshToken();
        //   await handleAuthStatus(response);
        // } catch (error) {
        //   await handleAuthStatus(false);
        // }
      } else {
        await handleAuthStatus(false);
      }
    } catch (error) {
      await handleAuthStatus(false);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthStatus = async (authStatus: boolean) => {
    console.log('Handle Auth State: ', authStatus);
    if (authStatus) {
      // try {
      //   const response = await UserViewModel.getUserInfo();
      //   if (response) {
      //     GlobalUtils.setIdOfLoggedInUser(response.sub);
      //   }
      // } catch (error) {
      //   console.log('Pre auth setup error : ', error);
      // }
    }

    setLoading(false);
    setAuthData({ isAuthenticated: authStatus });
  };

  const signIn = async (data: any): Promise<any> => {
    try {
      // const response = await AuthViewModel.login(data);
      // console.log('response ::: ', response);
      // if (response && response.isLoginSuccess) {
      //   await loadStorageData();
      // }
      // return response;
    } catch (error) {
      setLoading(false);
      return {
        isLoginSuccess: false,
        email_verified: null,
      };
    }
  };

  const signOut = async () => {
    console.log('Siging OUT');
    try {
      // await AuthViewModel.logout();
      setAuthData(undefined);
      await TokenStorageService.removeTokens();
    } catch (error) {}
  };

  return (
    <AuthContext.Provider value={{ authData, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
