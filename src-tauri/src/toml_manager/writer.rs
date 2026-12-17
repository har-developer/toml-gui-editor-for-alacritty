use serde_json::Value;
use std::collections::HashSet;
use toml_edit::{Array, ArrayOfTables, DocumentMut, Item, Table, Value as TomlValue};

fn json_scalar_or_array_to_toml_value(val: &Value) -> Option<TomlValue> {
    match val {
        Value::Bool(b) => Some(TomlValue::from(*b)),
        Value::Number(n) => {
            if let Some(i) = n.as_i64() {
                Some(TomlValue::from(i))
            } else {
                n.as_f64().map(TomlValue::from)
            }
        }
        Value::String(s) => Some(TomlValue::from(s.as_str())),
        Value::Array(arr) => {
            let mut toml_arr = Array::new();
            for item in arr {
                if let Some(tv) = json_scalar_or_array_to_toml_value(item) {
                    toml_arr.push(tv);
                } else if let Value::Object(map) = item {
                    let mut inline = toml_edit::InlineTable::new();
                    for (k, v) in map {
                        if let Some(tv) = json_scalar_or_array_to_toml_value(v) {
                            inline.insert(k, tv);
                        }
                    }
                    toml_arr.push(TomlValue::InlineTable(inline));
                }
            }
            Some(TomlValue::Array(toml_arr))
        }
        _ => None,
    }
}

fn json_to_toml_item(val: &Value) -> Option<Item> {
    match val {
        Value::Null => None,
        Value::Object(map) => {
            let mut table = Table::new();
            for (k, v) in map {
                if let Some(item) = json_to_toml_item(v) {
                    table.insert(k, item);
                }
            }
            Some(Item::Table(table))
        }
        Value::Array(arr) => {
            let all_objects = !arr.is_empty() && arr.iter().all(|v| v.is_object());
            if all_objects {
                let mut aot = ArrayOfTables::new();
                for elem in arr {
                    if let Value::Object(map) = elem {
                        let mut table = Table::new();
                        for (k, v) in map {
                            if let Some(item) = json_to_toml_item(v) {
                                table.insert(k, item);
                            }
                        }
                        aot.push(table);
                    }
                }
                Some(Item::ArrayOfTables(aot))
            } else {
                json_scalar_or_array_to_toml_value(val).map(Item::Value)
            }
        }
        _ => json_scalar_or_array_to_toml_value(val).map(Item::Value),
    }
}

fn sync_table(table: &mut Table, new_obj: &serde_json::Map<String, Value>) {
    let target_keys: HashSet<&String> = new_obj
        .iter()
        .filter(|(_, v)| !v.is_null())
        .map(|(k, _)| k)
        .collect();

    let existing_keys: Vec<String> = table.iter().map(|(k, _)| k.to_string()).collect();
    for key in existing_keys {
        if !target_keys.contains(&key) {
            table.remove(&key);
        }
    }

    for (key, val) in new_obj {
        if val.is_null() {
            continue;
        }

        if let Value::Object(sub_map) = val {
            if sub_map.is_empty() || sub_map.values().all(|v| v.is_null()) {
                table.remove(key);
                continue;
            }

            if let Some(existing) = table.get_mut(key) {
                if let Some(sub_table) = existing.as_table_mut() {
                    sync_table(sub_table, sub_map);
                    continue;
                }
            }
            let mut new_sub_table = Table::new();
            sync_table(&mut new_sub_table, sub_map);
            if !new_sub_table.is_empty() {
                table.insert(key, Item::Table(new_sub_table));
            }
        } else if let Some(new_item) = json_to_toml_item(val) {
            if let Some(existing) = table.get_mut(key) {
                match (existing, new_item) {
                    (Item::Value(old_val), Item::Value(mut new_val)) => {
                        *new_val.decor_mut() = old_val.decor().clone();
                        *old_val = new_val;
                    }
                    (slot, replacement) => {
                        *slot = replacement;
                    }
                }
            } else {
                table.insert(key, new_item);
            }
        }
    }
}

pub fn merge_json_into_toml(existing_toml: &str, json_data: &Value) -> Result<String, String> {
    let mut doc = if existing_toml.trim().is_empty() {
        DocumentMut::new()
    } else {
        existing_toml
            .parse::<DocumentMut>()
            .map_err(|e| format!("既存TOMLの解析に失敗: {}", e))?
    };

    if let Value::Object(map) = json_data {
        sync_table(doc.as_table_mut(), map);
    } else {
        return Err("ルートデータはJSONオブジェクトである必要があります".to_string());
    }

    Ok(doc.to_string())
}
