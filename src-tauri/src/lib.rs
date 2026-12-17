mod commands;
mod toml_manager;

use commands::alacritty_cli::{get_alacritty_version, spawn_alacritty_test};
use commands::config_io::{
    get_config_paths, load_alacritty_config, preview_generated_toml, save_alacritty_config,
    save_raw_toml,
};
use commands::system_info::{get_available_shells, get_font_styles, get_system_fonts};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            get_config_paths,
            load_alacritty_config,
            preview_generated_toml,
            save_alacritty_config,
            save_raw_toml,
            get_system_fonts,
            get_font_styles,
            get_available_shells,
            get_alacritty_version,
            spawn_alacritty_test,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
