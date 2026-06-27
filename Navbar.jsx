import React from 'react';
import { LayoutDashboard, CheckSquare, BookOpen, FileText } from 'lucide-react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'todos', name: 'To-Do List', icon: CheckSquare },
    { id: 'notes', name: 'Diary / Notes', icon: BookOpen },
    { id: 'documents', name: 'Documents', icon: FileText },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="avatar">W</div>
        <span className="sidebar-logo">MyWorkspace</span>
      </div>
      
      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.id} className="sidebar-item">
              <button
                className={`sidebar-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={18} />
                {item.name}
              </button>
            </div>
          );
        })}
      </nav>
      
      <div className="sidebar-footer">
        <p>Internship Project</p>
        <p>&copy; {new Date().getFullYear()}</p>
      </div>
    </aside>
  );
};

export default Navbar;
