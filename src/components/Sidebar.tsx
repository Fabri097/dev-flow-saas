import { LayoutDashboard, CheckSquare, Settings, Users, BarChart3 } from 'lucide-react';

export const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">DF</div>
        <span>DevFlow</span>
      </div>

      <nav className="nav-groups">
        <div className="group-label">Principal</div>
        <div className="nav-item active">
          <LayoutDashboard size={20} />
          <span>Tablero</span>
        </div>
        <div className="nav-item">
          <CheckSquare size={20} />
          <span>Mis Tareas</span>
        </div>
        
        <div className="group-label">Administración</div>
        <div className="nav-item">
          <Users size={20} />
          <span>Equipo</span>
        </div>
        <div className="nav-item">
          <BarChart3 size={20} />
          <span>Reportes</span>
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="nav-item">
          <Settings size={20} />
          <span>Ajustes</span>
        </div>
      </div>
    </aside>
  );
};