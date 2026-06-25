import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { setItem } from '../../core/storage/storage';
import Alert from '../../components/alert/alert';
import { useUsers } from '../../context/User.Context';
import logo from '../../assets/images/logo/logo.png';

const LoginHolder = () => {
  const { users } = useUsers();
  const [userName, setUserName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [success, setSuccess] = useState<boolean | null>(null);
  const navigate = useNavigate();

  const login = () => {
    const userExist = users.filter(user =>
      (user.username === userName || user.email === userName) && user.password === password
    );
    if (userExist.length > 0) {
      setItem("user", JSON.stringify(userExist[0]));
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 1500);
    } else {
      setSuccess(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4">
      <div className="w-full max-w-md">
        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 animate-fade-in">
          <div className="text-center">
          <img 
  className="mx-auto h-12 w-auto drop-shadow-md hover:drop-shadow-lg transition-all duration-300" 
  src={logo} 
  alt="Logo" 
/>
            <h2 className="mt-6 text-2xl font-extrabold text-gray-900">خوش آمدید</h2>
            <p className="mt-1 text-sm text-gray-500">وارد حساب کاربری خود شوید</p>
          </div>
          {success === true && <Alert message="ورود موفقیت‌آمیز!" />}
          {success === false && <Alert error errorMessage="نام کاربری یا رمز عبور اشتباه است" />}
          <div className="mt-8 space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">نام کاربری یا ایمیل</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="نام کاربری خود را وارد کنید"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">رمز عبور</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200/80 bg-white/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                placeholder="••••••••"
                onKeyDown={(e) => e.key === 'Enter' && login()}
              />
            </div>
            <button
              onClick={login}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-indigo-500/30 hover:scale-[1.02] transition-all duration-200"
            >
              ورود به سیستم
            </button>
          </div>

          <p className="mt-6 text-center text-xs text-gray-500">
            نسخه ۲.۰ • مدیریت کاربران حرفه‌ای
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginHolder;