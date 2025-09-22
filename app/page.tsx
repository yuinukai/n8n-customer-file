'use client'

import CustomerForm from '@/components/CustomerForm'
import { CustomerData } from '@/lib/sanity'

export default function Home() {
  const handleSubmit = async (data: CustomerData) => {
    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || '保存に失敗しました')
      }

      console.log('保存されたデータ（N8N用）:', result.customerData)
      
    } catch (error) {
      console.error('Error:', error)
      throw error
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <CustomerForm onSubmit={handleSubmit} />
    </main>
  )
}
