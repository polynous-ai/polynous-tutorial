#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

/**
 * GitHub organization secrets を更新するスクリプト
 * Claude Code の認証情報を GitHub secrets に設定します
 */
class GitHubSecretsUpdater {
  constructor() {
    this.credentialsPath = path.join(process.env.HOME, '.claude', '.credentials.json');
    this.organizationName = process.env.GITHUB_ORG || this.getOrganizationFromGit();
  }

  /**
   * Git リモート URL から organization 名を取得
   */
  getOrganizationFromGit() {
    try {
      const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
      const match = remoteUrl.match(/github\.com[:/]([^/]+)/);
      return match ? match[1] : null;
    } catch (error) {
      console.error('Git リモート URL から organization を取得できませんでした:', error.message);
      return null;
    }
  }

  /**
   * Claude 認証情報を読み込み
   */
  loadClaudeCredentials() {
    try {
      if (!fs.existsSync(this.credentialsPath)) {
        throw new Error(`認証情報ファイルが見つかりません: ${this.credentialsPath}`);
      }

      const credentials = JSON.parse(fs.readFileSync(this.credentialsPath, 'utf8'));
      const oauth = credentials.claudeAiOauth;

      if (!oauth || !oauth.accessToken || !oauth.refreshToken) {
        throw new Error('Claude OAuth 認証情報が不完全です');
      }

      return {
        accessToken: oauth.accessToken,
        refreshToken: oauth.refreshToken,
        expiresAt: oauth.expiresAt.toString()
      };
    } catch (error) {
      console.error('Claude 認証情報の読み込みに失敗しました:', error.message);
      throw error;
    }
  }

  /**
   * GitHub CLI を使用して organization secret を設定
   */
  async setOrganizationSecret(secretName, secretValue) {
    try {
      const command = `gh secret set ${secretName} --org ${this.organizationName} --body "${secretValue}"`;
      console.log(`Setting secret: ${secretName}`);
      execSync(command, { stdio: 'inherit' });
      console.log(`✅ ${secretName} を正常に設定しました`);
    } catch (error) {
      console.error(`❌ ${secretName} の設定に失敗しました:`, error.message);
      throw error;
    }
  }

  /**
   * すべての Claude 関連 secrets を更新
   */
  async updateAllSecrets() {
    if (!this.organizationName) {
      throw new Error('GitHub organization 名を取得できませんでした。GITHUB_ORG 環境変数を設定するか、Git リポジトリで実行してください。');
    }

    console.log(`Organization: ${this.organizationName}`);
    console.log('Claude 認証情報を GitHub secrets に設定しています...\n');

    const credentials = this.loadClaudeCredentials();

    // 各 secret を設定
    await this.setOrganizationSecret('CLAUDE_ACCESS_TOKEN', credentials.accessToken);
    await this.setOrganizationSecret('CLAUDE_REFRESH_TOKEN', credentials.refreshToken);
    await this.setOrganizationSecret('CLAUDE_EXPIRES_AT', credentials.expiresAt);

    console.log('\n🎉 すべての Claude secrets を正常に更新しました！');
  }

  /**
   * GitHub CLI がインストールされているかチェック
   */
  checkPrerequisites() {
    try {
      execSync('gh --version', { stdio: 'pipe' });
    } catch (error) {
      throw new Error('GitHub CLI (gh) がインストールされていません。https://cli.github.com/ からインストールしてください。');
    }

    try {
      execSync('gh auth status', { stdio: 'pipe' });
    } catch (error) {
      throw new Error('GitHub CLI でログインしていません。`gh auth login` を実行してください。');
    }
  }
}

// メイン実行部分
async function main() {
  try {
    const updater = new GitHubSecretsUpdater();
    
    // 前提条件チェック
    updater.checkPrerequisites();
    
    // secrets 更新
    await updater.updateAllSecrets();
    
  } catch (error) {
    console.error('エラー:', error.message);
    process.exit(1);
  }
}

// スクリプトが直接実行された場合
if (require.main === module) {
  main();
}

module.exports = GitHubSecretsUpdater;