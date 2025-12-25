#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

/**
 * Claude Code OAuth 認証の有効期限を確認するスクリプト
 */
class ClaudeAuthChecker {
  constructor() {
    this.credentialsPath = path.join(process.env.HOME, '.claude', '.credentials.json');
  }

  /**
   * 認証情報を読み込み
   */
  loadCredentials() {
    try {
      if (!fs.existsSync(this.credentialsPath)) {
        throw new Error(`認証情報ファイルが見つかりません: ${this.credentialsPath}`);
      }

      const credentials = JSON.parse(fs.readFileSync(this.credentialsPath, 'utf8'));
      const oauth = credentials.claudeAiOauth;

      if (!oauth || !oauth.expiresAt) {
        throw new Error('Claude OAuth 認証情報が不完全です');
      }

      return oauth;
    } catch (error) {
      console.error('❌ 認証情報の読み込みに失敗しました:', error.message);
      return null;
    }
  }

  /**
   * 時間を人間が読みやすい形式に変換
   */
  formatDuration(milliseconds) {
    if (milliseconds <= 0) {
      return '期限切れ';
    }

    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) {
      return `${days}日 ${hours % 24}時間`;
    } else if (hours > 0) {
      return `${hours}時間 ${minutes % 60}分`;
    } else if (minutes > 0) {
      return `${minutes}分 ${seconds % 60}秒`;
    } else {
      return `${seconds}秒`;
    }
  }

  /**
   * 有効期限の状態を判定
   */
  getExpirationStatus(timeUntilExpiry) {
    if (timeUntilExpiry <= 0) {
      return { status: '期限切れ', emoji: '❌', color: 'red' };
    } else if (timeUntilExpiry < 24 * 60 * 60 * 1000) { // 24時間未満
      return { status: '要注意', emoji: '⚠️', color: 'yellow' };
    } else if (timeUntilExpiry < 7 * 24 * 60 * 60 * 1000) { // 7日未満
      return { status: '注意', emoji: '🔶', color: 'orange' };
    } else {
      return { status: '正常', emoji: '✅', color: 'green' };
    }
  }

  /**
   * 認証情報の詳細を表示
   */
  displayAuthInfo(oauth) {
    const now = Date.now();
    const expiresAt = oauth.expiresAt;
    const timeUntilExpiry = expiresAt - now;
    const expirationInfo = this.getExpirationStatus(timeUntilExpiry);

    console.log('🔐 Claude Code OAuth 認証情報');
    console.log('================================');
    console.log(`${expirationInfo.emoji} 状態: ${expirationInfo.status}`);
    console.log(`📅 有効期限: ${new Date(expiresAt).toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' })} (JST)`);
    console.log(`⏱️  残り時間: ${this.formatDuration(timeUntilExpiry)}`);
    
    if (oauth.scopes && oauth.scopes.length > 0) {
      console.log(`🔑 スコープ: ${oauth.scopes.join(', ')}`);
    }
    
    if (oauth.isMax !== undefined) {
      console.log(`🚀 Max プラン: ${oauth.isMax ? 'はい' : 'いいえ'}`);
    }

    console.log('');

    // 期限に応じた推奨アクション
    if (timeUntilExpiry <= 0) {
      console.log('🔄 推奨アクション:');
      console.log('   認証が期限切れです。Claude Code を再起動して再認証してください。');
    } else if (timeUntilExpiry < 24 * 60 * 60 * 1000) {
      console.log('🔄 推奨アクション:');
      console.log('   認証の有効期限が24時間を切りました。');
      console.log('   今後 Claude Code を使用する際は自動で更新されます。');
    } else if (timeUntilExpiry < 7 * 24 * 60 * 60 * 1000) {
      console.log('💡 お知らせ:');
      console.log('   認証の有効期限が1週間を切りました。');
      console.log('   Claude Code 使用時に自動で更新されます。');
    }
  }

  /**
   * JSON形式で出力
   */
  displayAsJson(oauth) {
    const now = Date.now();
    const expiresAt = oauth.expiresAt;
    const timeUntilExpiry = expiresAt - now;
    const expirationInfo = this.getExpirationStatus(timeUntilExpiry);

    const output = {
      status: expirationInfo.status,
      expiresAt: expiresAt,
      expiresAtFormatted: new Date(expiresAt).toISOString(),
      timeUntilExpiry: timeUntilExpiry,
      timeUntilExpiryFormatted: this.formatDuration(timeUntilExpiry),
      scopes: oauth.scopes || [],
      isMax: oauth.isMax || false
    };

    console.log(JSON.stringify(output, null, 2));
  }

  /**
   * メイン実行関数
   */
  checkAuth(options = {}) {
    const oauth = this.loadCredentials();
    
    if (!oauth) {
      process.exit(1);
    }

    if (options.json) {
      this.displayAsJson(oauth);
    } else {
      this.displayAuthInfo(oauth);
    }
  }
}

// コマンドライン引数の処理
function parseArgs() {
  const args = process.argv.slice(2);
  const options = {
    json: args.includes('--json') || args.includes('-j'),
    help: args.includes('--help') || args.includes('-h')
  };
  return options;
}

function showHelp() {
  console.log(`
Claude Code OAuth 認証確認ツール

使用方法:
  node scripts/check-claude-auth.js [オプション]

オプション:
  --json, -j    JSON形式で出力
  --help, -h    このヘルプを表示

例:
  node scripts/check-claude-auth.js
  node scripts/check-claude-auth.js --json
  npm run check:auth
  npm run check:auth:json
`);
}

// メイン実行部分
function main() {
  const options = parseArgs();
  
  if (options.help) {
    showHelp();
    return;
  }

  const checker = new ClaudeAuthChecker();
  checker.checkAuth(options);
}

// スクリプトが直接実行された場合
if (require.main === module) {
  main();
}

module.exports = ClaudeAuthChecker;