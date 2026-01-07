import React, { useState, useRef, useEffect } from 'react'
import { Button } from '@/src/components/ui/button'
import { Input } from '@/src/components/ui/input'
import { Search, Send } from 'react-icons/all'

interface SearchInputProps {
  onSearch: (query: string) => void
  isLoading: boolean
  disabled?: boolean
  placeholder?: string
}

export default function SearchInput({
  onSearch,
  isLoading,
  disabled = false,
  placeholder = 'Ask anything about your documents...',
}: SearchInputProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && !isLoading && !disabled) {
      onSearch(query)
      setQuery('')
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading && !disabled) {
      e.preventDefault()
      if (query.trim()) {
        onSearch(query)
        setQuery('')
      }
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
          <Input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            disabled={isLoading || disabled}
            className="pl-10 h-12 bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500 focus:border-cyan-500 focus:ring-cyan-500/20"
          />
        </div>
        <Button
          type="submit"
          disabled={isLoading || disabled || !query.trim()}
          className="h-12 px-6 bg-cyan-600 hover:bg-cyan-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white"
        >
          {isLoading ? (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-gray-300 border-t-white rounded-full animate-spin" />
              <span>Searching...</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              <span>Search</span>
            </div>
          )}
        </Button>
      </div>
      <p className="text-xs text-gray-500 mt-2">
        Press Enter to search, Shift+Enter for new line
      </p>
    </form>
  )
}
