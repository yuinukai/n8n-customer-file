import { createClient } from '@sanity/client'

// Sanityクライアントの設定
export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'qk5uocbe',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  token: process.env.SANITY_API_TOKEN || '',
  apiVersion: '2023-12-01',
})

// 顧客データの型定義（N8N連携用にシンプルに設計）
export interface CustomerData {
  customer: string    // 氏名
  address: string     // 住所
  tell: string        // 電話番号
  paint: string[]     // 使用塗料（複数対応）
  workImage: string[] // 施工写真（複数対応）
  paintNumber: string // 使用色番号
  estimate: string    // 見積書
  meeting: string     // 打ち合わせ内容
  comment: string     // コメント
}

// 顧客データをSanityに保存する関数
export async function saveCustomerData(data: CustomerData) {
  try {
    // Sanityに保存するドキュメントの形式
    const doc = {
      _type: 'customer',  // Sanityのドキュメントタイプ
      ...data,           // 顧客データを展開
    }

    // Sanityに保存
    const result = await client.create(doc)
    
    return { 
      success: true, 
      id: result._id,
      data: data  // N8N用に元データも返す
    }
  } catch (error) {
    console.error('顧客データの保存エラー:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : '不明なエラーが発生しました' 
    }
  }
}
