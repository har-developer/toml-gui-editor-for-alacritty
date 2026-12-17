English | [日本語](./README.md)

# toml GUI editor for alacritty

A lightweight, minimalist GUI configurator for editing `alacritty.toml` (colors, window, font, cursor, keybindings, and more).

Supports Linux (such as Arch Linux) and Windows.

## Features

- Full GUI configuration for all `alacritty.toml` sections
- Preserves existing TOML comments and structure using `toml_edit`
- Instant auto-save and live reload support (`Auto` mode)
- Built-in color picker (`CellForeground` / `CellBackground` / `None` supported)
- Automatic detection of system fonts and available shells
- Interactive keybinding recorder
- Light / Dark theme and English / Japanese UI switchable in `General`

## Installation

### From Releases

1. Open **Releases** on the right side of this page.
2. Download and extract the zip archive (or package) for your OS.

### Build from Source (Arch Linux)

1. Install required system packages:

```bash
sudo pacman -Syu --needed base-devel curl wget file openssl appmenu-gtk-module libappindicator-gtk3 librsvg webkit2gtk-4.1 fontconfig nodejs npm rustup
rustup default stable
```

2. Install dependencies and build:

```bash
npm install
npm run tauri build
```

The binary will be generated at `src-tauri/target/release/alacritty-configurator`.

## How to Launch

### Linux

1. Open a terminal and move to the extracted folder (or `src-tauri/target/release`).
(If you don't know how to navigate to the folder, check **Help** below.)

2. Run the following commands in order:

```bash
chmod +x alacritty-configurator
./alacritty-configurator
```

To run in development mode from the project root:

```bash
npm run tauri dev
```

### Windows

1. Open the extracted folder.
2. Double-click `alacritty-configurator.exe` to launch the application.
(Windows SmartScreen may appear; see **Help** below if it does.)

## Help

**How to navigate to the folder on Linux**

1. Move the extracted `alacritty-configurator` folder into your `home` directory.
2. Enter the following command in your terminal:

```bash
cd ~/alacritty-configurator
```

**If Windows SmartScreen protection appears**

1. Click "More info".
2. Click "Run anyway".

**If the window renders blank on Linux (Wayland)**

Try launching with the following environment variable:

```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 ./alacritty-configurator
```

**If live reload does not apply changes**

If `live_config_reload` is set to `false` in `alacritty.toml`, Alacritty will not watch for file changes. Enable `General` -> `Alacritty Watch` (`general.live_config_reload`) and restart Alacritty.

##### Please check this GitHub repository for the latest releases and updates.
