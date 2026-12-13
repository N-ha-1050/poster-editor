---
title: "Note"
author: "N_ha"
---

## (自分用)新規環境構築手順

1. プロジェクトの作成

   ```powershell
   mkdir poster-editor
   cd poster-editor
   ```

2. Git の初期化

   ```powershell
   git init
   git remote add origin https://github.com/N-ha-1050/poster-editor.git
   ```

   - ここでリモートを追加しておくと npm の初期化時に自動で package.json に設定される
   - .gitattributes を作成

3. npm の初期化と設定

   ```powershell
   nvm use 26.15.0
   npm init
   ```

   - .nvmrc を作成して Node.js のバージョンを固定
   - package.json を編集
     - <https://www.typescriptlang.org/docs/handbook/modules/guides/choosing-compiler-options.html>
   - .gitignore を追加
     - <https://github.com/github/gitignore/blob/main/Node.gitignore>

4. TypeScript の初期化と設定

   ```powershell
   npm i -D typescript
   npx tsc --init
   ```

   - tsconfig.json を編集して tsconfig.base.json にリネーム

5. Biome と Lefthook の初期化と設定

   ```powershell
   npm i -D -E @biomejs/biome
   npx biome init
   ```

   - biome.json を編集
     - <https://biomejs.dev/ja/reference/configuration/>
   - VSCode の拡張機能をインストール
     - <https://biomejs.dev/ja/configuration/editors/>
     - .vscode/settings.json を編集
   - package.json に biome のスクリプトを追加

   ```powershell
   npm install --save-dev lefthook
   npm install-scripts approve lefthook
   ```

   - lefthook.yml を編集
     - <https://biomejs.dev/configuration/integrate-with-vcs/#run-biome-in-git-hooks>
   - package.json に lefthook のスクリプトを追加

   ```powershell
   npm run lefthook install
   ```

   - .github/workflows/biome.yml を作成して GitHub Actions で Biome を実行するように設定
     - <https://biomejs.dev/configuration/continuous-integration/>

6. Core パッケージの作成

   ```powershell
   npm init -w packages/core
   npm install -D tsdown -w @n-ha-1050/poster-editor-core
   ```

   - packages/core/package.json を編集
   - packages/core/tsconfig.json を作成して tsconfig.base.json を継承するように設定
   - packages/core/tsdown.config.ts を作成して tsdown の設定を追加

7. CLI パッケージの作成

   ```powershell
   npm init -w packages/cli
   npm install -D tsdown -w @n-ha-1050/poster-editor
   npm install @n-ha-1050/poster-editor-core@1.0.0 -w @n-ha-1050/poster-editor
   ```

   - packages/cli/package.json を編集
   - packages/cli/tsconfig.json を作成して tsconfig.base.json を継承するように設定
   - packages/cli/tsdown.config.ts を作成して tsdown の設定を追加

8. WEB パッケージの作成

   ```powershell
   npm create vite@latest packages/web
   ```

   - package.json の workspaces を編集して packages/web を追加
   - packages/web/package.json を編集
   - packages/web/tsconfig.json を編集
   - vite.config.ts と .github/workflows/deploy.yml を編集して GitHub Pages にデプロイするように設定
     - <https://ja.vite.dev/guide/static-deploy#github-pages>

## リファクタリングで気づいた確認したい点

- tsconfig.base.json の詳細設定
- remark の順番（サニタイズの安全性）
- rehype-katex の katex バージョンの検討
- Some chunks are larger than 500 kB after minification.
- CLI の build --watch における非同期ビルドの重複実行防止（`packages/cli/src/commands/build.ts`: `isBuilding` / `needsRebuild` の 2 フラグによる最新変更優先の直列化）
- Web エディタのコマンド ID の綴り統一（`packages/web/src/editor/commands.ts`: `saveLocalstorage` / `loadLocalstorage` / `clearLocalstorage` → `LocalStorage`）
- HTML/Markdown ダウンロード時の `URL.revokeObjectURL` の非同期化（`packages/web/src/utils.ts`: `a.click()` 直後の同期破棄を `setTimeout` 等で遅延させる）
