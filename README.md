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

## Cloudflare Pages へのデプロイ

Git 連携で Cloudflare Pages に公開する手順です。

### 1. リポジトリを GitHub に push

```bash
git add .
git commit -m "Add Cloudflare Pages deployment config"
git push origin main
```

### 2. Cloudflare ダッシュボードで Pages プロジェクトを作成

1. [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create**
2. **Pages** → **Connect to Git** を選択
3. GitHub / GitLab アカウントを連携し、このリポジトリを選択
4. ビルド設定を以下のとおり入力

| 項目 | 値 |
|------|-----|
| プロジェクト名 | `labourlink-mockup`（任意） |
| プロダクションブランチ | `main` |
| フレームワークプリセット | **Vite**（または None） |
| ビルドコマンド | `npm run build` |
| ビルド出力ディレクトリ | `dist` |
| ルートディレクトリ | `/`（リポジトリ直下） |

5. **環境変数**（任意）: `NODE_VERSION` = `20`
6. **Save and Deploy** をクリック

`wrangler.toml` に `pages_build_output_dir = "dist"` を設定済みのため、出力ディレクトリは自動認識される場合があります。

### 3. デプロイ確認

- 初回ビルド完了後、`https://<プロジェクト名>.pages.dev` で公開されます
- 以降、`main` ブランチへの push ごとに自動デプロイされます

### 設定ファイル一覧

| ファイル | 用途 |
|---------|------|
| `wrangler.toml` | Cloudflare Pages ビルド出力ディレクトリ指定 |
| `.node-version` | Node.js 20（ビルド環境） |
| `public/_redirects` | SPA 用フォールバックルーティング |
| `public/_headers` | セキュリティヘッダー・静的アセットキャッシュ |

### 注意事項

- `node_modules/` と `dist/` は `.gitignore` に含まれています（リポジトリには含めない）
- `package-lock.json` はコミットしてください（Cloudflare の再現可能ビルドに必要）
- カスタムドメインを使う場合は Pages プロジェクトの **Custom domains** から設定
