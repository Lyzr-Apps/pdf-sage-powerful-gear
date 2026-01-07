import React from 'react'
import { Search, FileText, Sparkles } from 'react-icons/all'

export default function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 rounded-full blur-lg" />
            <Search className="w-16 h-16 text-cyan-500 relative" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Start Your Search</h2>
        <p className="text-gray-400 mb-6">
          Upload PDF documents from the sidebar, then ask questions about them using natural language.
        </p>
        <div className="space-y-3 text-left bg-gray-800/50 rounded-lg p-4 border border-gray-700">
          <div className="flex gap-3">
            <FileText className="w-5 h-5 text-cyan-500 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-300">Upload Documents</p>
              <p className="text-xs text-gray-500">Add PDF files to your knowledge base</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Search className="w-5 h-5 text-cyan-500 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-300">Ask Questions</p>
              <p className="text-xs text-gray-500">Query your documents with natural language</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Sparkles className="w-5 h-5 text-cyan-500 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-300">Get Answers</p>
              <p className="text-xs text-gray-500">Receive citation-backed responses</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
