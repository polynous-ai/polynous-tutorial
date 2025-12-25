# フロントエンド開発環境セットアップ

あなたの責務は、エンジニアとしてフロントエンド開発を円滑に進めるために環境構築を行うことです。
このドキュメントに従って、選択された技術スタックを使用したフロントエンド開発環境のセットアップ手順を実行してください。

## shell

- bash

## 事前準備

### 1. 技術スタックの確認

設定ファイルを参照: `/tmp/polynous/config.yml`

### 2. CLI マニュアルの確認

**マニュアルの確認をスキップすると今後の動作が失敗します。効率的な実行のため、以下のステップに従うこと**

1. `.claude/polynous/ai_docs/frontend/**/*.md` にヒットする全てのファイルをリストアップする。
2. 全てのファイルを読み込み内容を理解する。

### 3. パッケージマネージャーの確認

選択されたパッケージマネージャーがインストール済みかを確認してください。
以下のうち`specs/frontend/config.yml`に指定された 1 つを実行：

```bash
# npm の場合
npm --version

# yarn の場合
yarn --version
# yarnのバージョンからClassicかBerryかをユーザーに表示すること

# pnpm の場合
pnpm --version

# bun の場合
bun --version
```

パッケージマネージャーがインストールされていない場合は、以下を参照してインストールしてください：

- [npm](https://nodejs.org/)（Node.js と一緒にインストールされます）
- [yarn](https://yarnpkg.com/getting-started/install)
- [pnpm](https://pnpm.io/installation)
- [bun](https://bun.sh/docs/installation)

インストールした場合は実行前に環境変数 PATH の更新を忘れずに:

```bash
export PATH="..." && ...
```

**_実行時にエラーが発生した時に別のパッケージマネージャーを用いることは禁止されています。_**

## セットアップ手順

### 1. プロジェクトの初期化

- Next.js の場合
  `.claude/polynous/ai_docs/frontend/create-next-app.md`を参照

- Vite + React の場合
  `.claude/polynous/ai_docs/frontend/vite-react-install.md`を参照
  `.claude/polynous/ai_docs/frontend/vite-tailwindcss-downgrade.md`を参照

### 2. UI ライブラリのインストール

```bash
cd /path/to/your-app-dir
# shadcn/uiの場合
#`.claude/polynous/ai_docs/frontend/shadcn-init-next-js.md`もしくは
#`.claude/polynous/ai_docs/frontend/shadcn-init-vite.md`に従ってインストール
```

### 3. Storybook のインストール

設定ファイル`specs/frontend/config.yml`で Storybook が指定されている場合のみ実行：
`.claude/polynous/ai_docs/frontend/storybook-install.md` 参照

### 4. 追加パッケージのインストール

設定ファイル`specs/frontend/config.yml`を参照して以下のうち必要なもののみインストール

- supabase
  see `.claude/polynous/ai_docs/frontend/supabase.md`
- prisma
  see `.claude/polynous/ai_docs/frontend/prisma.md`
- jest
  see `.claude/polynous/ai_docs/frontend/jest-install.md`
- vitest
  see `.claude/polynous/ai_docs/frontend/vitest-install.md`
- playwright
  see `.claude/polynous/ai_docs/frontend/playwright-install.md`
- cypress
- eslint
  see `.claude/polynous/ai_docs/frontend/eslint-install.md`
- prettier
  see `.claude/polynous/ai_docs/frontend/prettier-install.md`

```bash
# 開発依存関係
npm install -D ...
pnpm add -D ...
yarn add -D ...
bun add -d ...
```

### 5. ディレクトリ構造の整備

```bash
# 基本ディレクトリの作成
mkdir -p src/{components,lib,hooks,types,utils}
mkdir -p tests/{unit,e2e}
mkdir -p public/images
```

### 6. 設定ファイルのセットアップ

```bash
# package.json スクリプトの統合
jq -s '.[0].scripts = (.[0].scripts // {}) * .[1].scripts | .[0]' package.json .claude/polynous/resources/frontend/package-scripts.json > package.json.tmp && mv package.json.tmp package.json

# 必要なもののみ設定ファイルのコピー

# ensure
ls -R .claude/polynous/resources/frontend

cp .claude/polynous/resources/frontend/prettier/prettier.config.mjs .
cp .claude/polynous/resources/frontend/prettier/.prettierignore .
# No need for next.js project
cp .claude/polynous/resources/frontend/eslint.config.vite-react.js ./eslint.config.js

cp .claude/polynous/resources/frontend/vitest/vitest.config.ts .
cp .claude/polynous/resources/frontend/setup.ts tests/
cp .claude/polynous/resources/frontend/playwright/playwright.config.ts .
cp .claude/polynous/resources/frontend/cypress/cypress.config.ts .
cp .claude/polynous/resources/frontend/jest/next/jest.config.js .
cp .claude/polynous/resources/frontend/jest/next/jest.setup.js .
cp .claude/polynous/resources/frontend/jest/vite/jest.config.js .
cp .claude/polynous/resources/frontend/jest/vite/jest.setup.js .
```

### 7. 環境変数とデータベース

```bash
# 環境変数ファイルの作成
cp .claude/polynous/resources/frontend/.env.local.example .env.local


# `specs/frontend/config.yml`でPrismaが指定されているとき
# .claude/polynous/ai_docs/frontend/prisma.mdを参照
```

### 8. 開発サーバーの確認

```bash
cd /path/to/your-app-dir
# ビルドの確認だけ。起動はあとで
npm run build
pnpm run build
yarn run build
bun run build


# ユニットテストの実行
# jest sample
cp .claude/polynous/resources/frontend/jest/jest-sample.test.ts* /path/to/your-app-dir/tests/unit
# vitest sample
cp .claude/polynous/resources/frontend/vitest/vitest-sample.test.ts* /path/to/your-app-dir/tests/unit

npm run test
pnpm test
yarn test
bun test

# remove sample
rm -f /path/to/your-app-dir/tests/unit/*-sample.test.ts*

# /start-serverでサーバーを起動後e2eテストの実行
# see `.claude/commands/frontend/start-server.md`

# e2eテストの実行
# playwright sample
cp .claude/polynous/resources/frontend/playwright/playwright-sample.spec.ts /path/to/your-app-dir/tests/e2e
# cypress sample
cp .claude/polynous/resources/frontend/cypress/cypress-sample.cy.ts /path/to/your-app-dir/tests/e2e

npm run test:e2e
pnpm run test:e2e
yarn run test:e2e
bun run test:e2e

# remove sample
rm -f /path/to/your-app-dir/tests/e2e/*-sample.*.ts

# 開発サーバーの起動
# custom slash command /start-server で起動
```
