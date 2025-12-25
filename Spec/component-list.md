# Component Specification - Detailed Analysis

## 1. Requirements Summary

### Screens
- **Chat Screen**: メッセージ送受信、履歴表示、ストリーミング対応
- **Dashboard Screen**: 使用量メトリクス表示、期間フィルタ、チャート可視化

### User Flows
- **Chat Flow**: ページ表示 → 履歴読み込み → 入力・送信 → ストリーミング受信 → 完了・スクロール
- **Dashboard Flow**: 初期ロード → フィルタ変更 → メトリクス・チャート更新 → 詳細導線

### UI Constraints
- **ブレークポイント**: 375px / 768px / 1024px
- **グリッドシステム**: 12カラム（モバイル4カラム）、ガター16px、8px倍数の余白
- **最小タップ領域**: 44×44px
- **フォント**: 全ブレークポイントで可読性維持

### Accessibility
- **ランドマーク**: header、nav、main領域の明確化
- **キーボード操作**: Tab/Shift+Tab、Enter送信、Shift+Enter改行
- **スクリーンリーダー**: ライブ領域による動的更新通知
- **スキップリンク**: 主要コンテンツへの移動

### Error Handling
- **Chat**: 送信失敗時の当該メッセージ行での再送ボタン＋Toast通知
- **Dashboard**: セクション単位でのエラー表示と再試行導線

## 2. Component Catalog

| Name | Purpose | Key Behaviors | Props (TypeScript) | States & Variants | Accessibility | Keyboard | Responsive Rules | Errors / Empty |
|------|---------|---------------|-------------------|-------------------|---------------|----------|------------------|----------------|
| **Header** | アプリ全体のヘッダー、ロゴ表示とナビゲーション | 現在ページの視覚的識別、Chat/Dashboardリンク | `{ currentPage: 'chat' \| 'dashboard', logo?: ReactNode }` | `active \| inactive` | header landmark、現在ページ状態表示 | Tab移動対応 | 375/768/1024で適応 | - |
| **Navigation** | 主要画面間の移動 | フォーカス移動で操作可能、選択状態表示 | `{ items: NavItem[], currentPath: string }` | `selected \| unselected` | nav landmark、aria-current相当 | Tab/Enter操作 | モバイルでハンバーガー化 | - |
| **Layout** | ヘッダー＋主要コンテンツの枠組み | main領域の明確化、スキップリンク受け先 | `{ children: ReactNode, header: ReactNode }` | - | main landmark | スキップリンク対応 | レスポンシブ対応 | - |
| **Container** | グリッドレイアウトの基底 | 12カラム（モバイル4カラム）レイアウト | `{ columns?: number, gutter?: number, children: ReactNode }` | - | - | - | 375/768/1024対応 | - |
| **MessageList** | メッセージの連続表示 | 日付グループ化、新着時自動スクロール | `{ messages: Message[], autoScroll?: boolean }` | `loading \| loaded \| error` | 適切なセマンティクス | - | 縦スクロール対応 | 行単位で再送操作 |
| **MessageBubble** | 個別メッセージの表示 | variant切替、送信状態表示 | `{ message: Message, variant: 'user' \| 'ai' \| 'error', status: MessageStatus }` | `sending \| sent \| failed` | 適切なラベル | - | テキスト折り返し | 再送アクション |
| **DateLabel** | 日付区切りラベル | 人間可読形式表示、重複抑制 | `{ date: Date, format?: string }` | - | 適切なセマンティクス | - | 中央配置 | - |
| **TypingIndicator** | AI応答中の可視インジケータ | 表示/非表示制御、動き軽減設定追随 | `{ visible: boolean, reducedMotion?: boolean }` | `visible \| hidden` | 状態告知 | - | 固定位置 | - |
| **StreamingMessage** | 受信中テキストの段階的表示 | 進行状態切替 | `{ content: string, isComplete: boolean }` | `streaming \| complete` | LiveRegion委譲 | - | テキスト折り返し | - |
| **MessageInput** | 送信用テキスト入力 | 1-5行自動拡張、Enter送信、Shift+Enter改行 | `{ value: string, onChange: (value: string) => void, onSubmit: () => void, disabled?: boolean }` | `enabled \| disabled \| sending` | 適切なラベル | Enter/Shift+Enter | モバイル最適化 | 送信失敗リカバリ |
| **SendButton** | 送信操作の明示的トリガー | 無効化・読み込み状態表示 | `{ onClick: () => void, disabled?: boolean, loading?: boolean }` | `enabled \| disabled \| loading` | ラベル/代替テキスト | Enter/Space | 44×44px最小 | - |
| **MessageStatus** | メッセージ送信状態表示 | failed時の再試行操作提示 | `{ status: 'sending' \| 'sent' \| 'failed', onRetry?: () => void }` | `sending \| sent \| failed` | 状態告知 | 再試行操作 | アイコン表示 | 再試行操作 |
| **ScrollToBottom** | 最新位置への移動 | 表示条件での出し分け、固定位置操作 | `{ visible: boolean, onClick: () => void }` | `visible \| hidden` | 適切なラベル | Tab/Enter | 固定位置 | - |
| **FilterSection** | ダッシュボード期間フィルタコンテナ | 日付範囲表示・選択、適用タイミング制御 | `{ dateRange: DateRange, onDateRangeChange: (range: DateRange) => void }` | - | section landmark | - | レスポンシブ配置 | フィルタエラー |
| **DateRangePicker** | 開始日〜終了日の選択 | 当月初〜本日初期値、制約設定、変更時再計算 | `{ startDate: Date, endDate: Date, onChange: (start: Date, end: Date) => void, minDate?: Date, maxDate?: Date }` | `selecting \| selected` | 日付入力支援 | 日付ナビゲーション | モバイル最適化 | 無効日付エラー |
| **MetricsGrid** | 主要指標カードのレイアウト | 4種指標配置、レスポンシブ対応 | `{ metrics: Metric[], columns?: number }` | `loading \| loaded \| error` | 適切なグルーピング | - | 1-4カラム可変 | セクションエラー |
| **MetricCard** | 個別メトリクスの表示 | 主要値・補助テキスト表示、詳細導線 | `{ title: string, value: number \| string, subtitle?: string, onClick?: () => void }` | `default \| clickable \| loading` | 適切なラベル | クリック操作 | カード最適化 | データエラー |
| **LineChart** | 期間推移の可視化 | 期間変更追随、ツールチップ・凡例、動き軽減 | `{ data: ChartData[], xAxis: string, yAxis: string, reducedMotion?: boolean }` | `loading \| loaded \| error` | データ表現 | - | レスポンシブ | データエラー |
| **Button** | 基本操作トリガー | variant・状態表現 | `{ variant: 'primary' \| 'secondary' \| 'ghost', disabled?: boolean, loading?: boolean, children: ReactNode, onClick: () => void }` | `enabled \| disabled \| loading` | ラベル明示、44×44px最小 | Tab/Enter/Space | タッチ最適化 | - |
| **Toast** | 非モーダルな通知 | 成功/エラー/情報表示、自動消去、手動閉じる | `{ type: 'success' \| 'error' \| 'info', message: string, duration?: number, onClose?: () => void }` | `showing \| hiding` | ライブ領域通知 | Escape閉じる | 固定位置 | - |
| **LoadingSpinner** | 処理中の可視フィードバック | サイズバリエーション、読み上げテキスト | `{ size: 'small' \| 'medium' \| 'large', label?: string }` | `spinning` | 読み上げ用テキスト | - | サイズ対応 | - |
| **SkipNavLink** | 主要コンテンツへスキップ | 最初のTab到達、フォーカス時のみ可視 | `{ href: string, children: ReactNode }` | `hidden \| focused` | スキップリンク標準 | Tab移動 | - | - |
| **LiveRegion** | 動的更新の音声通知 | ストリーミング・Toast内容告知、過剰更新抑制 | `{ announcement: string, politeness: 'polite' \| 'assertive' }` | `announcing \| idle` | ライブ領域標準 | - | - | - |
| **ReducedMotionProvider** | 動きの軽減設定の集約 | OS設定追随、アニメーション抑制 | `{ children: ReactNode }` | `reduced \| full` | - | - | - | - |

## 3. Technical Implementation Details

### Core Dependencies (from package.json)
- **React 19.1.0**: Latest React with concurrent features
- **Next.js 15.4.6**: App Router, Turbo mode support
- **TypeScript 5**: Full type safety
- **Tailwind CSS 4**: Utility-first styling
- **Radix UI**: Accessible primitives (@radix-ui/react-slot)

### State Management Stack
- **Zustand 5.0.7**: Global state management
- **React Hook Form 7.62.0**: Form state and validation
- **Zod 4.0.15**: Runtime type validation

### Database & Backend
- **Prisma 6.13.0**: Database ORM and client
- **Supabase**: Real-time database and auth
  - `@supabase/supabase-js 2.54.0`
  - `@supabase/ssr 0.6.1`

### UI Framework Components
- **Lucide React 0.537.0**: Icon system
- **Class Variance Authority 0.7.1**: Component variants
- **clsx 2.1.1 + tailwind-merge 3.3.1**: Conditional classes

### Development & Testing
- **Storybook 9.1.1**: Component development and documentation
- **Vitest 3.2.4**: Unit testing framework
- **Playwright 1.54.2**: E2E testing
- **ESLint + Prettier**: Code quality and formatting

## 4. shadcn/ui Component Mapping

| Component Name | Implementation Approach | Primary Libraries |
|----------------|------------------------|------------------|
| **Header** | Custom Tailwind layout | Next.js App Router |
| **Navigation** | Radix UI primitives | @radix-ui/react-slot |
| **Layout** | Next.js layout pattern | React 19 |
| **Container** | Tailwind CSS Grid | Custom utilities |
| **MessageList** | Custom scroll container | Zustand state |
| **MessageBubble** | Card-based design | Class-variance-authority |
| **DateLabel** | Temporal formatting | Custom utilities |
| **TypingIndicator** | CSS animations | Lucide icons |
| **StreamingMessage** | React Suspense patterns | Real-time updates |
| **MessageInput** | React Hook Form | Zod validation |
| **SendButton** | Radix Button primitive | Loading states |
| **MessageStatus** | State-driven icons | Lucide React |
| **ScrollToBottom** | Intersection Observer | Custom hook |
| **FilterSection** | Form container | React Hook Form |
| **DateRangePicker** | Custom date picker | Temporal API polyfill |
| **MetricsGrid** | CSS Grid layout | Responsive design |
| **MetricCard** | Card component | Click interactions |
| **LineChart** | Canvas/SVG charts | Custom chart library |
| **Button** | Radix Button base | Variant system |
| **Toast** | Portal-based overlay | Zustand state |
| **LoadingSpinner** | CSS animations | Lucide icons |
| **SkipNavLink** | Accessibility pattern | Custom implementation |
| **LiveRegion** | ARIA live regions | Custom hook |
| **ReducedMotionProvider** | React Context | Media query detection |

## 5. Development Standards

### Type Safety
- Full TypeScript coverage with strict mode
- Zod schemas for runtime validation
- Props interface definitions for all components

### Performance Optimizations
- React 19 concurrent features
- Next.js 15 Turbo mode
- Code splitting and lazy loading
- Optimized re-renders with Zustand

### Testing Strategy
- **Unit Tests**: Vitest with React Testing Library
- **Visual Tests**: Storybook with Chromatic
- **E2E Tests**: Playwright
- **Accessibility**: @storybook/addon-a11y

### Code Quality
- ESLint with TypeScript rules
- Prettier with Tailwind plugin
- Husky pre-commit hooks
- Strict TypeScript configuration

### Build & Deployment
- Next.js production build optimization
- Static generation where possible
- Edge runtime compatibility
- Performance monitoring integration