import React, { useState } from 'react';
import Login from '../components/Login';
import SignUp from '../components/SignUp';
import '../styles/AuthPage.css';

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="auth-page">
      {isLogin ? (
        <Login onToggle={() => setIsLogin(false)} />
      ) : (
        <SignUp onToggle={() => setIsLogin(true)} />
      )}
    </div>
  );
};

export default AuthPage;