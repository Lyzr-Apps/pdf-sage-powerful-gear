# Knowledge Search Assistant - Complete Setup

## Project Overview
A Perplexity-style intelligent search application that enables users to query PDF document collections using natural language, with citation-backed answers and source references.

## Agent Configuration
- **Agent ID**: `695e19f252ab53b7bf377c7e`
- **Agent Name**: Knowledge Search Agent
- **Agent Type**: Single agent with integrated knowledge base
- **Knowledge Base ID**: `695e19ecbb92cd00acf848c2`
- **Knowledge Base Name**: `userpdfknowledgebasewetm`
- **Model**: gpt-4.1 (OpenAI)
- **Temperature**: 0.3 (low randomness for accuracy)
- **Top P**: 1.0 (all tokens considered)

## Architecture

### Backend
1. **API Routes**:
   - `/api/agent` - Main agent chat endpoint
   - `/api/upload` - PDF file upload to knowledge base

2. **Knowledge Base**:
   - Stores user-uploaded PDFs
   - Indexes documents with vector embeddings
   - Supports natural language queries
   - Returns citation-backed answers

### Frontend Components
1. **Main Page** (`app/page.tsx`):
   - Three-column layout (sidebar, main, source panel)
   - Document management
   - Chat interface
   - Message state management

2. **DocumentSidebar** - Left sidebar:
   - Upload button with drag-drop support
   - Document list with metadata
   - Delete functionality
   - Document statistics

3. **SearchInput** - Search interface:
   - Text input for natural language queries
   - Enter key submission
   - Loading state indicator
   - Disabled state when no documents

4. **ChatMessage** - Message display:
   - User and assistant message rendering
   - Inline citation links
   - Citation sources panel
   - Copy functionality
   - Timestamps

5. **SourcePanel** - Right sidebar:
   - Citation details (document name, page, excerpt)
   - Copy to clipboard
   - Excerpt viewing
   - Citation navigation

6. **EmptyState** - Initial interface:
   - Onboarding experience
   - Upload prompt
   - Feature explanation

7. **LoadingIndicator** - Search feedback:
   - Animated loading dots
   - Search status message

## Features

### Document Management
- Upload multiple PDFs simultaneously
- Drag-and-drop support
- Document list with file size and upload date
- Delete documents from knowledge base
- Document count and total size display

### Search & Retrieval
- Natural language queries
- Citation-backed answers with source references
- Document excerpt display
- Source verification
- Conversation context maintenance
- Follow-up questions support

### User Interface
- Dark theme with cyan/teal accents
- Chat-style conversation interface
- Responsive layout
- Inline citations with click-to-view
- Source panel slide-in animation
- Copy to clipboard functionality

## Data Flow

1. User uploads PDF documents
2. Files sent to `/api/upload` endpoint
3. Lyzr API indexes PDFs in knowledge base
4. User types natural language query
5. Query sent to Knowledge Search Agent via `/api/agent`
6. Agent searches knowledge base using RAG
7. Agent synthesizes answer with citations
8. Response displayed in chat with citation links
9. User can click citations to view source excerpts
10. Conversation context maintained for follow-ups

## Styling
- Dark theme (gray-900/950 backgrounds)
- Cyan/teal accent color (#06B6D4)
- React Icons (react-icons/all) for UI icons
- Tailwind CSS utilities
- No toast notifications (as per requirements)
- No sign-in/OAuth flows (pre-configured)

## File Structure
```
app/
├── page.tsx                          # Main application component
├── components/
│   ├── DocumentSidebar.tsx           # Document management sidebar
│   ├── ChatMessage.tsx               # Message display component
│   ├── SearchInput.tsx               # Search input with submission
│   ├── SourcePanel.tsx               # Citation details sidebar
│   ├── EmptyState.tsx                # Initial state UI
│   └── LoadingIndicator.tsx          # Loading animation
├── api/
│   ├── agent/route.ts                # Agent chat endpoint (pre-configured)
│   └── upload/route.ts               # File upload endpoint (pre-configured)
└── layout.tsx                         # Root layout (pre-configured)

src/
├── components/ui/
│   ├── button.tsx
│   ├── card.tsx
│   ├── input.tsx
│   └── scroll-area.tsx
└── lib/
    └── utils.ts
```

## Configuration Requirements

### Environment Variables (.env.local)
```
LYZR_API_KEY=your_lyzr_api_key_here
```

## Testing the Application

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Upload Documents**:
   - Click "Add Documents" button
   - Select or drag PDF files
   - Wait for processing

3. **Search**:
   - Type a question about your documents
   - Press Enter or click Search button
   - View agent response with citations

4. **Explore Sources**:
   - Click citation links [1], [2], etc.
   - View source excerpts in right panel
   - Copy excerpts to clipboard

## Key Implementation Details

### Agent Integration
- Agent configured with knowledge base for vector search
- Low temperature (0.3) ensures accurate responses
- Instructions emphasize citation format and accuracy
- RAG (Retrieval Augmented Generation) for source-backed answers

### State Management
- React hooks (useState, useRef, useEffect)
- Message history maintained in component state
- Document list tracks uploaded files
- Citation selection for source panel

### Error Handling
- API error states with user feedback
- Upload validation (PDF files only)
- Network error recovery
- Empty state for guidance

### UI/UX Patterns
- Perplexity-inspired design
- Clean dark theme
- Intuitive citation navigation
- Responsive three-column layout
- Smooth animations and transitions

## Security Notes
- API keys stored server-side only
- No client-side key exposure
- File uploads through secure Lyzr API
- Form data properly formatted for multipart upload
- CORS headers configured

## Performance
- Lazy loading of components
- Optimized re-renders with React hooks
- Efficient message scrolling with ScrollArea
- Image icons from react-icons (lightweight)
- CSS-in-JS with Tailwind for quick styling

## Responsive Behavior
- Flexible grid layout
- Scrollable areas for overflow content
- Mobile-friendly components
- Touch-friendly button sizes (48px minimum height)

---

**Deployment Ready**: The application is fully configured and ready to deploy. Ensure LYZR_API_KEY is set in production environment.
