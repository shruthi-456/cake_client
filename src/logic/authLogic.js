import { auth } from '../api';

export const handleLogin = async (credentials, loginCallback, setError) => {
  try {
    const response = await auth.login(credentials);
    loginCallback(response.data.token, response.data.user);
    return { success: true };
  } catch (error) {
    const message = error.response?.data?.message || 'Login failed';
    setError(message);
    return { success: false, message };
  }
};

export const handleSignup = async (userData, loginCallback, setError) => {
  try {
    const response = await auth.signup(userData);
    loginCallback(response.data.token, response.data.user);
    return { success: true };
  } catch (error) {
    const message = error.response?.data?.message || 'Signup failed';
    setError(message);
    return { success: false, message };
  }
};