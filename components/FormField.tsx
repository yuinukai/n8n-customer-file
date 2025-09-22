import React from 'react'

// フォームフィールドの基本コンポーネント
interface FormFieldProps {
  label: string
  required?: boolean
  children: React.ReactNode
}

export default function FormField({ label, required = false, children }: FormFieldProps) {
  return (
    <div>
      <label className="form-label">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  )
}

// テキスト入力フィールド
interface TextInputProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  required?: boolean
  type?: string
}

export function TextInput({ 
  value, 
  onChange, 
  placeholder, 
  required = false, 
  type = "text" 
}: TextInputProps) {
  return (
    <input
      type={type}
      required={required}
      className="form-input"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}

// テキストエリアフィールド
interface TextAreaProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  rows?: number
}

export function TextArea({ value, onChange, placeholder, rows = 4 }: TextAreaProps) {
  return (
    <textarea
      className="form-textarea"
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
    />
  )
}
