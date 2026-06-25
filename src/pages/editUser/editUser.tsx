// src/pages/editUser/editUser.tsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { setItem } from '../../core/storage/storage';
import { useUsers } from '../../context/User.Context';
import DashboardLayout from '../../components/layout/dashboardLayout';
import InputForm from '../../components/common/inputForm';
import Alert from '../../components/alert/alert';
import SelectInput from '../../components/common/selectInput';
import type { IUserInterface } from '../../core/interface/IUserInterface';
import Button from '../../components/common/button';
import { LuArrowLeft, LuSave, LuX } from 'react-icons/lu';

const EditUser = () => {
  const { users, setUsers } = useUsers();
  const { id } = useParams();
  const navigate = useNavigate();

  // State‌های فرم
  const [userName, setUserName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [position, setPosition] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [age, setAge] = useState<number | string>("");
  const [gender, setGender] = useState<boolean>(false);
  const [password, setPassword] = useState<string>("");
  const [userUpdated, setUserUpdated] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // بارگذاری اطلاعات کاربر
  useEffect(() => {
    if (!id) {
      navigate('/users');
      return;
    }

    const user = users.find((u: IUserInterface) => u.id === Number(id));
    
    if (user) {
      setUserName(user.username || "");
      setEmail(user.email || "");
      setPosition(user.position || "");
      setFirstName(user.personalInfo?.first_name || "");
      setLastName(user.personalInfo?.last_name || "");
      setAge(user.personalInfo?.age || "");
      setGender(user.personalInfo?.gender ?? false);
      setPassword("");
      setLoading(false);
    } else {
      setError("کاربر مورد نظر یافت نشد.");
      setLoading(false);
    }
  }, [id, users, navigate]);

  // تابع ذخیره تغییرات
  const saveChanges = () => {
    // اعتبارسنجی ساده
    if (!userName.trim() || !email.trim() || !firstName.trim() || !lastName.trim()) {
      alert("لطفاً تمام فیلدهای الزامی را پر کنید.");
      return;
    }

    const updatedUsers = users.map((user) => {
      if (user.id === Number(id)) {
        return {
          ...user,
          username: userName.trim(),
          email: email.trim(),
          position: position.trim() || "نامشخص",
          password: password || user.password,
          personalInfo: {
            ...user.personalInfo,
            age: Number(age) || 0,
            first_name: firstName.trim(),
            last_name: lastName.trim(),
            gender: gender,
          },
        };
      }
      return user;
    });

    setUserUpdated(true);
    setUsers(updatedUsers);
    setItem("users", JSON.stringify(updatedUsers));

    setTimeout(() => {
      navigate('/users');
    }, 2000);
  };

  // تابع انصراف
  const cancelEdit = () => {
    navigate('/users');
  };

  // نمایش وضعیت بارگذاری
  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-gray-500">در حال بارگذاری اطلاعات...</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // نمایش خطا
  if (error) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center bg-red-50 p-8 rounded-2xl max-w-md">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="text-xl font-bold text-red-700">{error}</h3>
            <p className="text-gray-600 mt-2">کاربری با این شناسه در سیستم وجود ندارد.</p>
            <button
              onClick={() => navigate('/users')}
              className="mt-6 bg-indigo-600 text-white px-6 py-2.5 rounded-xl hover:bg-indigo-700 transition-all"
            >
              بازگشت به لیست کاربران
            </button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="py-8 lg:pl-72">
        <div className="px-4 sm:px-6 lg:px-8">
          {/* هدر صفحه با دکمه بازگشت */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate('/users')}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all group"
            >
              <LuArrowLeft className="w-5 h-5 text-gray-500 group-hover:text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">ویرایش کاربر</h1>
              <p className="text-sm text-gray-500">اطلاعات کاربر را به‌روزرسانی کنید</p>
            </div>
          </div>

          {/* هشدار موفقیت */}
          {userUpdated && (
            <div className="mb-6 animate-fade-in">
              <Alert message="✅ اطلاعات کاربر با موفقیت به‌روزرسانی شد!" />
            </div>
          )}

          {/* کارت اصلی فرم */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100/80 overflow-hidden">
            <div className="p-6 md:p-8">
              <div className="space-y-8">
                {/* بخش اطلاعات اصلی */}
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <span className="w-1 h-6 bg-indigo-600 rounded-full"></span>
                    اطلاعات اصلی
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 mb-6">
                    این اطلاعات در سیستم نمایش داده می‌شود.
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <InputForm
                      label="نام کاربری"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                    <InputForm
                      label="ایمیل"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                    <InputForm
                      label="سمت"
                      type="text"
                      value={position}
                      onChange={(e) => setPosition(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                  </div>
                </div>

                {/* بخش اطلاعات شخصی */}
                <div className="pt-6 border-t border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <span className="w-1 h-6 bg-purple-600 rounded-full"></span>
                    اطلاعات شخصی
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 mb-6">
                    اطلاعات فردی کاربر را وارد کنید.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    <InputForm
                      label="نام"
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                    <InputForm
                      label="نام خانوادگی"
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                    <InputForm
                      label="سن"
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                    <div className="md:col-span-2 lg:col-span-1">
                      <SelectInput
                        value={gender ? "male" : "female"}
                        title="جنسیت"
                        options={[
                          { title: "مرد", value: "male" },
                          { title: "زن", value: "female" }
                        ]}
                        onChange={(value) => setGender(value === "male")}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* بخش تغییر رمز عبور */}
                <div className="pt-6 border-t border-gray-100">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <span className="w-1 h-6 bg-amber-600 rounded-full"></span>
                    تغییر رمز عبور
                  </h2>
                  <p className="text-sm text-gray-500 mt-1 mb-6">
                    برای تغییر رمز عبور، یک رمز جدید وارد کنید. در غیر این صورت خالی بگذارید.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <InputForm
                      label="رمز عبور جدید"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-gray-200 focus:border-indigo-400"
                    />
                  </div>
                </div>
              </div>

              {/* دکمه‌های عملیات */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap items-center justify-end gap-3">
                <Button
                  onClick={cancelEdit}
                  variant="secondary"
                  className="flex items-center gap-2 px-5 py-2.5"
                >
                  <LuX className="w-4 h-4" />
                  انصراف
                </Button>
                <Button
                  onClick={saveChanges}
                  variant="primary"
                  className="flex items-center gap-2 px-6 py-2.5"
                >
                  <LuSave className="w-4 h-4" />
                  ذخیره تغییرات
                </Button>
              </div>
            </div>
          </div>

          {/* اطلاعات کاربر (کارت جانبی) */}
          <div className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100/80 p-4 md:p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl font-bold text-indigo-600">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{userName}</p>
                  <p className="text-sm text-gray-500">{email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${users.find(u => u.id === Number(id))?.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                  {users.find(u => u.id === Number(id))?.isActive ? 'فعال' : 'غیرفعال'}
                </span>
                <span className="text-sm text-gray-400">|</span>
                <span className="text-sm text-gray-500">ID: {id}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default EditUser;