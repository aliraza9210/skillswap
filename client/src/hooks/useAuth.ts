import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { logout, setUser, setAccessToken, updateUser } from '../features/auth/authSlice';
import { authService } from '../services/api';
import { useNavigate } from 'react-router-dom';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user, accessToken, isAuthenticated, isLoading } = useSelector(
    (state: RootState) => state.auth
  );

  const handleLogout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore
    } finally {
      dispatch(logout());
      navigate('/login');
    }
  };

  return {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    isAdmin: user?.role === 'admin',
    logout: handleLogout,
    setUser: (u: any) => dispatch(setUser(u)),
    setAccessToken: (t: string) => dispatch(setAccessToken(t)),
    updateUser: (u: any) => dispatch(updateUser(u)),
  };
};
