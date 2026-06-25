
import { IoMdMenu } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import logo from '../../assets/images/logo/logo.png';
import sideBarData from '../../constant/sidebar';

const Desktopleyout = ({ buttonClick }: { buttonClick: () => void }) => {
  const location = useLocation();
  const activePage = location.pathname;

  return (
    <>
 
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-72 lg:flex-col">
        <div className="flex grow flex-col gap-y-5 overflow-y-auto bg-gray-900 backdrop-blur-xl border-r border-gray-200/50 px-6 shadow-xl">
          <div className="flex h-16 shrink-0 items-center gap-3">
            <img className="h-9 w-auto" src={logo} alt="Logo" />
            <h1 className="text-lg font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              ManageHub
            </h1>
          </div>

    
          <nav className="flex flex-1 flex-col">
            <ul className="flex flex-1 flex-col gap-y-2">
              <li>
                <ul className="-mx-2 space-y-1">
                  {sideBarData.map((item: any) => {
                    const isActive = `/${item.name.toLowerCase()}` === activePage || 
                                    (activePage === '/' && item.name === 'Dashboard');
                    return (
                      <li key={item.name}>
                        <Link
                          to={`/${item.name.toLowerCase() === 'dashboard' ? '' : item.name.toLowerCase()}`}
                          className={`
                            group flex items-center gap-x-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200
                            ${isActive 
                              ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                              : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'
                            }
                          `}
                        >
                          <span className={`text-xl ${isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-600'}`}>
                            {item.icon}
                          </span>
                          {item.name}
                          {isActive && (
                            <span className="ml-auto w-1.5 h-8 rounded-full bg-indigo-600" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </li>
            </ul>
          </nav>
          <div className="mt-auto pb-6">
            <div className="flex items-center gap-3 rounded-xl bg-indigo-50/70 p-3 backdrop-blur-sm">
              <div className="h-9 w-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">admin@company.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* هدر موبایل - شیشه‌ای و ثابت */}
      <div className="sticky top-0 z-40 flex items-center gap-x-4 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 px-4 py-3 shadow-sm lg:hidden">
        <button onClick={buttonClick} className="-m-2.5 p-2.5 text-gray-600 hover:text-gray-900">
          <IoMdMenu className="h-6 w-6" />
        </button>
        <div className="flex-1 text-sm font-bold text-gray-900">ManageHub</div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
          A
        </div>
      </div>
    </>
  );
};

export default Desktopleyout;