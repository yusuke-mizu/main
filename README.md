# LabourLink - 社労士向け顧客管理システム モックアップ

React + TypeScript + TailwindCSS で作成した、社労士向けSaaSのデモ画面です。

## 起動方法

```bash
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開いてください。

## 画面構成

- **ダッシュボード** - サマリーカード、リスクランキング、通知、対応予定
- **顧問先一覧** - テーブル表示、検索・フィルタ機能
- **顧問先詳細** - 会社概要、タブ（概要/勤怠/給与/社会保険/AI監査）
- **AI監査** - 自動レビュー結果、リスクレベル、対応済みチェック
- **タイムライン** - 社労士の対応履歴

## 技術スタック

- React 18 + TypeScript
- TailwindCSS
- shadcn/ui スタイル（1ファイル内にインライン実装）
- lucide-react（アイコン）
- Vite

メインコードは `src/App.tsx` に1ファイルで完結しています。
