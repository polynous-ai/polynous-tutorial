# フロントエンド環境構築 Wizard

## 概要

フロントエンド開発環境のセットアップを対話的に支援する Wizard です。

### 主な機能

- デフォルト設定の表示と選択
- 段階的な質問による設定のカスタマイズ
- 設定完了後の自動設定ファイル生成

### 動作フロー

1. `.claude/polynous/resources/frontend/config_default.yml` の内容を番号つきリストで表示
2. ユーザーが変更したい項目を選択（完了時は「0」を入力）
3. 選択された項目について質問と選択肢を提示
4. **すべての項目は何度でも変更可能**
5. **アプリ名変更時は、ルートディレクトリーも自動更新（[リポジトリルート]/[新しいアプリ名]）**
6. 最終的に `/tmp/polynous/config.yaml` に設定を保存

## 設定項目（全 17 項目）

### 基本設定

1. **アプリの名前** - 候補選択またはカスタム入力

### 開発環境設定

2. **フレームワーク** - Next.js(App router) / Vite + React
3. **言語** - TypeScript / JavaScript
4. **パッケージマネージャー** - npm / yarn / pnpm / bun
5. **バンドラー** - Turbopack / Webpack / Vite

### UI・スタイリング

6. **スタイリング** - Tailwind CSS + shadcn/ui / CSS Modules / 標準 CSS
7. **アイコンライブラリ** - lucide-react / react-icons / heroicons / なし

### 状態・データ管理

8. **状態管理** - Zustand / Redux Toolkit / React Context / なし
9. **フォーム管理** - React Hook Form / Formik / なし
10. **バリデーション** - zod / yup / react-hook-form 内蔵 / なし

### バックエンド・データベース

11. **バックエンド/データベース** - Supabase / なし
12. **ORM** - Prisma / なし
13. **認証** - Supabase Auth / なし

### テスト・品質管理

14. **ユニットテスト** - Jest + React Testing Library / Vitest + React Testing Library / なし
15. **E2E テスト** - Cypress / Playwright / なし
16. **UI 開発・ドキュメンテーション** - Storybook / なし
17. **コード品質ツール** - ESLint + Prettier / ESLint / Prettier / なし

## 質問テンプレート

### 基本設定系

#### アプリの名前

```
アプリケーションの名前を選択または入力してください：

1. **my-react-app**（汎用的なReactアプリケーション名）
2. **frontend-dashboard**（ダッシュボード系アプリケーション）
3. **web-portal**（ポータル系アプリケーション）

**選択肢の番号を入力してください（1-3）、または直接アプリ名を入力してください。質問があれば入力してください**
```

### 選択式質問テンプレート

```
質問 [番号]: [項目名]

[質問文]

1. **[選択肢1]**（[説明]）
2. **[選択肢2]**（[説明]）
...

**選択肢の番号を入力してください（1-[最大番号]）**
```

## 推奨構成パターン

### フルスタック構成（推奨）

- Next.js + TypeScript
- pnpm
- Tailwind CSS + shadcn/ui
- Zustand
- Supabase + Prisma
- Jest + Playwright
- Storybook
- ESLint + Prettier

### 軽量構成

- Vite + React + TypeScript
- npm
- Tailwind CSS
- React Context
- Jest
- ESLint + Prettier

### エンタープライズ構成

- Next.js + TypeScript
- pnpm
- Tailwind CSS + shadcn/ui
- Redux Toolkit
- Prisma + PostgreSQL
- Jest + Cypress
- Storybook
- ESLint + Prettier

## 出力設定ファイル形式

### ファイルパス

`/tmp/polynous/config.yml`

### テンプレート構造

```yaml
project:
  name: [設定値]
  root_directory: [リポジトリルート]/[アプリ名]

  package_manager: [設定値]

  framework: [設定値]

  language: [設定値]

  bundler:
    development: [設定値]
    production: [設定値]

  styling:
    - [設定値]

  state_management: [設定値]

  form_management: [設定値]

  backend:
    service: [設定値]
    database: [設定値]
    authentication: [設定値]

  orm: [設定値]

  testing:
    unit: [設定値]
    e2e: [設定値]

  ui_development: [設定値]

  icons: [設定値]

  validation: [設定値]

  code_quality:
    - [設定値]
```

## 選択肢マッピング表

| 項目                          | 選択肢番号 | 設定値                         |
| ----------------------------- | ---------- | ------------------------------ |
| アプリ名                      | 1          | my-react-app                   |
|                               | 2          | frontend-dashboard             |
|                               | 3          | web-portal                     |
|                               | カスタム   | ユーザー直接入力               |
| フレームワーク                | 1          | Next.js（App Router）          |
|                               | 2          | Vite + React                   |
| 言語                          | 1          | TypeScript                     |
|                               | 2          | JavaScript                     |
| パッケージマネージャー        | 1          | npm                            |
|                               | 2          | yarn                           |
|                               | 3          | pnpm                           |
|                               | 4          | bun                            |
| バンドラー                    | 1          | turbopack（開発環境のみ）      |
|                               | 2          | Webpack                        |
|                               | 3          | Vite                           |
| スタイリング                  | 1          | Tailwind CSS + shadcn/ui       |
|                               | 2          | CSS Modules                    |
|                               | 3          | 標準 CSS                       |
| 状態管理                      | 1          | Zustand                        |
|                               | 2          | Redux Toolkit                  |
|                               | 3          | React Context のみ             |
|                               | 4          | なし                           |
| フォーム管理                  | 1          | React Hook Form                |
|                               | 2          | Formik                         |
|                               | 3          | なし                           |
| バックエンド                  | 1          | Supabase（PostgreSQL）         |
|                               | 2          | なし                           |
| ORM                           | 1          | Prisma                         |
|                               | 2          | なし                           |
| 認証                          | 1          | Supabase Auth                  |
|                               | 2          | なし                           |
| アイコン                      | 1          | lucide-react                   |
|                               | 2          | react-icons                    |
|                               | 3          | heroicons                      |
|                               | 4          | なし                           |
| バリデーション                | 1          | zod                            |
|                               | 2          | yup                            |
|                               | 3          | react-hook-form の内蔵検証     |
|                               | 4          | なし                           |
| ユニットテスト                | 1          | Jest + React Testing Library   |
|                               | 2          | Vitest + React Testing Library |
|                               | 3          | なし                           |
| E2E テスト                    | 1          | Cypress                        |
|                               | 2          | Playwright                     |
|                               | 3          | なし                           |
| UI 開発・ドキュメンテーション | 1          | Storybook                      |
|                               | 2          | なし                           |
| コード品質                    | 1          | ESLint + Prettier              |
|                               | 2          | ESLint                         |
|                               | 3          | Prettier                       |
|                               | 4          | なし                           |

## 完了後の処理

設定完了後、以下のコマンドを実行：

```bash
/init-frontend-env
```

## 入力検証・再入力処理

### 無効な入力の場合の対応

ユーザーが無効な選択肢を入力した場合は、以下の手順で再入力を促す：

1. **エラーメッセージの表示**

   ```
   無効な選択です。以下の選択肢から選んでください。
   ```

2. **選択肢の再表示**

   - 元の質問文と選択肢をもう一度完全に表示
   - 有効な選択肢の範囲を強調表示

3. **再入力の促し**
   ```
   **選択肢の番号を入力してください（1-[最大番号]）、または質問があれば入力してください**
   ```

### 特殊な入力処理

#### アプリ名のカスタム入力

1. **入力規則の検証**
   - 英数字、ハイフン、アンダースコアのみ許可
   - 先頭は英字で開始
   - 長さは 3-50 文字以内
   - 無効な場合は代替案を番号つきリストで提案し、選択してもらう。

#### ルートディレクトリーの自動設定処理

アプリ名が決定されると、以下のロジックでルートディレクトリーが自動設定されます：

1. **現在のリポジトリルートを取得**

   - `git rev-parse --show-toplevel` またはカレントディレクトリから自動検出

2. **ルートディレクトリーの自動生成**

   ```
   ルートディレクトリー = [リポジトリルート]/[アプリ名]
   ```

3. **設定通知**

   ```
   ✅ アプリのルートディレクトリーが設定されました
   **ルートディレクトリー**: [リポジトリルート]/[アプリ名]
   ```

4. **ディレクトリ作成確認**
   - 指定されたパスが存在しない場合は、環境構築時に自動作成
   - 既存ディレクトリがある場合は上書き確認

### 例：一般的な無効入力時の表示

```
無効な選択です。以下の選択肢から選んでください。

質問 3/17: フレームワークの選択

どのフレームワークを使用しますか？

1. **Next.js**（推奨：フルスタック React フレームワーク）
2. **Vite + React**（軽量な開発環境）

**選択肢の番号を入力してください（1-[最大番号]）、または質問があれば入力してください**
```

## 実装上の注意点

1. **ユーザビリティ**

   - 推奨設定を明示
   - 各選択肢に簡潔な説明を付与
   - デフォルト設定の提示
   - **無効入力時は選択肢を必ず再表示**
   - **すべての設定項目は何度でも変更可能**

2. **入力検証**

   - 有効な選択肢番号の範囲チェック
   - 数値以外の入力に対するエラーハンドリング
   - **アプリ名質問では、ユーザーの意図を理解して適切な候補を提示**
   - **ルートディレクトリーは自動設定（ユーザー入力不要）**
   - **再入力時は質問と選択肢を完全に再表示**

3. **設定の柔軟性**

   - **一度設定した項目も再変更可能**
   - **アプリ名変更時は連動してルートディレクトリーも自動更新**
   - 依存関係のある設定項目の自動調整
   - 矛盾する設定の回避

4. **拡張性**
   - 新しい設定項目の追加が容易
   - 設定パターンの追加が簡単

## 設定変更時の動作

### 既に設定済みの項目を変更する場合

```
質問 [番号]/17: [項目名]（現在の設定：[現在値]）

新しい設定を選択してください：

1. **[選択肢1]**（[説明]）
2. **[選択肢2]**（[説明]）
...

**選択肢の番号を入力してください（1-[最大番号]）、または質問があれば入力してください**
```

### アプリ名変更時の通知

```
✅ アプリ名が変更されました
**新しいアプリ名**: [新しいアプリ名]
**ルートディレクトリーも更新**: [リポジトリルート]/[新しいアプリ名]
```
