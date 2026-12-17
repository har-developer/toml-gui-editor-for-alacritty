use font_kit::source::SystemSource;
use std::collections::{BTreeMap, BTreeSet};
use std::fs;
use std::path::Path;

#[tauri::command]
pub fn get_system_fonts() -> Result<Vec<String>, String> {
    let source = SystemSource::new();
    let families = source
        .all_families()
        .map_err(|e| format!("フォント取得エラー: {:?}", e))?;

    let unique: BTreeSet<String> = families.into_iter().collect();
    Ok(unique.into_iter().collect())
}

#[tauri::command]
pub fn get_font_styles(family: String) -> Vec<String> {
    let source = SystemSource::new();
    let mut styles = BTreeSet::new();

    if let Ok(handle) = source.select_family_by_name(&family) {
        for font_handle in handle.fonts() {
            if let Ok(font) = font_handle.load() {
                let props = font.properties();
                let weight = props.weight.0;
                let style = format!("{:?}", props.style);
                let label = match (weight as i32, style.as_str()) {
                    (w, "Normal") if w <= 350 => "Light",
                    (w, "Normal") if w <= 450 => "Regular",
                    (w, "Normal") if w <= 550 => "Medium",
                    (w, "Normal") if w <= 650 => "SemiBold",
                    (w, "Normal") if w <= 750 => "Bold",
                    (_, "Normal") => "ExtraBold",
                    (w, "Italic") if w <= 450 => "Italic",
                    (_, "Italic") => "Bold Italic",
                    (_, "Oblique") => "Oblique",
                    _ => "Regular",
                };
                styles.insert(label.to_string());
            }
        }
    }

    if styles.is_empty() {
        vec![
            "Regular".to_string(),
            "Bold".to_string(),
            "Italic".to_string(),
            "Bold Italic".to_string(),
        ]
    } else {
        styles.into_iter().collect()
    }
}

#[tauri::command]
pub fn get_available_shells() -> Vec<String> {
    let ignored = ["nologin", "false", "true", "git-shell", "rbash", "halt", "shutdown"];
    let mut by_name: BTreeMap<String, String> = BTreeMap::new();

    if let Ok(content) = fs::read_to_string("/etc/shells") {
        for line in content.lines() {
            let trimmed = line.trim();
            if trimmed.is_empty() || trimmed.starts_with('#') {
                continue;
            }
            if let Some(name) = Path::new(trimmed).file_name().and_then(|n| n.to_str()) {
                if ignored.contains(&name) {
                    continue;
                }
                let normalized = format!("/bin/{}", name);
                let candidate = if trimmed.starts_with("/bin/") {
                    trimmed.to_string()
                } else if Path::new(&normalized).exists() {
                    normalized
                } else {
                    trimmed.to_string()
                };
                by_name
                    .entry(name.to_string())
                    .and_modify(|existing| {
                        if candidate.starts_with("/bin/") && !existing.starts_with("/bin/") {
                            *existing = candidate.clone();
                        }
                    })
                    .or_insert(candidate);
            }
        }
    }

    let shells: Vec<String> = by_name.into_values().collect();
    if shells.is_empty() {
        vec!["/bin/bash".to_string(), "/bin/zsh".to_string()]
    } else {
        shells
    }
}
