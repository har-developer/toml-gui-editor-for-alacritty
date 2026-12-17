use serde::Serialize;
use serde_json::Value;
use std::fs;
use std::path::{Path, PathBuf};

#[derive(Debug, Serialize)]
pub struct LoadedToml {
    pub path: String,
    pub exists: bool,
    pub raw_toml: String,
    pub data: Value,
    pub imported_files: Vec<ImportedFile>,
}

#[derive(Debug, Serialize)]
pub struct ImportedFile {
    pub original_spec: String,
    pub resolved_path: String,
    pub exists: bool,
    pub data: Value,
    pub raw_toml: String,
}

pub fn expand_tilde(path_str: &str) -> PathBuf {
    if let Some(stripped) = path_str.strip_prefix("~/") {
        if let Some(home) = dirs::home_dir() {
            return home.join(stripped);
        }
    } else if path_str == "~" {
        if let Some(home) = dirs::home_dir() {
            return home;
        }
    }
    PathBuf::from(path_str)
}

pub fn resolve_import_path(base_config_path: &Path, import_spec: &str) -> PathBuf {
    let expanded = expand_tilde(import_spec);
    if expanded.is_absolute() {
        expanded
    } else if let Some(parent) = base_config_path.parent() {
        parent.join(expanded)
    } else {
        expanded
    }
}

pub fn parse_toml_to_json(raw: &str) -> Result<Value, String> {
    if raw.trim().is_empty() {
        return Ok(Value::Object(serde_json::Map::new()));
    }
    toml::from_str::<Value>(raw).map_err(|e| format!("TOMLパースエラー: {}", e))
}

pub fn load_toml_file(path: &Path) -> Result<LoadedToml, String> {
    let path_str = path.to_string_lossy().to_string();
    if !path.exists() {
        return Ok(LoadedToml {
            path: path_str,
            exists: false,
            raw_toml: String::new(),
            data: Value::Object(serde_json::Map::new()),
            imported_files: vec![],
        });
    }

    let raw_toml = fs::read_to_string(path)
        .map_err(|e| format!("ファイル読み込みエラー ({}): {}", path_str, e))?;
    let data = parse_toml_to_json(&raw_toml)?;

    let mut import_specs: Vec<String> = vec![];
    if let Some(imports) = data
        .get("general")
        .and_then(|g| g.get("import"))
        .and_then(|i| i.as_array())
    {
        for item in imports {
            if let Some(s) = item.as_str() {
                import_specs.push(s.to_string());
            }
        }
    } else if let Some(imports) = data.get("import").and_then(|i| i.as_array()) {
        for item in imports {
            if let Some(s) = item.as_str() {
                import_specs.push(s.to_string());
            }
        }
    }

    let mut imported_files = vec![];
    for spec in import_specs {
        let resolved = resolve_import_path(path, &spec);
        let resolved_str = resolved.to_string_lossy().to_string();
        if resolved.exists() {
            let imp_raw = fs::read_to_string(&resolved).unwrap_or_default();
            let imp_data = parse_toml_to_json(&imp_raw)
                .unwrap_or_else(|_| Value::Object(serde_json::Map::new()));
            imported_files.push(ImportedFile {
                original_spec: spec,
                resolved_path: resolved_str,
                exists: true,
                data: imp_data,
                raw_toml: imp_raw,
            });
        } else {
            imported_files.push(ImportedFile {
                original_spec: spec,
                resolved_path: resolved_str,
                exists: false,
                data: Value::Object(serde_json::Map::new()),
                raw_toml: String::new(),
            });
        }
    }

    Ok(LoadedToml {
        path: path_str,
        exists: true,
        raw_toml,
        data,
        imported_files,
    })
}
