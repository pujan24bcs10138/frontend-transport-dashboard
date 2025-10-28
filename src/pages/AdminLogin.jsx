import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';

function AdminLogin() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    console.log('AdminLogin: user changed:', user);
    if (user) {
      console.log('✅ User exists, redirecting to /admin');
      navigate('/admin', { replace: true });
    }
  }, [user, navigate]);

  const handleGoogleSuccess = async (credentialResponse) => {
    if (isLoggingIn) return; // Prevent double clicks
    
    setIsLoggingIn(true);
    console.log('✅ Google login successful');
    console.log('Credential received:', credentialResponse.credential?.substring(0, 50));
    
    try {
      const result = await login(credentialResponse.credential);
      
      console.log('Login result:', result);
      
      if (result.success) {
        console.log('✅ Backend login successful, waiting for redirect...');
        // Navigation will happen in useEffect when user state updates
      } else {
        console.error('❌ Backend login failed:', result.message);
        alert(result.message || 'Login failed. Please check if your email is authorized.');
        setIsLoggingIn(false);
      }
    } catch (error) {
      console.error('❌ Login process error:', error);
      alert('Login failed. Please try again.');
      setIsLoggingIn(false);
    }
  };

  const handleGoogleError = () => {
    console.error('❌ Google OAuth failed');
    alert('Google login failed. Please try again.');
    setIsLoggingIn(false);
  };

  return (
    <div className="min-h-screen bg-[#13121C] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🚌</div>
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            SST Transit
          </h1>
          <p className="text-gray-400">Admin Portal</p>
        </div>

        {/* Login Card */}
        <div className="bg-[#1B1A25] rounded-2xl p-8 shadow-2xl border border-gray-800">
          <h2 className="text-xl font-semibold text-white mb-6 text-center">
            Sign in to continue
          </h2>

          <div className="flex justify-center">
            {isLoggingIn ? (
              <div className="text-center py-4">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500"></div>
                <p className="text-gray-400 mt-2">Logging in...</p>
              </div>
            ) : (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                useOneTap={false}
              />
            )}
          </div>

          <p className="text-xs text-gray-500 text-center mt-6">
            Only authorized admins can access this portal
          </p>
        </div>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-purple-400 hover:text-purple-300 text-sm transition"
          >
            ← Back to Bus Schedules
          </a>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
