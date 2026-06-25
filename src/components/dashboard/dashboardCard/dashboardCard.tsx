import React from 'react';

interface IDashboardCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  trend?: number; // درصد تغییر (اختیاری)
}

const DashboardCard: React.FC<IDashboardCardProps> = ({ title, value, icon, trend }) => {
  return (
    <div className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100/80 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-3xl font-extrabold text-gray-900 mt-1">{value.toLocaleString()}</p>
          {trend !== undefined && (
            <span className={`inline-flex items-center text-xs font-medium mt-2 ${trend >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% از ماه قبل
            </span>
          )}
        </div>
        <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-purple-50 flex items-center justify-center text-indigo-600 text-2xl group-hover:scale-110 transition-transform duration-200">
          {icon}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;