import React from 'react'
import { Button } from '@/src/components/ui/button'
import { ScrollArea } from '@/src/components/ui/scroll-area'
import { Upload, FileText, Trash2, Calendar } from 'react-icons/all'
import { Card } from '@/src/components/ui/card'

interface Document {
  id: string
  name: string
  size: number
  uploadedAt: Date
}

interface DocumentSidebarProps {
  documents: Document[]
  onUploadClick: () => void
  onDeleteDocument: (id: string) => void
  isLoading: boolean
}

export default function DocumentSidebar({
  documents,
  onUploadClick,
  onDeleteDocument,
  isLoading,
}: DocumentSidebarProps) {
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const formatDate = (date: Date): string => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <div className="w-64 border-r border-gray-800 bg-gray-900 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <h2 className="text-lg font-semibold text-white mb-3">Documents</h2>
        <Button
          onClick={onUploadClick}
          disabled={isLoading}
          className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
          size="sm"
        >
          <Upload className="w-4 h-4 mr-2" />
          Add Documents
        </Button>
      </div>

      {/* Documents List */}
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-2">
          {documents.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No documents uploaded</p>
              <p className="text-xs text-gray-600 mt-1">Start by adding your PDFs</p>
            </div>
          ) : (
            documents.map(doc => (
              <div
                key={doc.id}
                className="p-3 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors group"
              >
                <div className="flex items-start gap-2">
                  <FileText className="w-4 h-4 text-cyan-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-200 truncate">{doc.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{formatFileSize(doc.size)}</span>
                      <span className="text-xs text-gray-600">•</span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {formatDate(doc.uploadedAt)}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="mt-2 opacity-0 group-hover:opacity-100 transition-opacity text-gray-500 hover:text-red-400 w-full text-left py-1 px-2 rounded text-xs flex items-center gap-2 hover:bg-gray-700/50"
                >
                  <Trash2 className="w-3 h-3" />
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </ScrollArea>

      {/* Footer Stats */}
      {documents.length > 0 && (
        <div className="border-t border-gray-800 p-4 bg-gray-800/30">
          <div className="text-xs text-gray-500">
            <p>{documents.length} document{documents.length !== 1 ? 's' : ''} indexed</p>
            <p className="mt-1">
              Total size: {formatFileSize(documents.reduce((sum, doc) => sum + doc.size, 0))}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
