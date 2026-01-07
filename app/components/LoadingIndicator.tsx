import React from 'react'
import { Card } from '@/src/components/ui/card'

export default function LoadingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <Card className="bg-gray-800/50 border-gray-700 p-4 max-w-2xl">
        <div className="space-y-3">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" />
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
          <p className="text-sm text-gray-400">Searching your knowledge base...</p>
        </div>
      </Card>
    </div>
  )
}
