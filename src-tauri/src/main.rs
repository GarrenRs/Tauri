
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod services;

use services::{
    get_products, add_product, update_product, delete_product,
    get_orders, create_order, update_order_status,
    get_settings, save_settings,
    export_report_pdf, export_report_excel,
    init_database
};

fn main() {
    init_database().expect("Failed to initialize database");

    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_products,
            add_product,
            update_product,
            delete_product,
            get_orders,
            create_order,
            update_order_status,
            get_settings,
            save_settings,
            export_report_pdf,
            export_report_excel
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
