

import { useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  const getPageTitle = () => {
    switch (location.pathname) {
      case '/': return 'لوحة التحكم';
      case '/products': return 'المنتجات';
      case '/orders': return 'الطلبات';
      case '/reports': return 'التقارير';
      case '/settings': return 'الإعدادات';
      default: return 'لوحة التحكم';
    }
  };

  return (
    <header className="header">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h3 className="mb-0 fw-bold">{getPageTitle()}</h3>
          </div>
          <div className="col-md-6 text-start">
            <div className="d-flex align-items-center justify-content-start gap-3">
              <div className="search-box">
                <input
                  type="text"
                  className="form-control"
                  placeholder="بحث..."
                />
              </div>
              <div className="dropdown">
                <button
                  className="btn btn-light dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <i className="bi bi-person-circle me-2"></i>
                  المستخدم
                </button>
                <ul className="dropdown-menu">
                  <li><a className="dropdown-item" href="#">الملف الشخصي</a></li>
                  <li><hr className="dropdown-divider" /></li>
                  <li><a className="dropdown-item" href="#">تسجيل الخروج</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
