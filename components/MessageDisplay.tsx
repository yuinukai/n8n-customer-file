import React from 'react'

// メッセージ表示コンポーネント
interface MessageDisplayProps {
  type: 'success' | 'error'
  message: string
}

export default function MessageDisplay({ type, message }: MessageDisplayProps) {
  const isSuccess = type === 'success'
  
  return (
    <div className={`p-4 rounded-md ${
      isSuccess 
        ? 'bg-green-50 text-green-800 border border-green-200' 
        : 'bg-red-50 text-red-800 border border-red-200'
    }`}>
      <div className="flex items-center">
        {/* アイコン */}
        <div className={`mr-2 ${isSuccess ? 'text-green-600' : 'text-red-600'}`}>
          {isSuccess ? '✓' : '⚠'}
        </div>
        {/* メッセージ */}
        <span>{message}</span>
      </div>
    </div>
  )
}
