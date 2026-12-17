# toml GUI editor for alacritty

A lightweight, minimalist GUI configurator for alacritty.toml built with Tauri v2, Rust, React, and TypeScript.

## Features

- Full configuration support for alacritty.toml
- Preserves existing TOML comments and structure using toml_edit
- Instant auto-save and live reload support
- Color picker with CellForeground / CellBackground / None support
- System font and shell detection
- Keybinding recorder
- Light / Dark theme and English / Japanese UI switchable in General

## Development (Arch Linux)

    npm install
    npm run tauri dev

## Build

    npm run tauri build
