[English](./README_en.md) | 日本語

# toml GUI editor for alacritty

`alacritty.toml` の設定（色・ウィンドウ・フォント・カーソル・キー設定など）をGUIで細かく編集できるツールです。

Linux（Arch Linux 等）および Windows でのビルド・動作に対応しています。

## 主な機能

- `alacritty.toml` の全セクションをGUIで編集可能
- 既存ファイルのコメントや構造を壊さずに保存（`toml_edit` 使用）
- 変更の即時自動保存＆Alacrittyへのリアルタイム反映（`Auto` モード）
- カラーピッカー搭載（`CellForeground` / `CellBackground` / `None` 対応）
- システムフォント・利用可能シェルの自動取得
- キーバインドのキー取得（録画）入力
- ライト／ダークテーマ、English／日本語 の切り替えに対応（`General` から変更可能）

## インストール方法

### Releases から導入する場合

1. このページの右側にある **Releases** を開きます。
2. お使いのOSに合ったzipファイル（またはパッケージ）をダウンロードして、解凍（展開）してください。

### ソースコードからビルドする場合（Arch Linux 等）

1. 必要なパッケージを導入します。

```bash
sudo pacman -Syu --needed base-devel curl wget file openssl appmenu-gtk-module libappindicator-gtk3 librsvg webkit2gtk-4.1 fontconfig nodejs npm rustup
rustup default stable
```

2. 依存関係をインストールしてビルドします。

```bash
npm install
npm run tauri build
```

ビルドが完了すると `src-tauri/target/release/alacritty-configurator` が生成されます。

## 起動方法

### Linuxの場合

1. ターミナルを起動し、解凍したフォルダ（または `src-tauri/target/release`）に移動します。
（フォルダへの移動方法がわからない場合は **ヘルプ** をご確認ください）

2. 以下のコマンドを順に実行して、アプリを起動してください。

```bash
chmod +x alacritty-configurator
./alacritty-configurator
```

開発モードで起動する場合はプロジェクトフォルダで以下を実行します：

```bash
npm run tauri dev
```

### Windowsの場合

1. 解凍したフォルダを開きます。
2. `alacritty-configurator.exe` ファイルをダブルクリックしてアプリを起動してください。
（Windowsの保護機能が起動する可能性がございます。その場合の起動方法につきましては **ヘルプ** をご確認ください）

## ヘルプ

**Linuxでのフォルダへの移動方法がわからない場合**

1. 解凍した `alacritty-configurator` フォルダを `home`（ホームディレクトリ）へ移動させてください。
2. ターミナルに以下のコマンドを入力すると、フォルダへ移動することができます。

```bash
cd ~/alacritty-configurator
```

**Windowsの保護機能が起動する場合**

1. 「詳細情報」をクリックします。
2. 「実行」をクリックしてください。

**Linux（Wayland環境等）で画面が真っ白になる場合**

環境変数を付けて起動してみてください。

```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 ./alacritty-configurator
```

**自動反映が動かない場合**

`alacritty.toml` 内の `live_config_reload` が `false` になっているとAlacritty本体が変更を監視しません。アプリ内の `General` → `Alacritty Watch`（`general.live_config_reload`）をオンにして、Alacrittyを一度開き直してください。

##### 最新バージョンの確認やアップデートにつきましては、このGitHubリポジトリをご確認ください。
