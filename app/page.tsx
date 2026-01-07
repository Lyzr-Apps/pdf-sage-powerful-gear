'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Card } from '@/src/components/ui/card'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { ScrollArea } from '@/src/components/ui/scroll-area'
import { AlertCircle, Upload, Search, ChevronRight, X, FileText, Trash2 } from 'react-icons/all'
import DocumentSidebar from './components/DocumentSidebar'
import ChatMessage from './components/ChatMessage'
import SearchInput from './components/SearchInput'
import SourcePanel from './components/SourcePanel'
import EmptyState from './components/EmptyState'
import LoadingIndicator from './components/LoadingIndicator'

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  citations?: Array<{ source: string; excerpt: string; page?: number }>
  timestamp: Date
}

interface Document {
  id: string
  name: string
  size: number
  uploadedAt: Date
}

const AGENT_ID = '695e19f252ab53b7bf377c7e'

export default function HomePage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [documents, setDocuments] = useState<Document[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedCitation, setSelectedCitation] = useState<{ source: string; excerpt: string; page?: number } | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const handleSearch = async (query: string) => {
    if (!query.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: query,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agent_id: AGENT_ID,
          message: query,
        }),
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: data.response || data.message || 'No response received',
        citations: data.citations || [],
        timestamp: new Date(),
      }

      setMessages(prev => [...prev, assistantMessage])
    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'Sorry, I encountered an error while searching. Please try again.',
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileUpload = async (files: FileList | null) => {
    if (!files) return

    const formData = new FormData()
    Array.from(files).forEach(file => {
      if (file.type === 'application/pdf') {
        formData.append('files', file)
      }
    })

    if (formData.getAll('files').length === 0) {
      alert('Please select PDF files only')
      return
    }

    try {
      setIsLoading(true)
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      const newDocs = Array.from(files)
        .filter(f => f.type === 'application/pdf')
        .map(f => ({
          id: Math.random().toString(),
          name: f.name,
          size: f.size,
          uploadedAt: new Date(),
        }))

      setDocuments(prev => [...prev, ...newDocs])
    } catch (error) {
      console.error('Upload error:', error)
      alert('Failed to upload files')
    } finally {
      setIsLoading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleFileUpload(e.dataTransfer.files)
  }

  const deleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== id))
  }

  const clearChat = () => {
    setMessages([])
  }

  return (
    <div className="flex h-screen bg-gray-950 text-gray-100">
      {/* Left Sidebar - Document Management */}
      <DocumentSidebar
        documents={documents}
        onUploadClick={() => fileInputRef.current?.click()}
        onDeleteDocument={deleteDocument}
        isLoading={isLoading}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-gray-800 bg-gray-900/50 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Knowledge Search</h1>
              <p className="text-sm text-gray-400 mt-1">Ask questions about your documents</p>
            </div>
            {messages.length > 0 && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearChat}
                className="text-gray-300 border-gray-700 hover:bg-gray-800"
              >
                Clear Chat
              </Button>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {messages.length === 0 ? (
            <EmptyState />
          ) : (
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4 max-w-4xl mx-auto w-full">
                {messages.map((message, index) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    onCitationClick={setSelectedCitation}
                  />
                ))}
                {isLoading && <LoadingIndicator />}
                <div ref={scrollRef} />
              </div>
            </ScrollArea>
          )}
        </div>

        {/* Search Input Area */}
        <div className="border-t border-gray-800 bg-gray-900/50 p-6">
          <div className="max-w-4xl mx-auto">
            <SearchInput
              onSearch={handleSearch}
              isLoading={isLoading}
              disabled={documents.length === 0}
              placeholder={documents.length === 0 ? 'Upload documents first...' : 'Ask anything about your documents...'}
            />
            {documents.length === 0 && (
              <p className="text-xs text-gray-500 mt-2">Upload PDF documents to get started</p>
            )}
          </div>
        </div>
      </div>

      {/* Right Sidebar - Source Panel */}
      {selectedCitation && (
        <SourcePanel
          citation={selectedCitation}
          onClose={() => setSelectedCitation(null)}
        />
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf"
        onChange={e => handleFileUpload(e.target.files)}
        className="hidden"
      />

      {/* Drag and Drop Overlay */}
      {isDragging && (
        <div
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div className="bg-gray-800 border-2 border-dashed border-cyan-500 rounded-lg p-12 text-center">
            <Upload className="w-12 h-12 text-cyan-500 mx-auto mb-4" />
            <p className="text-lg font-semibold text-white mb-2">Drop your PDF files here</p>
            <p className="text-sm text-gray-400">Files will be added to your knowledge base</p>
          </div>
        </div>
      )}
    </div>
  )
}
