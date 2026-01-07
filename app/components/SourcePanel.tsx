import React, { useState } from 'react'
import { Card } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { X, Copy, Check, FileText } from 'react-icons/all'

interface SourcePanelProps {
  citation: {
    source: string
    excerpt: string
    page?: number
  }
  onClose: () => void
}

export default function SourcePanel({ citation, onClose }: SourcePanelProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citation.excerpt)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="w-80 border-l border-gray-800 bg-gray-900 flex flex-col animate-in slide-in-from-right">
      {/* Header */}
      <div className="border-b border-gray-800 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-cyan-500" />
          <h3 className="font-semibold text-white">Source Details</h3>
        </div>
        <button
          onClick={onClose}
          className="text-gray-500 hover:text-gray-300 transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-4">
          {/* Source Info */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2">DOCUMENT</p>
            <Card className="bg-gray-800/50 border-gray-700 p-3">
              <p className="text-sm font-medium text-cyan-400 break-words">
                {citation.source}
              </p>
              {citation.page && (
                <p className="text-xs text-gray-500 mt-2">Page {citation.page}</p>
              )}
            </Card>
          </div>

          {/* Excerpt */}
          <div>
            <p className="text-xs font-semibold text-gray-400 mb-2">EXCERPT</p>
            <Card className="bg-gray-800/50 border-gray-700 p-3">
              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap break-words">
                {citation.excerpt}
              </p>
            </Card>
          </div>

          {/* Actions */}
          <div className="pt-2">
            <Button
              onClick={handleCopy}
              variant="outline"
              className="w-full border-gray-700 text-gray-300 hover:bg-gray-800"
              size="sm"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 mr-2 text-green-500" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 mr-2" />
                  Copy Excerpt
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="border-t border-gray-800 p-4 bg-gray-800/30">
        <p className="text-xs text-gray-500">
          Click citations in messages to view related sources
        </p>
      </div>
    </div>
  )
}
