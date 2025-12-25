# フロントエンド開発向けスラッシュコマンド

このドキュメントは、リポジトリ内に配置されたフロントエンド開発用スラッシュコマンドと関連資料の構成をまとめた開発者向けリファレンスです。
新しいコマンドやツールを追加する際は、本ガイドを参考にフォルダ構成と命名規則を統一してください。

**目次**

1. [フォルダ構成概要](#1-フォルダ構成概要)
2. [対応技術一覧](#2-対応技術一覧)
3. [コマンド動作概要](#3-コマンド動作概要)
4. [拡張ガイドライン](#4-拡張ガイドライン)

---

## 1. フォルダ構成概要

各ディレクトリと概要は以下のとおりです。

### `.claude/commands/frontend/`

カスタムスラッシュコマンド定義を格納するフォルダ。

- **init-frontend-env.md**：開発環境初期化プロンプト
  - `/init-frontend-env` (引数なし)
  - 設定ファイルに基づいてプロジェクトの作成、必要なツールのインストールや初期化を行う
- **run-frontend-setup-wizard.md**：対話形式 Wizard 実行プロンプト
  - `/run-frontend-setup-wizard` (引数なし)
  - デフォルトの設定をベースにユーザーが対話的に技術の選択を行い、設定ファイルを作成する。
- **start-server.md**：開発サーバ起動プロンプト
  - `/start-server [/path/to/your-app-dir]`
  - 設定に基づいて開発用のサーバーを起動する。セッションの最初のみ`/path/to/your-app-dir`を指定する。
- **stop-server.md**：開発サーバ停止プロンプト
  - `/stop-server` (引数なし)
  - 開発用のサーバーを停止する。

### `.claude/polynous/ai_docs/frontend/`

LLM 向けツール導入・設定手順ドキュメント群を格納するフォルダ。

- **create-next-app.md**：Next.js プロジェクト作成手順
- **eslint-install.md**：ESLint インストール・設定手順
- **prettier-install.md**：Prettier インストール・設定手順
- **jest-install.md**：Jest インストール・設定手順
- **playwright-install.md**：Playwright インストール・設定手順
- **storybook-install.md**：Storybook インストール・設定手順
- **prisma.md**：Prisma セットアップ手順
- **supabase.md**：Supabase セットアップ手順
- **pnpm.md**：pnpm ワークスペース設定手順
- **shadcn-init-next-js.md** / **shadcn-init-vite.md**：shadcn-ui 初期化手順
- **vite-react-install.md** / **vite-tailwindcss-downgrade.md**：Vite + React / Tailwind CSS 設定手順
- **vitest-install.md**：Vitest インストール・設定手順

### `.claude/polynous/resources/frontend/`

設定例やテンプレートコードを格納するリソースフォルダ。

- **config_default.yml**：デフォルトのプロジェク構成(App ルート、フレームワークなど)
- **eslint.config.vite-react.js**：ESLint 設定例
- **dev-log.config.json**：開発ログ設定ファイル
- **package-scripts.json**：npm スクリプト定義
- **cypress/**

  - `cypress.config.ts`：Cypress 設定
  - `cypress-sample.cy.ts`：Cypress サンプルテスト

- **jest/**

  - `jest-sample.test.ts`：Jest サンプルテスト
  - `jest-sample.test.tsx`：Jest React テストサンプル
  - **jest/{next, vite}/**：各環境別設定ファイル (`jest.config.js`、`jest.setup.js`)

- **playwright/**

  - `playwright.config.ts`：Playwright 設定
  - `playwright-sample.spec.ts`：Playwright サンプルテスト

- **pnpm/**

  - `pnpm-workspace.yaml`：pnpm ワークスペース定義

- **prettier/**

  - `_prettier.config.js_`：Prettier 設定
  - `prettier.config.mjs`：Prettier 新設定

- **vitest/**

  - `vitest.config.ts`：Vitest 設定
  - `vitest-sample.test.ts`：Vitest サンプルテスト
  - `vitest-sample.test.tsx`：Vitest React テストサンプル

### `/tmp/polynous/config.yml`

ユーザー用のプロジェクト構成。
後述の`/run-frontend-setup-wizard`で作成され、`/init-frontend-env`で参照される。

### `/path/to/your-app-dir`

ユーザーが作成するフロントエンドのルートディレクトリ。`/init-frontend-env`で作成、初期化される。

---

## 2. 対応技術一覧

このリポジトリでサポートしている主要な技術スタックを示します。

- フレームワーク：Next.js（App Router）、Vite + React
- 言語：TypeScript、JavaScript
- パッケージマネージャー：npm、yarn、pnpm、bun
- バンドラー：Turbopack、Webpack、Vite
- スタイリング：Tailwind CSS + shadcn/ui、CSS Modules、標準 CSS
- 状態管理：Zustand、Redux Toolkit、React Context
- フォーム管理：React Hook Form、Formik
- バリデーション：Zod、Yup
- バックエンド/データベース：Supabase、Prisma、Supabase Auth
- ユニットテスト：Jest + React Testing Library、Vitest + React Testing Library
- E2E テスト：Cypress、Playwright
- UI ドキュメンテーション：Storybook
- コード品質：ESLint + Prettier

---

## 3. コマンド動作概要

### `init-frontend-env.md`

- 参照：

  - `/tmp/polynous/config.yml`
  - `.claude/polynous/ai_docs/frontend/*.md`
  - `.claude/polynous/resources/frontend/**/*`

- 手順：

  1. シェル設定

     - bash を利用

  2. 技術スタック確認

     - `/tmp/polynous/config.yml` の内容を読み込む

  3. CLI マニュアル確認

     - `.claude/polynous/ai_docs/frontend/**/*.md` を読み、その指示に従う

  4. パッケージマネージャー確認

     - `npm --version` / `yarn --version` / `pnpm --version` / `bun --version` で確認
     - 必要なら未インストール時は各公式サイトからインストール

  5. プロジェクトの初期化

     - Next.js プロジェクトまたは Vite+React プロジェクトの雛形を生成

  6. UI ライブラリインストール

     - shadcn/ui の初期化（必要時）

  7. Storybook インストール

     - Storybook をインストール（必要時）

  8. 追加パッケージインストール

     - `/tmp/polynous/config.yml` の内容に従って必要パッケージをインストール

  9. 設定ファイルセットアップ

     - .claude/polynous/resources/frontend/以下から設定ファイルを必要なものだけコピー

  10. 環境変数とデータベース設定

  - 環境変数ファイルを生成

  - Prisma が有効な場合は prisma の設定

  11. ディレクトリ構造整備

  - 必要なディレクトリを作成

  12. 開発サーバー確認

  - ビルドとサンプルのテストを実行

* ビルドとサンプルのテストを実行
* 出力：

  - 更新された `package.json` と各種設定ファイル
  - 整備されたディレクトリ構造

### `run-frontend-setup-wizard.md`

- 参照：`.claude/polynous/frontend/config_default.yml`
- 手順：

  1. デフォルト設定をリスト表示

     - `config_default.yml` の項目を番号付きで提示

  2. 各項目の対話式カスタマイズ

     - ユーザーの選択・入力に従い設定を更新

  3. `/tmp/polynous/config.yml` への書き出し

     - 選択結果を Markdown 形式で保存

### `start-server.md`

- 参照：

  - `/path/to/your-app-dir/package.json`
  - `.claude/polynous/resources/frontend/dev-log.config.json`

- 手順：

  1. 設定の確認

     - `/path/to/your-app-dir/package.json` と `.claude/polynous/resources/frontend/dev-log.config.json` を確認

  2. アプリのルートディレクトリに移動

     - `cd /path/to/app-root-directory`

  3. nohup 付きでサーバー起動

     - タイムアウト: 1 秒
     - `nohup [起動コマンド] > [ログファイルのフルパス] 2>&1`
     - Vite の場合は `--host` オプション追加

  4. ログ確認

     - 起動後 2 秒おきにログを確認し、正常起動を判定

  5. 結果報告

     - 起動結果とログファイルパスをユーザーに通知

### `stop-server.md`

- 参照：

  - `/path/to/your-app-dir/package.json`
  - `.claude/polynous/resources/frontend/dev-log.config.json`

- 手順：

  1. 設定の確認

     - `/path/to/your-app-dir/package.json` と `.claude/polynous/resources/frontend/dev-log.config.json` を確認

  2. アプリのルートディレクトリに移動

     - `cd /path/to/your-app-dir`

  3. プロセス確認

     - `ps aux | grep ...` でサーバーの PID を取得

  4. サーバープロセス停止

     - `kill <PID>` を実行（まずシグナルなし）

  5. 停止確認

     - `ps aux | grep ...` でプロセスが存在しないことを確認

---

## 4. 拡張ガイドライン

- **新規コマンド追加**：

  1. ` .claude/commands/frontend/<command>.md` を作成
  2. このドキュメントを更新

- **新規ツール追加**：

  1. `.claude/polynous/resources/frontend/config_default.yml` に設定項目を追加
  2. `.claude/commands/frontend/run-frontend-setup-wizard.md` の質問テンプレートに新項目を追加
  3. `.claude/polynous/ai_docs/frontend/<tool>-install.md` を作成しインストール手順を記載
  4. `.claude/polynous/resources/frontend/<tool>/` 下に設定例やテンプレートを配置
  5. このドキュメントを更新
