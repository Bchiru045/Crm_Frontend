import React from 'react'

function Footer({ isSidebarCollapsed }) {
  return (
    <footer className={`h-12 bg-background border-t border-border flex items-center justify-center fixed bottom-0 z-50 transition-all duration-300 ${isSidebarCollapsed ? 'left-20' : 'left-64'} right-0`}>
      <p className="text-sm text-muted-foreground">© 2024 CRM System. All rights reserved.</p>
    </footer>
  )
}

export default Footer