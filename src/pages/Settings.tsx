import React, { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/tauri';

const Settings = () => {
  const [settings, setSettings] = useState({
    company_name: '',
    logo: '',
    auto_save: true,
    language: 'ar'
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const result = await invoke('get_settings');
      setSettings(result as any);
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await invoke('save_settings', { settings });
      alert('تم حفظ الإعدادات بنجاح');
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  return (
    <div>
      <h4 className="mb-4">الإعدادات</h4>

      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">اسم الشركة</label>
              <input
                type="text"
                className="form-control"
                value={settings.company_name}
                onChange={(e) => setSettings({ ...settings, company_name: e.target.value })}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">شعار الشركة</label>
              <input
                type="text"
                className="form-control"
                value={settings.logo}
                onChange={(e) => setSettings({ ...settings, logo: e.target.value })}
                placeholder="رابط الشعار"
              />
            </div>
            <div className="mb-3 form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="autoSave"
                checked={settings.auto_save}
                onChange={(e) => setSettings({ ...settings, auto_save: e.target.checked })}
              />
              <label className="form-check-label" htmlFor="autoSave">
                حفظ البيانات تلقائياً
              </label>
            </div>
            <div className="mb-3">
              <label className="form-label">اللغة</label>
              <select
                className="form-select"
                value={settings.language}
                disabled
              >
                <option value="ar">العربية</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-save me-2"></i>
              حفظ الإعدادات
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;