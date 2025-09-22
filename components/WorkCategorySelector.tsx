import React from 'react'
import { workCategories, beforeAfterOptions, WorkCategory } from '@/lib/workCategories'

// 施工内容選択のプロパティ
interface WorkCategorySelectorProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (category: WorkCategory, beforeAfter: string) => void
}

export default function WorkCategorySelector({ isOpen, onClose, onSelect }: WorkCategorySelectorProps) {
  if (!isOpen) return null

  const handleCategorySelect = (category: WorkCategory) => {
    if (category.hasBeforeAfter) {
      // ビフォー・アフター選択が必要な場合
      const beforeAfter = beforeAfterOptions[0].id // デフォルトでビフォーを選択
      onSelect(category, beforeAfter)
    } else {
      // ビフォー・アフター選択が不要な場合
      onSelect(category, '')
    }
  }

  const handleBeforeAfterSelect = (category: WorkCategory, beforeAfter: string) => {
    onSelect(category, beforeAfter)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-y-auto">
        {/* ヘッダー */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold text-gray-900">施工内容を選択してください</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* 施工内容リスト */}
        <div className="p-6">
          <div className="grid grid-cols-1 gap-2">
            {workCategories.map((category) => (
              <div key={category.id} className="border rounded-lg">
                {category.hasBeforeAfter ? (
                  // ビフォー・アフター選択が必要な場合
                  <div>
                    <div className="p-4 bg-gray-50 border-b">
                      <h3 className="font-medium text-gray-900">{category.name}</h3>
                    </div>
                    <div className="grid grid-cols-2">
                      {beforeAfterOptions.map((option) => (
                        <button
                          key={option.id}
                          onClick={() => handleBeforeAfterSelect(category, option.id)}
                          className="p-3 text-left hover:bg-gray-50 border-r last:border-r-0 transition-colors"
                        >
                          <span className="font-medium text-gray-900">{option.name}</span>
                          <span className="block text-sm text-gray-500">({option.id})</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  // ビフォー・アフター選択が不要な場合
                  <button
                    onClick={() => handleCategorySelect(category)}
                    className="w-full p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="font-medium text-gray-900">{category.name}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* フッター */}
        <div className="flex justify-end p-6 border-t bg-gray-50">
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            キャンセル
          </button>
        </div>
      </div>
    </div>
  )
}
