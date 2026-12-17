use std::process::Command;

#[tauri::command]
pub fn get_alacritty_version() -> Result<String, String> {
    let output = Command::new("alacritty")
        .arg("--version")
        .output()
        .map_err(|e| format!("alacrittyコマンドが見つかりません: {}", e))?;

    if output.status.success() {
        Ok(String::from_utf8_lossy(&output.stdout).trim().to_string())
    } else {
        Err(String::from_utf8_lossy(&output.stderr).trim().to_string())
    }
}

#[tauri::command]
pub fn spawn_alacritty_test(config_path: Option<String>) -> Result<(), String> {
    let mut cmd = Command::new("alacritty");
    if let Some(path) = config_path {
        if !path.trim().is_empty() {
            cmd.arg("--config-file").arg(path);
        }
    }
    cmd.spawn()
        .map_err(|e| format!("Alacrittyの起動に失敗しました: {}", e))?;
    Ok(())
}
