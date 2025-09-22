# 外壁塗装業 顧客データ入力システム

Next.jsで構築された外壁塗装業向けの顧客データ入力システムです。入力されたデータはSanityに保存され、N8Nでの自動化ワークフローに対応しています。

## 🎯 主な機能

### 📝 顧客データ入力
- **基本情報**: 氏名、住所、電話番号（必須項目）
- **塗料情報**: 使用塗料の複数入力対応（動的に追加・削除可能）
- **施工管理**: 施工写真のアップロード（複数画像対応）
- **詳細情報**: 色番号、見積書、打ち合わせ内容、コメント

### 🎨 ユーザーインターフェース
- **モダンデザイン**: Tailwind CSSを使用したクリーンなUI
- **レスポンシブ対応**: PC・タブレット・スマートフォンに対応
- **直感的操作**: 分かりやすいフォーム設計とエラーハンドリング

### 🔗 N8N連携対応
- **独立JSONキー**: 各データフィールドが独立したキーで出力
- **ドラッグ&ドロップ**: N8Nで簡単にワークフローに組み込み可能
- **拡張性**: 新しいフィールドの追加・変更が容易

## 🚀 本番環境セットアップ手順

### 1. 依存関係のインストール

```bash
npm install
```

### 2. Sanityプロジェクトの作成

1. [sanity.io](https://www.sanity.io) にアクセス
2. アカウント作成・ログイン
3. 「Create new project」をクリック
4. プロジェクト名を入力（例：`外壁塗装業顧客管理`）

### 3. 環境変数の設定

本番環境では、以下の環境変数を設定してください：

```env
# Sanity Configuration (本番環境)
NEXT_PUBLIC_SANITY_PROJECT_ID=your_production_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_production_api_token_here
```

### 3. Sanityの設定

Sanityでプロジェクトを作成し、以下のスキーマを設定してください：

```javascript
// schemas/customer.js
export default {
  name: 'customer',
  title: 'Customer',
  type: 'document',
  fields: [
    {
      name: 'customer',
      title: 'Customer Name',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'address',
      title: 'Address',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'tell',
      title: 'Phone Number',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'paint',
      title: 'Paint',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
      name: 'workImage',
      title: 'Work Images',
      type: 'array',
      of: [{ type: 'string' }]
    },
    {
      name: 'paintNumber',
      title: 'Paint Number',
      type: 'string'
    },
    {
      name: 'estimate',
      title: 'Estimate',
      type: 'text'
    },
    {
      name: 'meeting',
      title: 'Meeting Notes',
      type: 'text'
    },
    {
      name: 'comment',
      title: 'Comment',
      type: 'text'
    }
  ]
}
```

### 4. 本番環境でのデプロイ

#### **Vercelでのデプロイ**
```bash
# Vercel CLIをインストール
npm i -g vercel

# デプロイ
vercel --prod
```

#### **Dockerでのデプロイ**
```bash
# Dockerイメージをビルド
docker build -t customer-data-input .

# コンテナを起動
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id \
  -e NEXT_PUBLIC_SANITY_DATASET=production \
  -e SANITY_API_TOKEN=your_api_token \
  customer-data-input
```

#### **環境変数の設定**
本番環境では、以下の環境変数を必ず設定してください：
- `NEXT_PUBLIC_SANITY_PROJECT_ID`: SanityプロジェクトID
- `NEXT_PUBLIC_SANITY_DATASET`: データセット名（通常は`production`）
- `SANITY_API_TOKEN`: Sanity APIトークン

## 🔗 N8N連携について

このシステムはN8Nでの自動化ワークフローに対応しています。データ保存時に以下のJSON形式でデータが出力されます：

### 📊 出力データ形式

```json
{
  "success": true,
  "message": "顧客データが正常に保存されました",
  "id": "sanity_document_id",
  "customerData": {
    "customer": "顧客名",           // 氏名
    "address": "住所",             // 住所  
    "tell": "電話番号",            // 電話番号
    "paint": ["塗料1", "塗料2"],    // 使用塗料（配列）
    "workImage": ["画像URL1"],      // 施工写真（配列）
    "paintNumber": "色番号",        // 使用色番号
    "estimate": "見積書内容",       // 見積書
    "meeting": "打ち合わせ内容",    // 打ち合わせ内容
    "comment": "コメント"          // コメント
  }
}
```

### 🎯 N8Nでの使用方法

1. **Webhookトリガー**: このアプリのAPIエンドポイント（`/api/customers`）をWebhookとして設定
2. **データ取得**: `customerData`オブジェクトから各フィールドをドラッグ&ドロップ
3. **ワークフロー構築**: 各キーは独立しているため、必要なフィールドのみを選択可能

### 🔧 カスタマイズ

新しいフィールドを追加する場合：
1. `lib/sanity.ts`の`CustomerData`インターフェースに追加
2. フォームコンポーネントに新しいフィールドを追加
3. APIレスポンスに自動的に含まれる

## 📁 プロジェクト構造

```
├── app/                          # Next.js App Router
│   ├── api/customers/route.ts    # API エンドポイント（データ保存）
│   ├── globals.css               # グローバルスタイル
│   ├── layout.tsx                # アプリケーションレイアウト
│   └── page.tsx                  # メインページ
├── components/                   # Reactコンポーネント
│   ├── CustomerForm.tsx          # メイン顧客フォーム
│   ├── FormField.tsx             # 再利用可能なフォームフィールド
│   ├── PaintFields.tsx           # 塗料入力フィールド管理
│   ├── ImageUpload.tsx           # 画像アップロード機能
│   └── MessageDisplay.tsx        # メッセージ表示
├── lib/
│   └── sanity.ts                 # Sanity設定と型定義
├── package.json                  # 依存関係とスクリプト
├── tailwind.config.js            # Tailwind CSS設定
├── tsconfig.json                 # TypeScript設定
└── README.md                     # このファイル
```

### 🧩 コンポーネント構成

- **CustomerForm.tsx**: メインのフォームコンポーネント（状態管理とフォーム送信）
- **FormField.tsx**: 基本的な入力フィールド（TextInput、TextArea）
- **PaintFields.tsx**: 塗料の動的追加・削除機能
- **ImageUpload.tsx**: 複数画像のアップロードと表示
- **MessageDisplay.tsx**: 成功・エラーメッセージの表示

## 技術スタック

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Sanity CMS
- N8N対応

## カスタマイズ

### フィールドの追加・変更

`lib/sanity.ts`の`CustomerData`インターフェースを変更することで、簡単にフィールドを追加・変更できます。

### スタイルの変更

`tailwind.config.js`でカラーテーマを変更し、`app/globals.css`でコンポーネントスタイルを調整できます。
