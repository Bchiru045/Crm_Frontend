import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { routes } from '../../Routes';
import { Package, LayoutDashboard, UserPlus2, UserPlus, Users, List, Calendar, CalendarClock, CalendarDays, CalendarRange, Mail, ChevronDown, PieChart } from 'lucide-react';

function Sidebar({ isCollapsed, isDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isStaffOpen, setIsStaffOpen] = useState(false);
  const [isClientOpen, setIsClientOpen] = useState(false);
  const [isScheduleOpen, setIsScheduleOpen] = useState(false);
  const userRole = JSON.parse(localStorage.getItem('user')).role; // Retrieve user role from localStorage

  const menuItems = [
    { icon: <LayoutDashboard className="w-5 h-5" />, label: 'Dashboard', path: routes.dashboard },
    // Conditionally render Manage Staff
    userRole === 'admin' && {
      icon: <Package className="w-5 h-5" />, label: 'Manage Staff', path: routes.staff.root,
      subItems: [
        { icon: <UserPlus className="w-4 h-4" />, label: 'Add Staff', path: routes.staff.add },
      ]
    },
    {
      icon: <Users className="w-5 h-5" />, label: 'Manage Clients', path: routes.clients.root,
      subItems: [
        { icon: <UserPlus2 className="w-4 h-4" />, label: 'Add Client', path: routes.clients.add },
        { icon: <List className="w-4 h-4" />, label: 'Schedule Clients', path: routes.clients.list },
      ]
    },
    // {
    //   icon: <Calendar className="w-5 h-5" />, label: 'Schedule', path: routes.schedule.root,
    //   subItems: [
    //     { icon: <CalendarClock className="w-4 h-4" />, label: 'New Appointment', path: routes.schedule.new },
    //     { icon: <CalendarDays className="w-4 h-4" />, label: 'Daily View', path: routes.schedule.daily },
    //     { icon: <CalendarRange className="w-4 h-4" />, label: 'Weekly View', path: routes.schedule.weekly },
    //   ]
    // },
    // { icon: <Mail className="w-5 h-5" />, label: 'Email', path: routes.email },
    { icon: <PieChart className="w-5 h-5" />, label: 'Pipeline', path: routes.pipeline },
  ].filter(Boolean);

  const handleMenuClick = (item) => {
    if (item.subItems) {
      if (item.path === routes.staff.root) {
        setIsStaffOpen(!isStaffOpen);
      } else if (item.path === routes.clients.root) {
        setIsClientOpen(!isClientOpen);
      } else if (item.path === routes.schedule.root) {
        setIsScheduleOpen(!isScheduleOpen);
      }
    } else {
      navigate(item.path);
    }
  };

  const isMenuOpen = (path) => {
    switch (path) {
      case routes.staff.root:
        return isStaffOpen;
      case routes.clients.root:
        return isClientOpen;
      case routes.schedule.root:
        return isScheduleOpen;
      default:
        return false;
    }
  };

  return (
    <div className={`fixed top-0 left-0 ${isCollapsed ? 'w-20' : 'w-64'} h-screen shadow-xl transition-all duration-300 ${isDarkMode ? 'bg-[#23272F]' : 'bg-[#00A2C1]'} text-white`}>
      <div className={`p-6 border-b ${isDarkMode ? 'border-gray-700' : 'border-white/20'} ${isCollapsed ? 'p-4' : 'p-6'}`}>
        <h2 className={`text-2xl font-bold tracking-tight ${isCollapsed ? 'hidden' : ''}`}>CRM System</h2>
      </div>
      <nav className="h-[calc(100vh-88px)] p-4 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={index}>
              <div className="transform transition-all duration-200 hover:translate-x-2">
                <button 
                  onClick={() => handleMenuClick(item)}
                  className={`w-full flex items-center justify-between gap-4 px-4 py-3 rounded-lg
                    transition-all duration-200 ease-in-out
                    ${(location.pathname === item.path || (item.subItems && location.pathname.startsWith(item.path)))
                      ? 'bg-white/20 backdrop-blur-sm text-white shadow-lg' 
                      : 'text-white/90 hover:bg-white/10'
                    }
                    group relative overflow-hidden`}
                >
                  <div className="flex items-center gap-4">
                    <span className="relative z-10 transition-transform duration-200 group-hover:scale-110">
                      {item.icon}
                    </span>
                    {!isCollapsed && (
                      <span className="relative z-10 font-medium tracking-wide transition-transform duration-200 group-hover:scale-105">
                        {item.label}
                      </span>
                    )}
                  </div>
                  {!isCollapsed && item.subItems && (
                    <ChevronDown 
                      className={`w-4 h-4 transition-transform duration-200 ${isMenuOpen(item.path) ? 'rotate-180' : ''}`}
                    />
                  )}
                </button>
                {!isCollapsed && item.subItems && isMenuOpen(item.path) && (
                  <ul className="mt-2 ml-4 space-y-2">
                    {item.subItems.map((subItem, subIndex) => (
                      <li key={subIndex}>
                        <button
                          onClick={() => navigate(subItem.path)}
                          className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg
                            transition-all duration-200 ease-in-out text-sm
                            ${location.pathname === subItem.path
                              ? 'bg-white/20 backdrop-blur-sm text-white' 
                              : 'text-white/90 hover:bg-white/10'
                            }`}
                        >
                          {subItem.icon}
                          <span>{subItem.label}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;