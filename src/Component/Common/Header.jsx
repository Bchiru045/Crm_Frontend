import React, { useEffect, useState, useRef } from 'react'
import { 
  Bell, 
  MessageSquare, 
  Sun, 
  Moon, 
  User,
} from 'lucide-react'
import { MdSpaceDashboard } from "react-icons/md";
import { useNavigate } from 'react-router-dom';


const notification = [
  {
    id: 1,
    type: "info",
    message: "Welcome to the dashboard! Here's a quick tour.",
    timestamp: "2025-05-06T09:00:00Z",
    isRead: false,
    link: "/tour"
  },
  {
    id: 2,
    type: "success",
    message: "Your profile has been updated successfully.",
    timestamp: "2025-05-05T17:45:00Z",
    isRead: false,
    link: "/profile"
  },
  {
    id: 3,
    type: "warning",
    message: "Your password will expire in 3 days.",
    timestamp: "2025-05-04T12:30:00Z",
    isRead: false,
    link: "/settings/security"
  },
  {
    id: 4,
    type: "error",
    message: "Failed to sync data. Please try again.",
    timestamp: "2025-05-03T16:20:00Z",
    isRead: true,
    link: "/sync"
  },
  {
    id: 5,
    type: "info",
    message: "New comment on your post.",
    timestamp: "2025-05-03T08:15:00Z",
    isRead: true,
    link: "/posts/123/comments"
  },
  {
    id: 6,
    type: "success",
    message: "Payment of $49.99 received.",
    timestamp: "2025-05-02T20:05:00Z",
    isRead: false,
    link: "/billing"
  },
  {
    id: 7,
    type: "warning",
    message: "Storage is 90% full.",
    timestamp: "2025-05-02T14:50:00Z",
    isRead: false,
    link: "/storage"
  },
  {
    id: 8,
    type: "error",
    message: "Unable to send email verification.",
    timestamp: "2025-05-01T11:10:00Z",
    isRead: true,
    link: "/settings/email"
  },
  {
    id: 9,
    type: "info",
    message: "New friend request received.",
    timestamp: "2025-05-01T09:00:00Z",
    isRead: false,
    link: "/friends"
  },
  {
    id: 10,
    type: "success",
    message: "Your report is ready to download.",
    timestamp: "2025-04-30T18:30:00Z",
    isRead: false,
    link: "/reports/2025/april"
  },
  {
    id: 11,
    type: "warning",
    message: "Unusual login attempt detected.",
    timestamp: "2025-04-30T07:45:00Z",
    isRead: true,
    link: "/security"
  },
  {
    id: 12,
    type: "error",
    message: "Server error: could not fetch data.",
    timestamp: "2025-04-29T22:20:00Z",
    isRead: true,
    link: "/status"
  },
  {
    id: 13,
    type: "info",
    message: "New version 2.1.0 is available.",
    timestamp: "2025-04-29T10:00:00Z",
    isRead: false,
    link: "/updates"
  },
  {
    id: 14,
    type: "success",
    message: "Subscription renewed until June 2025.",
    timestamp: "2025-04-28T16:40:00Z",
    isRead: false,
    link: "/subscription"
  },
  {
    id: 15,
    type: "warning",
    message: "Low battery on your device.",
    timestamp: "2025-04-28T08:20:00Z",
    isRead: true,
    link: "/devices"
  },
  {
    id: 16,
    type: "error",
    message: "Payment failed: card declined.",
    timestamp: "2025-04-27T19:55:00Z",
    isRead: true,
    link: "/billing"
  },
  {
    id: 17,
    type: "info",
    message: "You’ve been mentioned in a comment.",
    timestamp: "2025-04-27T12:10:00Z",
    isRead: false,
    link: "/comments/456"
  },
  {
    id: 18,
    type: "success",
    message: "Backup completed successfully.",
    timestamp: "2025-04-26T23:05:00Z",
    isRead: true,
    link: "/backups"
  },
  {
    id: 19,
    type: "warning",
    message: "API rate limit nearing threshold.",
    timestamp: "2025-04-26T15:30:00Z",
    isRead: false,
    link: "/api/dashboard"
  },
  {
    id: 20,
    type: "error",
    message: "Failed to upload file “report.pdf”.",
    timestamp: "2025-04-25T10:50:00Z",
    isRead: true,
    link: "/uploads"
  }
];
function Header({ toggleSidebar, isSidebarCollapsed, isDarkMode, setIsDarkMode }) {
  // Notification state
  const [notifications, setNotifications] = useState([notification])
  const [running, setRunning] = useState(false)
  const [showProfile, setShowProfile] = useState(false) // Add this line
  const intervalRef = useRef(null)
   console.log("notification",notifications);
   
  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', isDarkMode)
  }, [isDarkMode])

  // Cleanup interval on unmount
  useEffect(() => {
    return () => clearInterval(intervalRef.current)
  }, [])

  const handleBellClick = () => {
    if (running) return // prevent multiple runs
    // generate random count between 10 and 20
    const count = Math.floor(Math.random() * 11) + 10
    let sent = 0
    setRunning(true)
    intervalRef.current = setInterval(() => {
      sent++
      setNotifications(prev => [...prev, `Notification #${sent}`])
      if (sent >= count) {
        clearInterval(intervalRef.current)
        setRunning(false)
      }
    }, 500) // one every 500ms
  }

  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      const userData = JSON.parse(localStorage.getItem('user'));
      setUser(userData);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      <header className={`h-16 bg-background border-b border-border flex items-center justify-between px-4 fixed top-0 z-50 transition-all duration-300 ${isSidebarCollapsed ? 'left-20' : 'left-64'} right-0`}>
        <div className="flex items-center">
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <MdSpaceDashboard className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <button onClick={handleBellClick} className="p-2 hover:bg-muted rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          <button className="p-2 hover:bg-muted rounded-lg transition-colors relative">
            <MessageSquare className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
          </button>

          <button 
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            onClick={() => setIsDarkMode(!isDarkMode)}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button className="flex items-center space-x-2 p-2 hover:bg-muted rounded-lg transition-colors" onClick={() => setShowProfile(!showProfile)}>
            <User className="w-5 h-5" />
            <span>Profile</span>
          </button>
          {showProfile && (
            <div className="absolute right-4 top-16 bg-white border rounded-lg shadow-lg p-4 z-50 min-w-[220px]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-500" />
                </div>
                <div>
                  <div className="font-bold text-lg">{user?.name || 'N/A'}</div>
                  <div className="text-sm text-gray-500">{user?.role || 'N/A'}</div>
                </div>
              </div>
              <div className="text-sm text-gray-700 mb-4">{user?.email || 'N/A'}</div>
              <button
                onClick={handleLogout}
                className="w-full py-2 px-4 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Notification container */}
      <div className="fixed bottom-4 right-4 flex flex-col-reverse space-y-2">
        {notifications.map((msg, idx) => (
          <div key={idx} className="mb-2 p-3 bg-white border border-gray-200 rounded-lg shadow-md animate-slide-up">
            <h1 className='text-md text-black'>{msg.massage}</h1>
          </div>
        ))}
      </div>
    </>
  )
}

export default Header;
