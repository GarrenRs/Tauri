import React, { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/tauri';
import DataTable from '../components/DataTable';

interface Order {
  id: number;
  customer_name: string;
  amount: number;
  status: string;
  created_at: string;
}

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: '',
    amount: 0
  });

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const result = await invoke('get_orders');
      setOrders(result as Order[]);
    } catch (error) {
      console.error('Error loading orders:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await invoke('create_order', formData);
      loadOrders();
      setShowModal(false);
      setFormData({ customer_name: '', amount: 0 });
      alert('تم إنشاء الطلب بنجاح');
    } catch (error) {
      console.error('Error creating order:', error);
    }
  };

  const columns = [
    { key: 'id', label: 'رقم الطلب' },
    { key: 'customer_name', label: 'اسم العميل' },
    { key: 'amount', label: 'المبلغ' },
    { key: 'status', label: 'الحالة' },
    { key: 'created_at', label: 'التاريخ' }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="mb-0">إدارة الطلبات</h4>
        <button
          className="btn btn-primary"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          إنشاء طلب جديد
        </button>
      </div>

      <div className="card">
        <div className="card-body">
          <DataTable columns={columns} data={orders} />
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">إنشاء طلب جديد</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">اسم العميل</label>
                    <input
                      type="text"
                      className="form-control"
                      value={formData.customer_name}
                      onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">المبلغ</label>
                    <input
                      type="number"
                      className="form-control"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                      required
                    />
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowModal(false)}
                  >
                    إلغاء
                  </button>
                  <button type="submit" className="btn btn-primary">
                    حفظ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;