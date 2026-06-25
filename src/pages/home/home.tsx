
import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/images/logo/logo.png';
import homeLogo from "../../assets/images/logo/homelogo.png"
const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <header className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
        <img 
  className="mx-auto h-12 w-auto drop-shadow-md hover:drop-shadow-lg transition-all duration-300" 
  src={logo} 
  alt="Logo" 
/>
          <span className="text-xl font-bold text-indigo-700">ManageHub</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-gray-600 hover:text-indigo-600 transition-colors font-medium">
            ورود
          </Link>
          <Link
            to="/createuser"
            className="bg-indigo-600 text-white px-5 py-2 rounded-xl hover:bg-indigo-700 transition-all shadow-md hover:shadow-indigo-500/30 font-medium"
          >
            شروع کنید
          </Link>
        </div>
      </header>

      {/* بخش اصلی */}
      <main className="container mx-auto px-6 py-16 lg:py-24">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* محتوای متن */}
          <div className="flex-1 text-center lg:text-right animate-fade-in">
            <span className="inline-block bg-indigo-100 text-indigo-700 font-Ordibehesht px-7 py-3 rounded-full mb-6">
              🚀 مدیریت کاربران حرفه‌ای
            </span>
            <h1 className="text-4xl lg:text-6xl font-Ordibehesht text-gray-900 leading-tight">
              سامانه جامع مدیر یت
              <span className="bg-gradient-to-l from-indigo-600 to-purple-600 bg-clip-text text-transparent"> کاربران</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0">
              با ManageHub به راحتی کاربران خود را مدیریت کنید. از ثبت‌نام تا مدیریت دسترسی‌ها، همه چیز در یک پلتفرم مدرن و امن.
            </p>
            <div className="mt-8 flex flex-wrap justify-center lg:justify-start gap-4">
              <Link
                to="/login"
                className="bg-indigo-600 text-white px-8 py-3.5 rounded-xl hover:bg-indigo-700 transition-all shadow-lg hover:shadow-indigo-500/40 font-semibold flex items-center gap-2"
              >
                شروع رایگان
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
        
            </div>
            <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                بدون نیاز به کارت بانکی
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                پشتیبانی ۲۴/۱۲
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-500 text-xl">✓</span>
                امنیت بالا
              </div>
            </div>
          </div>

          {/* تصویر/ایلاسچریشن */}
          <div className="flex-1 flex justify-center animate-fade-in-delay">
            <div className="relative">
              <div className="w-max h-max lg:w-96 lg:h-96 rounded-3xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center shadow-xl">
              <img 
        src={homeLogo} 
        alt="ManageHub Logo" 
        className="w-max h-max object-contain rounded-3xl" 
      />
              </div>
              {/* دکوراسیون */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-indigo-200 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-purple-200 rounded-full opacity-50 blur-2xl"></div>
            </div>
          </div>
        </div>
      </main>

      {/* فوتر ساده */}
      <footer className="border-t border-gray-200/50 mt-16 py-6">
        <div className="container mx-auto px-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} ManageHub. تمامی حقوق محفوظ است.
        </div>
      </footer>
    </div>
  );
};

export default Home;