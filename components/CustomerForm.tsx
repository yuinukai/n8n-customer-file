'use client'

import { useState } from 'react'
import { CustomerData } from '@/lib/sanity'
import { UploadedImage } from '@/lib/fileUtils'
import FormField, { TextInput, TextArea } from './FormField'
import PaintFields from './PaintFields'
import ImageUpload from './ImageUpload'
import MessageDisplay from './MessageDisplay'

interface CustomerFormProps {
  onSubmit: (data: CustomerData) => Promise<void>
}

export default function CustomerForm({ onSubmit }: CustomerFormProps) {
  const [formData, setFormData] = useState<CustomerData>({
    customer: '',
    address: '',
    tell: '',
    paint: [''],
    workImage: [],
    paintNumber: '',
    estimate: '',
    meeting: '',
    comment: ''
  })

  // アップロードされた画像の管理
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  // 基本フィールドの更新
  const updateField = (field: keyof CustomerData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // 塗料フィールドの管理
  const addPaintField = () => {
    setFormData(prev => ({
      ...prev,
      paint: [...prev.paint, '']
    }))
  }

  const removePaintField = (index: number) => {
    setFormData(prev => ({
      ...prev,
      paint: prev.paint.filter((_, i) => i !== index)
    }))
  }

  const updatePaintField = (index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      paint: prev.paint.map((item, i) => i === index ? value : item)
    }))
  }

  // 画像アップロードの処理
  const handleImageUpload = (images: UploadedImage[]) => {
    setUploadedImages(images)
    
    // フォームデータにも画像情報を追加
    const imageUrls = images.map(img => img.preview)
    setFormData(prev => ({
      ...prev,
      workImage: imageUrls
    }))
  }

  const removeImage = (index: number) => {
    const newImages = uploadedImages.filter((_, i) => i !== index)
    setUploadedImages(newImages)
    
    // フォームデータも更新
    const imageUrls = newImages.map(img => img.preview)
    setFormData(prev => ({
      ...prev,
      workImage: imageUrls
    }))
  }

  // フォーム送信処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setMessage(null)

    try {
      // 空の塗料フィールドを除外してデータを整理
      const cleanedData = {
        ...formData,
        paint: formData.paint.filter(paint => paint.trim() !== '')
      }

      // データを送信
      await onSubmit(cleanedData)
      setMessage({ type: 'success', text: '顧客データが正常に保存されました！' })
      
      // フォームをリセット
      resetForm()
    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: error instanceof Error ? error.message : '保存中にエラーが発生しました' 
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  // フォームリセット
  const resetForm = () => {
    setFormData({
      customer: '',
      address: '',
      tell: '',
      paint: [''],
      workImage: [],
      paintNumber: '',
      estimate: '',
      meeting: '',
      comment: ''
    })
    setUploadedImages([])
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
          顧客データ入力
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 基本情報セクション */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField label="氏名" required>
              <TextInput
                value={formData.customer}
                onChange={(value) => updateField('customer', value)}
                placeholder="顧客の氏名を入力してください"
                required
              />
            </FormField>

            <FormField label="電話番号" required>
              <TextInput
                value={formData.tell}
                onChange={(value) => updateField('tell', value)}
                placeholder="電話番号を入力してください"
                type="tel"
                required
              />
            </FormField>
          </div>

          <FormField label="住所" required>
            <TextInput
              value={formData.address}
              onChange={(value) => updateField('address', value)}
              placeholder="住所を入力してください"
              required
            />
          </FormField>

          {/* 塗料情報セクション */}
          <PaintFields
            paints={formData.paint}
            onAddPaint={addPaintField}
            onRemovePaint={removePaintField}
            onUpdatePaint={updatePaintField}
          />

          <FormField label="使用色番号">
            <TextInput
              value={formData.paintNumber}
              onChange={(value) => updateField('paintNumber', value)}
              placeholder="色番号を入力してください"
            />
          </FormField>

          {/* 施工写真セクション */}
          <ImageUpload
            images={uploadedImages}
            customerName={formData.customer}
            onUpload={handleImageUpload}
            onRemoveImage={removeImage}
          />

          {/* 詳細情報セクション */}
          <FormField label="見積書">
            <TextArea
              value={formData.estimate}
              onChange={(value) => updateField('estimate', value)}
              placeholder="見積書の内容や詳細を入力してください"
            />
          </FormField>

          <FormField label="打ち合わせ内容">
            <TextArea
              value={formData.meeting}
              onChange={(value) => updateField('meeting', value)}
              placeholder="打ち合わせで話し合った内容を入力してください"
            />
          </FormField>

          <FormField label="コメント">
            <TextArea
              value={formData.comment}
              onChange={(value) => updateField('comment', value)}
              placeholder="その他のコメントやメモを入力してください"
            />
          </FormField>

          {/* メッセージ表示 */}
          {message && (
            <MessageDisplay type={message.type} message={message.text} />
          )}

          {/* 送信ボタン */}
          <div className="flex justify-center pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '保存中...' : '保存'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
