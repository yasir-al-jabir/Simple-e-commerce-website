import React from 'react';
import LoginSignup from './LoginSignup';

const LoginPage = () => {
  return (
    <div className="login-page">
      <LoginSignup isLogin={true} />
      
      {/* <LoginSignup isLogin={false} /> */}
    
    </div>
  );
};

export default LoginPage;