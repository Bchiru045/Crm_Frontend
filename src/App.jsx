import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Sidebar from './Component/Sidebar/Sidebar'
import Header from './Component/Common/Header'
import Footer from './Component/Common/Footer'
import AppRoutes from './Routes'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './Component/Pages/Auth/Login';
import StaffLogin from './Component/Pages/Auth/StaffLogin';

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true'
  })
  const location = useLocation()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode)
  }, [isDarkMode])

  const toggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed)
  }

  // Check if current route is login page
  const isLoginPage = location.pathname === '/login' || location.pathname === '/'
 const isStaffLoginPage = location.pathname === '/staff-login' || location.pathname === '/'

  if (isLoginPage || isStaffLoginPage) {
    return <AppRoutes />
  }

  return (
    <div className="flex min-h-screen bg-background text-foreground transition-colors duration-300">
      <Sidebar isCollapsed={isSidebarCollapsed} isDarkMode={isDarkMode} />
      <div className={`flex flex-col flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <Header 
          toggleSidebar={toggleSidebar} 
          isSidebarCollapsed={isSidebarCollapsed}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />
        <main className="flex-1 p-6 bg-background mt-16 mb-12 overflow-auto">
          <AppRoutes />
        </main>
        <Footer isSidebarCollapsed={isSidebarCollapsed} />
      </div>
    </div>
  )
}

export default App



