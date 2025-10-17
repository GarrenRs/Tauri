
use rusqlite::{Connection, Result, params};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;

#[derive(Debug, Serialize, Deserialize)]
pub struct Product {
    pub id: i32,
    pub name: String,
    pub description: String,
    pub price: f64,
    pub quantity: i32,
    pub category: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Order {
    pub id: i32,
    pub customer_name: String,
    pub amount: f64,
    pub status: String,
    pub created_at: String,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct Settings {
    pub company_name: String,
    pub logo: String,
    pub auto_save: bool,
    pub language: String,
}

fn get_db_path() -> PathBuf {
    let mut path = dirs::data_dir().unwrap();
    path.push("sales_inventory");
    std::fs::create_dir_all(&path).unwrap();
    path.push("database.db");
    path
}

pub fn init_database() -> Result<()> {
    let conn = Connection::open(get_db_path())?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            quantity INTEGER NOT NULL,
            category TEXT NOT NULL
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            amount REAL NOT NULL,
            status TEXT NOT NULL DEFAULT 'pending',
            created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )",
        [],
    )?;

    conn.execute(
        "CREATE TABLE IF NOT EXISTS settings (
            id INTEGER PRIMARY KEY CHECK (id = 1),
            company_name TEXT,
            logo TEXT,
            auto_save INTEGER DEFAULT 1,
            language TEXT DEFAULT 'ar'
        )",
        [],
    )?;

    // Insert default settings if not exists
    conn.execute(
        "INSERT OR IGNORE INTO settings (id, company_name, logo, auto_save, language) 
         VALUES (1, 'شركتي', '', 1, 'ar')",
        [],
    )?;

    Ok(())
}

#[tauri::command]
pub fn get_products() -> Result<Vec<Product>, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    let mut stmt = conn.prepare("SELECT id, name, description, price, quantity, category FROM products")
        .map_err(|e| e.to_string())?;

    let products = stmt.query_map([], |row| {
        Ok(Product {
            id: row.get(0)?,
            name: row.get(1)?,
            description: row.get(2)?,
            price: row.get(3)?,
            quantity: row.get(4)?,
            category: row.get(5)?,
        })
    }).map_err(|e| e.to_string())?
    .collect::<Result<Vec<_>, _>>()
    .map_err(|e| e.to_string())?;

    Ok(products)
}

#[tauri::command]
pub fn add_product(name: String, description: String, price: f64, quantity: i32, category: String) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute(
        "INSERT INTO products (name, description, price, quantity, category) VALUES (?1, ?2, ?3, ?4, ?5)",
        params![name, description, price, quantity, category],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn update_product(id: i32, name: String, description: String, price: f64, quantity: i32, category: String) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute(
        "UPDATE products SET name=?1, description=?2, price=?3, quantity=?4, category=?5 WHERE id=?6",
        params![name, description, price, quantity, category, id],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn delete_product(id: i32) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute("DELETE FROM products WHERE id=?1", params![id])
        .map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn get_orders() -> Result<Vec<Order>, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    let mut stmt = conn.prepare("SELECT id, customer_name, amount, status, created_at FROM orders")
        .map_err(|e| e.to_string())?;

    let orders = stmt.query_map([], |row| {
        Ok(Order {
            id: row.get(0)?,
            customer_name: row.get(1)?,
            amount: row.get(2)?,
            status: row.get(3)?,
            created_at: row.get(4)?,
        })
    }).map_err(|e| e.to_string())?
    .collect::<Result<Vec<_>, _>>()
    .map_err(|e| e.to_string())?;

    Ok(orders)
}

#[tauri::command]
pub fn create_order(customer_name: String, amount: f64) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute(
        "INSERT INTO orders (customer_name, amount, status) VALUES (?1, ?2, 'pending')",
        params![customer_name, amount],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn update_order_status(id: i32, status: String) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute(
        "UPDATE orders SET status=?1 WHERE id=?2",
        params![status, id],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn get_settings() -> Result<Settings, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    let mut stmt = conn.prepare("SELECT company_name, logo, auto_save, language FROM settings WHERE id=1")
        .map_err(|e| e.to_string())?;

    let settings = stmt.query_row([], |row| {
        Ok(Settings {
            company_name: row.get(0)?,
            logo: row.get(1)?,
            auto_save: row.get::<_, i32>(2)? == 1,
            language: row.get(3)?,
        })
    }).map_err(|e| e.to_string())?;

    Ok(settings)
}

#[tauri::command]
pub fn save_settings(settings: Settings) -> Result<bool, String> {
    let conn = Connection::open(get_db_path()).map_err(|e| e.to_string())?;
    conn.execute(
        "UPDATE settings SET company_name=?1, logo=?2, auto_save=?3, language=?4 WHERE id=1",
        params![settings.company_name, settings.logo, settings.auto_save as i32, settings.language],
    ).map_err(|e| e.to_string())?;

    Ok(true)
}

#[tauri::command]
pub fn export_report_pdf(date_from: String, date_to: String) -> Result<bool, String> {
    // Implementation for PDF export would go here
    // This is a placeholder
    println!("Exporting PDF report from {} to {}", date_from, date_to);
    Ok(true)
}

#[tauri::command]
pub fn export_report_excel(date_from: String, date_to: String) -> Result<bool, String> {
    // Implementation for Excel export would go here
    // This is a placeholder
    println!("Exporting Excel report from {} to {}", date_from, date_to);
    Ok(true)
}
