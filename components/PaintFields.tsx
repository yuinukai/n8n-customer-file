import React from 'react'

// 塗料フィールドの管理コンポーネント
interface PaintFieldsProps {
  paints: string[]
  onAddPaint: () => void
  onRemovePaint: (index: number) => void
  onUpdatePaint: (index: number, value: string) => void
}

export default function PaintFields({ 
  paints, 
  onAddPaint, 
  onRemovePaint, 
  onUpdatePaint 
}: PaintFieldsProps) {
  return (
    <div>
      <label className="form-label">使用塗料</label>
      
      {/* 塗料入力フィールド一覧 */}
      {paints.map((paint, index) => (
        <div key={index} className="flex gap-2 mb-2">
          <input
            type="text"
            className="form-input flex-1"
            value={paint}
            onChange={(e) => onUpdatePaint(index, e.target.value)}
            placeholder="塗料名を入力してください"
          />
          {/* 削除ボタン（複数ある場合のみ表示） */}
          {paints.length > 1 && (
            <button
              type="button"
              onClick={() => onRemovePaint(index)}
              className="btn-secondary px-3"
            >
              削除
            </button>
          )}
        </div>
      ))}
      
      {/* 塗料追加ボタン */}
      <button
        type="button"
        onClick={onAddPaint}
        className="btn-secondary text-sm"
      >
        + 塗料を追加
      </button>
    </div>
  )
}
