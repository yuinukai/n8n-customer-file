import { generateFileName, WorkCategory } from './workCategories'

// アップロードされた画像の情報
export interface UploadedImage {
  id: string
  file: File
  preview: string
  category: WorkCategory
  beforeAfter: string
  renamedFileName: string
}

// ファイル名を生成してファイルオブジェクトを作成する関数
export function createRenamedFile(originalFile: File, customerName: string, category: WorkCategory, beforeAfter: string): File {
  const newFileName = generateFileName(customerName, category, beforeAfter, originalFile.name)
  
  // 新しいファイルオブジェクトを作成
  const renamedFile = new File([originalFile], newFileName, {
    type: originalFile.type,
    lastModified: originalFile.lastModified
  })
  
  return renamedFile
}

// ファイルの拡張子を取得する関数（大文字小文字対応）
export function getFileExtension(fileName: string): string {
  const parts = fileName.split('.')
  return parts.length > 1 ? parts.pop()?.toLowerCase() || '' : ''
}

// 画像ファイルかどうかを判定する関数
export function isImageFile(file: File): boolean {
  const imageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp', 'image/svg+xml']
  return imageTypes.includes(file.type.toLowerCase())
}

// ファイルサイズをチェックする関数（MB単位）
export function checkFileSize(file: File, maxSizeMB: number = 10): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024
  return file.size <= maxSizeBytes
}

// 複数ファイルのバリデーション
export function validateFiles(files: FileList): { valid: File[], errors: string[] } {
  const validFiles: File[] = []
  const errors: string[] = []
  
  Array.from(files).forEach((file, index) => {
    if (!isImageFile(file)) {
      errors.push(`${file.name}: 画像ファイルではありません`)
      return
    }
    
    if (!checkFileSize(file)) {
      errors.push(`${file.name}: ファイルサイズが大きすぎます（10MB以下）`)
      return
    }
    
    validFiles.push(file)
  })
  
  return { valid: validFiles, errors }
}
