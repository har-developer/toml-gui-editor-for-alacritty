[English](./README_en.md) | 日本語

# toml GUI editor for alacritty

`alacritty.toml` の設定（色・ウィンドウ・フォント・カーソル・キー設定など）をGUIで細かく編集できるツールです。

現在、**Releases** にて Linux（x86_64）用の実行バイナリを配布しています。（Windows 等で使いたい場合はソースからビルドが可能です）

## 主な機能

- `alacritty.toml` の全セクションをGUIで編集可能
- 既存ファイルのコメントや構造を壊さずに保存（`toml_edit` 使用）
- 変更の即時自動保存＆Alacrittyへのリアルタイム反映（`Auto` モード）
- カラーピッカー搭載（`CellForeground` / `CellBackground` / `None` 対応）
- システムフォント・利用可能シェルの自動取得
- キーバインドのキー取得（録画）入力
- ライト／ダークテーマ、English／日本語 の切り替えに対応（`General` から変更可能）

## インストール方法

1. このページの右側にある **Releases** を開きます。
2. 最新バージョンの `alacritty-configurator-linux-x86_64.zip` をダウンロードして、解凍（展開）してください。

## 起動方法

### Linuxの場合

1. ターミナルを起動し、解凍した `alacritty-configurator` フォルダに移動します。
（フォルダへの移動方法がわからない場合は **ヘルプ** をご確認ください）

2. 以下のコマンドを順に実行して、アプリを起動してください。

```bash
chmod +x alacritty-configurator
./alacritty-configurator
```

### ソースコードからビルドする場合（Linux / Windows）

ソースから自分でビルドしたい場合は、プロジェクトフォルダで以下を実行してください。

```bash
npm install
npm run tauri build -- --no-bundle
```

ビルドされたバイナリは `src-tauri/target/release/` に出力されます（Windowsの場合は `alacritty-configurator.exe` をダブルクリックして起動できます）。

## ヘルプ

**Linuxでのフォルダへの移動方法がわからない場合**

1. 解凍した `alacritty-configurator` フォルダを `home`（ホームディレクトリ）へ移動させてください。
2. ターミナルに以下のコマンドを入力すると、フォルダへ移動することができます。

```bash
cd ~/alacritty-configurator
```

**Linuxで起動時にライブラリ不足や画面が真っ白になる場合**

1. 動作には `webkit2gtk-4.1` が必要です（Arch Linux の場合は以下で導入できます）。

```bash
sudo pacman -S --needed webkit2gtk-4.1
```

2. Wayland環境等で画面が真っ白になる場合は、以下を付けて起動してください。

```bash
WEBKIT_DISABLE_DMABUF_RENDERER=1 ./alacritty-configurator
```

**Windowsの保護機能が起動する場合（ソースからビルドした .exe 起動時）**

1. 「詳細情報」をクリックします。
2. 「実行」をクリックしてください。

**自動反映が動かない場合**

`alacritty.toml` 内の `live_config_reload` が `false` になっているとAlacritty本体が変更を監視しません。アプリ内の `General` → `Alacritty Watch` をオンにして、Alacrittyを一度開き直してください。

##### 最新バージョンの確認やダウンロードにつきましては、このページの Releases から行うことができます。
