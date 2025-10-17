
import { useEffect, useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0
  });
  const [recentOrders, setRecentOrders] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const products = await invoke('get_products');
      const orders = await invoke('get_orders');
      
      setStats({
        totalProducts: (products as any[]).length,
        totalOrders: (orders as any[]).length,
        totalRevenue: (orders as any[]).reduce((sum, order) => sum + order.amount, 0)
      });
      
      setRecentOrders((orders as any[]).slice(0, 5));
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const pieData = {
    labels: ['المنتجات', 'الطلبات'],
    datasets: [{
      data: [stats.totalProducts, stats.totalOrders],
      backgroundColor: ['#0d6efd', '#198754'],
    }]
  };

  const barData = {
    labels: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'],
    datasets: [{
      label: 'الإيرادات الشهرية',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      backgroundColor: '#0d6efd',
    }]
  };

  return (
    <div>
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card stat-card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2">عدد المنتجات</h6>
                  <h2 className="card-title mb-0">{stats.totalProducts}</h2>
                </div>
                <i className="bi bi-box-seam fs-1"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2">عدد الطلبات</h6>
                  <h2 className="card-title mb-0">{stats.totalOrders}</h2>
                </div>
                <i className="bi bi-receipt fs-1"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card stat-card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2">الإيرادات الإجمالية</h6>
                  <h2 className="card-title mb-0">{stats.totalRevenue.toLocaleString()} ريال</h2>
                </div>
                <i className="bi bi-cash-stack fs-1"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-4 mb-4">
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">توزيع البيانات</h5>
              <Pie data={pieData} />
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title mb-4">الإيرادات الشهرية</h5>
              <Bar data={barData} />
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-4">آخر الطلبات</h5>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>رقم الطلب</th>
                  <th>اسم العميل</th>
                  <th>المبلغ</th>
                  <th>الحالة</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order: any) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{order.customer_name}</td>
                    <td>{order.amount} ريال</td>
                    <td>
                      <span className={`badge ${order.status === 'completed' ? 'bg-success' : 'bg-warning'}`}>
                        {order.status === 'completed' ? 'مكتمل' : 'قيد التنفيذ'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
