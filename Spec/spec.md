🎨 AI チャットアプリ UI 仕様書（デザイナー向け）

🎯 Purpose
• Web 向け AI チャットアプリの UI/UX 設計ガイドラインを提供
• デザイナーが Figma などでハイファイモックアップを作成しやすい構成
• ユーザー体験の一貫性とアクセシビリティ向上を目的

✨ Design Elements

🎨 カラー
• 配色はデザイナーの裁量に委ねる。ブランドイメージ／アクセシビリティ（コントラスト比）を考慮して選定してください。

🖋️ タイポグラフィ
• タイポグラフィはデザイナーの裁量に委ねる。可読性とアクセシビリティ（コントラスト比、行間、フォントサイズスケール）を考慮してフォントファミリー、サイズ、ウェイトを選定してください。

🔧 スペーシング & グリッド スペーシング & グリッド
• 12 カラムグリッド（モバイルは 4 カラム）
• ガター幅：16px
• マージン／パディング：8px の倍数

🗂️ アイコン
• シャドウ CN アイコンセットを使用
• サイズ：標準 24px、補助 16px
• 状態：通常／ホバー／アクティブ／無効

⸻

🖥️ Screens Overview

番号 画面 概要
1 Chat ユーザーと AI のテキストチャット画面
2 Dashboard 使用量・課金状況を可視化する管理画面

⸻

⚙️ Functional Requirements

1. Chat Screen 💬
   • Header：ロゴ＋「Dashboard」リンク
   • Message List：
   • ユーザー／AI バブル
   • 日付ラベルでグルーピング
   • 新着で自動スクロール
   • Message Input：
   • テキストエリア（1 行 → 最大 5 行自動拡張）
   • Enter 送信
   • AI Response：ストリーミング表示
   • Error Handling：トースト通知、再送ボタン

🎯 Interaction Flow 1. ページ表示 → 過去履歴読み込み 2. 入力 → 送信 3. リクエスト → ストリーミング受信 4. 完了 → 最新位置にスクロール

2. Dashboard Screen 📊
   • Header：ロゴ＋「Chat」リンク
   • Filters：日付範囲選択（開始日〜終了日）
   • Metrics：カード表示
   • トークン使用量
   • リクエスト数
   • セッション数
   • 課金状況（当月／累計）
   • Charts：折れ線グラフで期間推移を可視化
   • Error Handling：各セクションにエラー表示＋再試行

🎯 Interaction Flow 1. 初期ロード → 当月初〜本日でデータ取得 2. フィルタ変更 → 再取得＆更新 3. カードクリック → 詳細モーダル（任意）

## Rendering & Runtime Requirements

- All components must be mobile-first and responsive.
- Must render properly on:

  - Chromium Desktop & Mobile

- Supported browser versions:
  - Chrome / Firefox / Safari: latest
  - iOS Safari / Android Chrome: latest stable release

## Layout & Design Constraints

- Responsive breakpoints: 375px / 768px / 1024px
- Minimum tap target: 44x44px
- Font size must remain legible at all breakpoints.
- No Chrome- or WebKit-specific CSS unless fallback exists.

## Accessibility Requirements

- Must pass WCAG 2.2 AA color contrast.
- All focusable elements must be keyboard-navigable.
- Use semantic HTML and appropriate ARIA roles.
- Add `prefers-reduced-motion` fallback where animations are used.
