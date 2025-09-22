import { NextRequest, NextResponse } from 'next/server'
import { saveCustomerData, CustomerData } from '@/lib/sanity'

// 顧客データを保存するAPIエンドポイント
export async function POST(request: NextRequest) {
  try {
    // リクエストボディを取得
    const data: CustomerData = await request.json()

    // 必須項目の検証
    const requiredFields = ['customer', 'address', 'tell']
    const missingFields = requiredFields.filter(field => !data[field as keyof CustomerData])
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        { 
          error: `必須項目が入力されていません: ${missingFields.join(', ')}` 
        },
        { status: 400 }
      )
    }

    // Sanityにデータを保存
    const result = await saveCustomerData(data)

    if (result.success) {
      // 成功レスポンス（N8N連携用のJSON形式を含む）
      return NextResponse.json(
        { 
          success: true,
          message: '顧客データが正常に保存されました',
          id: result.id,
          // N8Nでドラッグ&ドロップしやすい形式でデータを返す
          customerData: {
            customer: data.customer,      // 氏名
            address: data.address,        // 住所
            tell: data.tell,             // 電話番号
            paint: data.paint,           // 使用塗料（配列）
            workImage: data.workImage,   // 施工写真（配列）
            paintNumber: data.paintNumber, // 使用色番号
            estimate: data.estimate,     // 見積書
            meeting: data.meeting,       // 打ち合わせ内容
            comment: data.comment        // コメント
          }
        },
        { status: 201 }
      )
    } else {
      // 保存失敗時のエラーレスポンス
      return NextResponse.json(
        { 
          success: false,
          error: result.error || 'データの保存に失敗しました' 
        },
        { status: 500 }
      )
    }
  } catch (error) {
    // 予期しないエラーの処理
    console.error('API エラー:', error)
    
    let errorMessage = 'サーバーエラーが発生しました'
    if (error instanceof SyntaxError) {
      errorMessage = '不正なJSONデータです'
    }
    
    return NextResponse.json(
      { 
        success: false,
        error: errorMessage 
      },
      { status: 500 }
    )
  }
}
