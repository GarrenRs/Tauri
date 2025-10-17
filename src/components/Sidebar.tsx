
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', icon: 'bi-house-door-fill', label: 'لوحة التحكم' },
    { path: '/products', icon: 'bi-box-seam', label: 'المنتجات' },
    { path: '/orders', icon: 'bi-receipt', label: 'الطلبات' },
    { path: '/reports', icon: 'bi-bar-chart-fill', label: 'التقارير' },
    { path: '/settings', icon: 'bi-gear-fill', label: 'الإعدادات' }
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header mb-4">
        <h4 className="text-white fw-bold">
          <i className="bi bi-shop me-2"></i>
          نظام المبيعات
        </h4>
      </div>
      <nav>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <i className={`bi ${item.icon} me-2`}></i>
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
