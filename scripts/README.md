# GitHub Secrets 更新スクリプト

Claude Code の認証情報を GitHub organization secrets に設定するスクリプトです。

## 前提条件

1. GitHub CLI がインストールされていること
   ```bash
   # GitHub CLI のインストール (macOS)
   brew install gh
   
   # GitHub CLI のインストール (Ubuntu/Debian)
   sudo apt update && sudo apt install gh
   ```

2. GitHub CLI でログインしていること
   ```bash
   gh auth login
   ```

3. organization の secrets 設定権限があること

## 使用方法

### 基本的な使用方法

```bash
# スクリプトを実行
node scripts/update-github-secrets.js
```

### organization 名を明示的に指定する場合

```bash
# 環境変数で organization 名を指定
GITHUB_ORG=your-org-name node scripts/update-github-secrets.js
```

## 設定される secrets

以下の 3 つの secrets が設定されます：

- `CLAUDE_ACCESS_TOKEN`: Claude のアクセストークン
- `CLAUDE_REFRESH_TOKEN`: Claude のリフレッシュトークン  
- `CLAUDE_EXPIRES_AT`: トークンの有効期限

## 動作原理

1. `~/.claude/.credentials.json` からClaude認証情報を読み込み
2. Git リモート URL から organization 名を自動取得（または環境変数から取得）
3. GitHub CLI を使用して organization secrets を設定

## トラブルシューティング

### エラー: GitHub CLI がインストールされていません
```bash
# GitHub CLI をインストールしてください
brew install gh  # macOS
sudo apt install gh  # Ubuntu/Debian
```

### エラー: GitHub CLI でログインしていません
```bash
# GitHub にログインしてください
gh auth login
```

### エラー: organization 名を取得できませんでした
```bash
# 環境変数で organization 名を指定してください
GITHUB_ORG=your-org-name node scripts/update-github-secrets.js
```

## Claude OAuth 認証確認

### check-claude-auth.js

Claude Code の OAuth 認証の有効期限を確認するスクリプトです。

#### 使用方法

```bash
# 基本的な表示
npm run check:auth

# JSON形式で出力
npm run check:auth:json

# 直接実行
node scripts/check-claude-auth.js
node scripts/check-claude-auth.js --json
```

#### 出力される情報

- 認証の状態（正常/注意/要注意/期限切れ）
- 有効期限（日時）
- 残り時間
- スコープ
- Max プランの有無
- 推奨アクション

#### 認証状態の判定

- **正常（✅）**: 7日以上残り
- **注意（🔶）**: 1週間未満
- **要注意（⚠️）**: 24時間未満
- **期限切れ（❌）**: 期限切れ