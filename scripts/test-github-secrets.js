#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * GitHub secrets 更新スクリプトのテスト
 * 実際の secret 設定は行わず、設定内容の確認のみ行います
 */
class GitHubSecretsTest {
  constructor() {
    this.credentialsPath = path.join(process.env.HOME, '.claude', '.credentials.json');
  }

  /**
   * テスト用の認証情報ファイルを作成
   */
  createTestCredentials() {
    const testCredentials = {
      claudeAiOauth: {
        accessToken: "sk-ant-oat01-test-access-token-example",
        refreshToken: "sk-ant-ort01-test-refresh-token-example", 
        expiresAt: Date.now() + (24 * 60 * 60 * 1000), // 24時間後
        scopes: ["user:inference", "user:profile"],
        isMax: true
      }
    };

    const testDir = path.join(__dirname, 'test-data');
    if (!fs.existsSync(testDir)) {
      fs.mkdirSync(testDir, { recursive: true });
    }

    const testCredentialsPath = path.join(testDir, '.credentials.json');
    fs.writeFileSync(testCredentialsPath, JSON.stringify(testCredentials, null, 2));
    
    return testCredentialsPath;
  }

  /**
   * 認証情報の読み込みテスト
   */
  testLoadCredentials(credentialsPath = null) {
    console.log('🧪 認証情報読み込みテスト');
    console.log('================================');
    
    const testPath = credentialsPath || this.credentialsPath;
    
    try {
      if (!fs.existsSync(testPath)) {
        throw new Error(`認証情報ファイルが見つかりません: ${testPath}`);
      }

      const credentials = JSON.parse(fs.readFileSync(testPath, 'utf8'));
      const oauth = credentials.claudeAiOauth;

      if (!oauth || !oauth.accessToken || !oauth.refreshToken) {
        throw new Error('Claude OAuth 認証情報が不完全です');
      }

      const result = {
        accessToken: oauth.accessToken,
        refreshToken: oauth.refreshToken,
        expiresAt: oauth.expiresAt.toString()
      };

      console.log('✅ 認証情報の読み込み成功');
      console.log('📄 読み込んだ認証情報:');
      console.log(`   Access Token: ${result.accessToken.substring(0, 20)}...`);
      console.log(`   Refresh Token: ${result.refreshToken.substring(0, 20)}...`);
      console.log(`   Expires At: ${result.expiresAt}`);
      console.log(`   有効期限: ${new Date(parseInt(result.expiresAt)).toLocaleString()}`);
      
      return result;
    } catch (error) {
      console.error('❌ 認証情報の読み込み失敗:', error.message);
      return null;
    }
  }

  /**
   * Organization 名取得テスト
   */
  testGetOrganization() {
    console.log('\n🧪 Organization 名取得テスト');
    console.log('================================');
    
    try {
      const { execSync } = require('child_process');
      const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
      const match = remoteUrl.match(/github\.com[:/]([^/]+)/);
      const orgName = match ? match[1] : null;
      
      console.log(`📍 Git リモート URL: ${remoteUrl}`);
      console.log(`🏢 検出された Organization: ${orgName || '取得できませんでした'}`);
      
      if (process.env.GITHUB_ORG) {
        console.log(`🔧 環境変数 GITHUB_ORG: ${process.env.GITHUB_ORG}`);
      }
      
      return orgName || process.env.GITHUB_ORG;
    } catch (error) {
      console.error('❌ Organization 名取得失敗:', error.message);
      return process.env.GITHUB_ORG || null;
    }
  }

  /**
   * 設定予定の secrets 内容を表示（ドライラン）
   */
  showSecretsPreview(credentials, organizationName) {
    console.log('\n🧪 設定予定の Secrets（ドライラン）');
    console.log('================================');
    
    if (!organizationName) {
      console.error('❌ Organization 名が取得できないため、secrets を設定できません');
      return;
    }

    if (!credentials) {
      console.error('❌ 認証情報が取得できないため、secrets を設定できません');
      return;
    }

    console.log(`🏢 Target Organization: ${organizationName}`);
    console.log('📋 設定される Secrets:');
    console.log('');
    
    console.log('📌 CLAUDE_ACCESS_TOKEN');
    console.log(`   値: ${credentials.accessToken.substring(0, 30)}...`);
    console.log(`   長さ: ${credentials.accessToken.length} 文字`);
    console.log('');
    
    console.log('📌 CLAUDE_REFRESH_TOKEN');
    console.log(`   値: ${credentials.refreshToken.substring(0, 30)}...`);
    console.log(`   長さ: ${credentials.refreshToken.length} 文字`);
    console.log('');
    
    console.log('📌 CLAUDE_EXPIRES_AT');
    console.log(`   値: ${credentials.expiresAt}`);
    console.log(`   有効期限: ${new Date(parseInt(credentials.expiresAt)).toLocaleString()}`);
    console.log('');
    
    const now = Date.now();
    const expiresAt = parseInt(credentials.expiresAt);
    const timeUntilExpiry = expiresAt - now;
    
    if (timeUntilExpiry > 0) {
      const hours = Math.floor(timeUntilExpiry / (1000 * 60 * 60));
      const days = Math.floor(hours / 24);
      console.log(`⏱️  トークン有効期限まで: ${days}日 ${hours % 24}時間`);
    } else {
      console.log('⚠️  トークンは既に期限切れです');
    }
  }

  /**
   * GitHub CLI のチェック（実際のコマンドは実行しない）
   */
  testGitHubCLI() {
    console.log('\n🧪 GitHub CLI チェックテスト');
    console.log('================================');
    
    try {
      const { execSync } = require('child_process');
      const version = execSync('gh --version', { encoding: 'utf8' }).trim();
      console.log('✅ GitHub CLI インストール済み');
      console.log(`📦 ${version.split('\n')[0]}`);
      
      try {
        execSync('gh auth status', { stdio: 'pipe' });
        console.log('✅ GitHub CLI ログイン済み');
      } catch (error) {
        console.log('⚠️  GitHub CLI にログインしていません');
        console.log('   実行してください: gh auth login');
      }
    } catch (error) {
      console.log('❌ GitHub CLI がインストールされていません');
      console.log('   インストールしてください: https://cli.github.com/');
    }
  }

  /**
   * 全テストを実行
   */
  runAllTests() {
    console.log('🚀 GitHub Secrets 更新スクリプト テスト開始');
    console.log('================================================\n');

    // 1. 認証情報読み込みテスト
    const credentials = this.testLoadCredentials();

    // 2. Organization 名取得テスト  
    const organizationName = this.testGetOrganization();

    // 3. 設定内容プレビュー
    this.showSecretsPreview(credentials, organizationName);

    // 4. GitHub CLI チェック
    this.testGitHubCLI();

    console.log('\n🏁 テスト完了');
    console.log('================================================');
    
    if (credentials && organizationName) {
      console.log('✅ すべての前提条件が満たされています');
      console.log('💡 実際に secrets を設定するには以下を実行:');
      console.log('   node scripts/update-github-secrets.js');
    } else {
      console.log('⚠️  いくつかの前提条件が満たされていません');
    }
  }

  /**
   * テスト用認証情報を使用したテスト
   */
  runTestWithMockData() {
    console.log('🧪 モックデータを使用したテスト');
    console.log('================================\n');
    
    const testCredentialsPath = this.createTestCredentials();
    console.log(`📝 テスト用認証情報を作成: ${testCredentialsPath}`);
    
    const credentials = this.testLoadCredentials(testCredentialsPath);
    const organizationName = 'test-organization';
    
    this.showSecretsPreview(credentials, organizationName);
    
    console.log('\n🧹 テストデータクリーンアップ');
    fs.unlinkSync(testCredentialsPath);
    console.log('✅ テスト完了');
  }
}

// メイン実行部分
function main() {
  const args = process.argv.slice(2);
  const test = new GitHubSecretsTest();
  
  if (args.includes('--mock')) {
    test.runTestWithMockData();
  } else {
    test.runAllTests();
  }
}

// スクリプトが直接実行された場合
if (require.main === module) {
  main();
}

module.exports = GitHubSecretsTest;