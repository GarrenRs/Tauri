
import { useState } from 'react';
import { invoke } from '@tauri-apps/api/tauri';

const Reports = () => {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const exportToPDF = async () => {
    try {
      await invoke('export_report_pdf', { dateFrom, dateTo });
      alert('تم تصدير التقرير بصيغة PDF بنجاح');
    } catch (error) {
      console.error('Error exporting PDF:', error);
      alert('حدث خطأ أثناء تصدير التقرير');
    }
  };

  const exportToExcel = async () => {
    try {
      await invoke('export_report_excel', { dateFrom, dateTo });
      alert('تم تصدير التقرير بصيغة Excel بنجاح');
    } catch (error) {
      console.error('Error exporting Excel:', error);
      alert('حدث خطأ أثناء تصدير التقرير');
    }
  };

  return (
    <div>
      <h4 className="mb-4">التقارير</h4>

      <div className="card">
        <div className="card-body">
          <h5 className="card-title mb-4">تصدير التقارير</h5>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label className="form-label">من تاريخ</label>
              <input
                type="date"
                className="form-control"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">إلى تاريخ</label>
              <input
                type="date"
                className="form-control"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
              />
            </div>
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-danger" onClick={exportToPDF}>
              <i className="bi bi-file-pdf me-2"></i>
              تصدير PDF
            </button>
            <button className="btn btn-success" onClick={exportToExcel}>
              <i className="bi bi-file-excel me-2"></i>
              تصدير Excel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
