---
title: "README"
author: "N_ha"
---

## ポスターサンプルと使い方

[poster-sample.md](https://poster.n-ha.jp/?sample) でサンプルのマークダウンをWebエディターで表示できます。

### CLI ツールの使い方

ローカルの Markdown ファイルからポスター HTML を生成したり、ブラウザでリアルタイムプレビューを行うことができます。

<!-- npm 公開後にコメントアウトを解除する
#### クローン不要で直接実行する場合 (npx)

プロジェクトをクローンせずに、npm から直接 CLI を実行できます。

```bash
# Markdown から HTML をビルド
npx @n-ha-1050/poster-editor build sample.md

# プレビューサーバーを起動
npx @n-ha-1050/poster-editor preview sample.md
```

#### npm からインストールして利用する場合 (npm install)

```bash
# グローバルにインストールして poster コマンドとして利用
npm install -g @n-ha-1050/poster-editor
poster build sample.md

# 既存のプロジェクトに開発用依存関係として追加
npm install -D @n-ha-1050/poster-editor
npx poster build sample.md
```
-->

#### リポジトリ内から実行する場合

```bash
# ヘルプの表示
npm run poster -- --help

# 1. Markdown から HTML をビルド (デフォルトは <ファイル名>.html で出力)
npm run poster -- build sample.md

# 出力先パスを指定してビルド
npm run poster -- build sample.md -o output.html

# 2. ファイル変更を監視して自動で再ビルド (watch モード)
npm run poster -- build sample.md -w

# 3. ローカルプレビューサーバーを起動 (保存時の自動リロード & ローカル画像表示に対応)
npm run poster -- preview sample.md

# ポート番号を指定してプレビュー
npm run poster -- preview sample.md -p 8080
```

## 開発者向け導入方法

0. プロジェクトのクローンと移動

   `git clone https://github.com/N-ha-1050/poster-editor.git && cd poster-editor`

1. Node.js のインストール（動作要件: v22 以降 / 開発推奨: `.nvmrc` 記載のバージョン）

   `node -v` でバージョンを確認できます（nvm 利用時はルート直下の `.nvmrc` に合わせて `nvm use` を実行してください）。

   インストールされていない場合は <https://nodejs.org/ja/download> を参照してインストールしてください。

2. 依存関係のインストール

   `npm install`

3. lefthook のインストール (git hooks の同期)

   `npm run lefthook install`

4. Web 開発サーバーの起動

   `npm run dev:web`

   ブラウザで <http://localhost:5173> を開いてください。

### パッケージ構成と主なコマンド

このリポジトリは npm workspaces によるモノレポ構成です。

- `packages/core` (`@n-ha-1050/poster-editor-core`): Markdown → HTML 変換ロジック
- `packages/cli` (`@n-ha-1050/poster-editor`): CLI ツール (`poster`)
- `packages/web` (`@n-ha-1050/poster-editor-web`): Web エディタ

ルートディレクトリから実行できる主なコマンドは以下のとおりです。

- `npm run dev:web`: Web 開発サーバーの起動
- `npm run preview:web`: ビルド済み Web アプリのプレビュー
- `npm run build`: 全パッケージ（`core` / `cli` / `web`）の一括ビルド
- `npm run build:core` / `build:cli` / `build:web`: 各パッケージの個別ビルド
- `npm run poster -- <args>`: ローカルの CLI をビルドして実行
- `npm run typecheck`: 全ワークスペースの型チェック
- `npm run check`: Biome によるフォーマット・Lint チェック
