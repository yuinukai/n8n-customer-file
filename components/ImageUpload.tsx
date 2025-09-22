import React, { useState, useRef } from 'react'
import { WorkCategory } from '@/lib/workCategories'
import { UploadedImage, createRenamedFile, validateFiles } from '@/lib/fileUtils'
import WorkCategorySelector from './WorkCategorySelector'

// 画像アップロードコンポーネント
interface ImageUploadProps {
  images: UploadedImage[]
  customerName: string
  onUpload: (images: UploadedImage[]) => void
  onRemoveImage: (index: number) => void
}

export default function ImageUpload({ images, customerName, onUpload, onRemoveImage }: ImageUploadProps) {
  const [isSelectorOpen, setIsSelectorOpen] = useState(false)
  const [pendingFiles, setPendingFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  // ファイル選択ボタンクリック
  const handleSelectFiles = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  // ファイル選択時の処理
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files
    if (!files || files.length === 0) return

    // ファイルのバリデーション
    const { valid, errors } = validateFiles(files)
    
    if (errors.length > 0) {
      alert('エラー:\n' + errors.join('\n'))
      return
    }

    // 有効なファイルを一時保存
    setPendingFiles(Array.from(valid))
    setIsSelectorOpen(true)

    // ファイル入力リセット
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // 施工内容選択後の処理
  const handleCategorySelect = (category: WorkCategory, beforeAfter: string) => {
    if (pendingFiles.length === 0) return

    const newImages: UploadedImage[] = pendingFiles.map((file, index) => {
      // ファイル名を変更
      const renamedFile = createRenamedFile(file, customerName, category, beforeAfter)
      
      // プレビュー用のURLを作成
      const preview = URL.createObjectURL(file)
      
      return {
        id: `${Date.now()}-${index}`,
        file: renamedFile,
        preview,
        category,
        beforeAfter,
        renamedFileName: renamedFile.name
      }
    })

    // 親コンポーネントに新しい画像を追加
    onUpload([...images, ...newImages])
    
    // 状態をリセット
    setPendingFiles([])
    setIsSelectorOpen(false)
  }

  // モーダルを閉じる
  const handleCloseSelector = () => {
    setIsSelectorOpen(false)
    setPendingFiles([])
  }

  return (
    <div>
      <label className="form-label">施工写真</label>
      
      {/* ファイル選択ボタン */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={handleSelectFiles}
          className="btn-primary w-full"
        >
          📁 ファイルを選択
        </button>
        
        {/* 隠しファイル入力 */}
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
      
      {/* アップロードされた画像の表示 */}
      {images.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            アップロード済み画像 ({images.length}件)
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {images.map((image, index) => (
              <div key={image.id} className="border rounded-lg p-3">
                <div className="relative">
                  <img
                    src={image.preview}
                    alt={image.renamedFileName}
                    className="w-full h-32 object-cover rounded-md"
                  />
                  {/* 画像削除ボタン */}
                  <button
                    type="button"
                    onClick={() => onRemoveImage(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
                    title="画像を削除"
                  >
                    ×
                  </button>
                </div>
                {/* 画像情報 */}
                <div className="mt-2 text-xs text-gray-600">
                  <div className="font-medium">{image.renamedFileName}</div>
                  <div>{image.category.name} - {image.beforeAfter === 'before' ? 'ビフォー' : 'アフター'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 施工内容選択モーダル */}
      <WorkCategorySelector
        isOpen={isSelectorOpen}
        onClose={handleCloseSelector}
        onSelect={handleCategorySelect}
      />
    </div>
  )
}
