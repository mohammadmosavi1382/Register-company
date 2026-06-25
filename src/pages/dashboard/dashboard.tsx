import { LuUser, LuUsers, LuBriefcase, LuTrendingUp } from "react-icons/lu";
import DashboardLayout from '../../components/layout/dashboardLayout';
import DashboardCard from "../../components/dashboard/dashboardCard/dashboardCard";
import { useUsers } from "../../context/User.Context";

const Dashboard = () => {
  const { users } = useUsers();
  
  // آمارهای واقعی
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.isActive).length;
  const uniquePositions = [...new Set(users.map(u => u.position))].length;
  const avgAge = Math.round(users.reduce((acc, u) => acc + (u.personalInfo?.age || 0), 0) / totalUsers);

  return (
    <DashboardLayout>
      <main className="py-8 lg:pl-72">
        <div className="px-4 sm:px-6 lg:px-8">
          {/* هدر صفحه */}
          <div className="mb-8 animate-fade-in">
            <h1 className="text-3xl font-extrabold text-gray-900">داشبورد</h1>
            <p className="text-gray-500 mt-1">خلاصه‌ای از وضعیت کاربران و سیستم</p>
          </div>

          {/* کارت‌های آمار - گرید ۴ ستونه */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <DashboardCard 
              title="مجموع کاربران" 
              value={totalUsers} 
              icon={<LuUsers />}
              trend={12}
            />
            <DashboardCard 
              title="کاربران فعال" 
              value={activeUsers} 
              icon={<LuUser />}
              trend={8}
            />
            <DashboardCard 
              title="سمت‌های شغلی" 
              value={uniquePositions} 
              icon={<LuBriefcase />}
            />
            <DashboardCard 
              title="میانگین سن" 
              value={avgAge} 
              icon={<LuTrendingUp />}
              trend={-3}
            />
          </div>

          {/* بخش فعالیت‌های اخیر (اختیاری) */}
          <div className="mt-10 bg-white rounded-2xl p-6 shadow-sm border border-gray-100/80 animate-fade-in-delay">
            <h2 className="text-lg font-bold text-gray-900 mb-4">فعالیت‌های اخیر</h2>
            <div className="space-y-3">
              {users.slice(0, 3).map((user, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{user.username}</p>
                    <p className="text-xs text-gray-500">{user.position}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${user.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                    {user.isActive ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </DashboardLayout>
  );
};

export default Dashboard;