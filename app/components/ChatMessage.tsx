import React from 'react'
import { Card } from '@/src/components/ui/card'
import { ChevronRight, Copy, Check } from 'react-icons/all'
import { useState } from 'react'

interface Citation {
  source: string
  excerpt: string
  page?: number
}

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  citations?: Citation[]
  timestamp: Date
}

interface ChatMessageProps {
  message: Message
  onCitationClick: (citation: Citation) => void
}

export default function ChatMessage({ message, onCitationClick }: ChatMessageProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content)
      setCopiedId(message.id)
      setTimeout(() => setCopiedId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const renderContentWithCitations = (content: string, citations?: Citation[]) => {
    if (!citations || citations.length === 0) {
      return content
    }

    // Simple regex to find citation patterns like [1], [2], etc.
    const parts = content.split(/(\[\d+\])/)

    return parts.map((part, index) => {
      const match = part.match(/\[(\d+)\]/)
      if (match) {
        const citationIndex = parseInt(match[1]) - 1
        if (citationIndex >= 0 && citationIndex < citations.length) {
          return (
            <button
              key={index}
              onClick={() => onCitationClick(citations[citationIndex])}
              className="inline-flex items-center gap-1 text-cyan-500 hover:text-cyan-400 font-medium transition-colors"
            >
              <span className="inline-block bg-cyan-500/20 px-1.5 py-0.5 rounded text-xs font-semibold">
                {match[1]}
              </span>
            </button>
          )
        }
      }
      return part
    })
  }

  if (message.type === 'user') {
    return (
      <div className="flex justify-end mb-4">
        <div className="max-w-2xl">
          <div className="bg-cyan-600/20 border border-cyan-600/30 rounded-lg px-4 py-3 ml-auto">
            <p className="text-gray-100 text-sm leading-relaxed">{message.content}</p>
          </div>
          <p className="text-xs text-gray-600 mt-1 text-right">
            {message.timestamp.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex justify-start mb-4">
      <div className="max-w-3xl">
        <Card className="bg-gray-800/50 border-gray-700 p-4">
          <div className="text-gray-100 text-sm leading-relaxed prose prose-invert max-w-none">
            <p>{renderContentWithCitations(message.content, message.citations)}</p>

            {message.citations && message.citations.length > 0 && (
              <div className="mt-4 pt-4 border-t border-gray-700">
                <p className="text-xs font-semibold text-gray-400 mb-2">Sources</p>
                <div className="space-y-2">
                  {message.citations.map((citation, idx) => (
                    <button
                      key={idx}
                      onClick={() => onCitationClick(citation)}
                      className="w-full text-left p-2 rounded bg-gray-700/30 hover:bg-gray-700/50 transition-colors group"
                    >
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-cyan-400 truncate">
                            {citation.source}
                          </p>
                          {citation.page && (
                            <p className="text-xs text-gray-500 mt-0.5">Page {citation.page}</p>
                          )}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Card>

        <div className="flex items-center gap-2 mt-2">
          <p className="text-xs text-gray-600">
            {message.timestamp.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </p>
          <button
            onClick={handleCopy}
            className="text-gray-600 hover:text-gray-400 transition-colors p-1"
            title="Copy message"
          >
            {copiedId === message.id ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
