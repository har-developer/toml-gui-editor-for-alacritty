use crate::toml_manager::parser::{load_toml_file, parse_toml_to_json, LoadedToml};
use crate::toml_manager::writer::merge_json_into_toml;
use serde::Serialize;
use serde_json::Value;
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Serialize)]
pub struct ConfigPathsInfo {
    pub primary_path: String,
    pub primary_exists: bool,
    pub detected_paths: Vec<String>,
}

pub fn get_default_alacritty_config_path() -> PathBuf {
    if let Some(config_dir) = dirs::config_dir() {
        config_dir.join("alacritty").join("alacritty.toml")
    } else if let Some(home) = dirs::home_dir() {
        home.join(".config").join("alacritty").join("alacritty.toml")
    } else {
        PathBuf::from("alacritty.toml")
    }
}

#[tauri::command]
pub fn get_config_paths() -> ConfigPathsInfo {
    let primary = get_default_alacritty_config_path();
    let mut candidates = vec![primary.clone()];

    if let Some(home) = dirs::home_dir() {
        candidates.push(home.join(".config/alacritty/alacritty.toml"));
        candidates.push(home.join(".alacritty.toml"));
    }
    candidates.push(PathBuf::from("/etc/alacritty/alacritty.toml"));

    let mut detected_paths = vec![];
    for p in candidates {
        let s = p.to_string_lossy().to_string();
        if p.exists() && !detected_paths.contains(&s) {
            detected_paths.push(s);
        }
    }

    ConfigPathsInfo {
        primary_path: primary.to_string_lossy().to_string(),
        primary_exists: primary.exists(),
        detected_paths,
    }
}

#[tauri::command]
pub fn load_alacritty_config(path: Option<String>) -> Result<LoadedToml, String> {
    let target = match path {
        Some(p) if !p.trim().is_empty() => PathBuf::from(p),
        _ => get_default_alacritty_config_path(),
    };
    load_toml_file(&target)
}

#[tauri::command]
pub fn preview_generated_toml(
    path: Option<String>,
    data: Value,
) -> Result<String, String> {
    let target = match path {
        Some(p) if !p.trim().is_empty() => PathBuf::from(p),
        _ => get_default_alacritty_config_path(),
    };

    let existing_raw = if target.exists() {
        fs::read_to_string(&target).unwrap_or_default()
    } else {
        String::new()
    };

    merge_json_into_toml(&existing_raw, &data)
}

#[tauri::command]
pub fn save_alacritty_config(
    path: Option<String>,
    data: Value,
    create_backup: Option<bool>,
) -> Result<LoadedToml, String> {
    let target = match path {
        Some(p) if !p.trim().is_empty() => PathBuf::from(p),
        _ => get_default_alacritty_config_path(),
    };

    if let Some(parent) = target.parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("ディレクトリ作成エラー: {}", e))?;
    }

    let existing_raw = if target.exists() {
        let content = fs::read_to_string(&target)
            .map_err(|e| format!("既存ファイル読み込みエラー: {}", e))?;

        if create_backup.unwrap_or(true) {
            let backup_path = PathBuf::from(format!("{}.bak", target.to_string_lossy()));
            let _ = fs::copy(&target, backup_path);
        }
        content
    } else {
        String::new()
    };

    let new_toml = merge_json_into_toml(&existing_raw, &data)?;

    parse_toml_to_json(&new_toml)?;

    fs::write(&target, new_toml)
        .map_err(|e| format!("ファイル保存エラー: {}", e))?;

    load_toml_file(&target)
}

#[tauri::command]
pub fn save_raw_toml(path: String, raw_toml: String) -> Result<LoadedToml, String> {
    parse_toml_to_json(&raw_toml)?;

    let target = PathBuf::from(&path);
    if let Some(parent) = target.parent() {
        fs::create_dir_all(parent)
            .map_err(|e| format!("ディレクトリ作成エラー: {}", e))?;
    }
    if target.exists() {
        let backup_path = PathBuf::from(format!("{}.bak", target.to_string_lossy()));
        let _ = fs::copy(&target, backup_path);
    }
    fs::write(&target, raw_toml).map_err(|e| format!("ファイル保存エラー: {}", e))?;
    load_toml_file(&target)
}
