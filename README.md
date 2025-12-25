# フロントエンド開発チュートリアル

claude code を利用するフロントエンド開発環境の構築とコンポーネント作成方法

## feature

- フロントエンド環境構築 Wizard: /frontend:run-frontend-setup-wizard
- 開発環境セットアップ: /frontend:init-frontend-env
- コンポーネント作成: /frontend:build-component [コンポーネント名]

## 開発の流れ

1. Claude Code を起動します。以下、Claude Code 内で入力します。
2. フロントエンド環境構築 Wizard を用いて使用するフレームワークを選定します。
   - `/frontend:run-frontend-setup-wizard`と入力します。
   - Wizard 起動後、今回は簡単のため`0`と入力し、デフォルトのままとします。
   - 設定ファイルが作成されます。
3. 開発環境を初期化します。
   - `/frontend:init-frontend-env`と入力します。
   - しばらくすると初期化が終了します。
4. コンポーネントを作成します。

   - サンプルとしてチャット UI のためのメッセージ表示コンポーネントを作成します。
   - `/frontend:build-component MessageBubble`と入力します。
   - テストの作成・レビュー、コンポーネントの実装、リントやテストなどのチェックが自動で実行されます。
   - しばらくするとコンポーネントとテストが作成完了します。
   - 途中で中断した場合は以下のように入力すると続きから再開されます。

     - 新しいセッションで Claude Code を起動した場合は`ls my-app`と入力します。my-app は開発環境のルートディレクトリです。必要に応じて変えてください。
     - 続けて`/frontend:build-component MessageBubble`と入力します。

   - 別のコンポーネントを作成するにはコンポーネントの詳細仕様を'Spec/[コンポーネント名].md'に用意して実行してください。
