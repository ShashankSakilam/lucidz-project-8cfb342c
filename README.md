# Nebula - Google Gemini UI Clone

A pixel-perfect, high-fidelity frontend replica of the Google Gemini web interface with clean futurism design and Material Design 3 principles.

## 🎨 Features

- **Collapsible Sidebar** - Chat history organized by time periods (Recent, 7 Days, 30 Days, Older)
- **Centered Main Chat Area** - Empty state hero section with gradient headline and suggestion cards
- **Floating Bottom Input** - Upload, voice, and send capabilities with focus animations
- **Chat Message Display** - User messages and AI responses with action buttons (copy, like, dislike, share)
- **Smooth Animations** - Sidebar toggling, sparkle loading states, and input focus transitions using Framer Motion
- **Dark Mode UI** - Gemini gradient accents with Material Design 3 principles
- **Responsive Design** - Fully responsive on mobile, tablet, and desktop

## 🛠️ Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **Framer Motion** - Animation library
- **Vite** - Build tool

## 🎨 Color Palette

```
Main Background:     #131314
Sidebar/Card BG:     #1E1F20
Input Background:    #282A2C
Border Color:        #3A3D40
Primary Text:        #E3E3E3
Secondary Text:      #C4C7C5
Accent Color:        #D3E3FD
Accent Light:        #A8C5FF
```

## 📁 Project Structure

All components are defined within a single `/App.tsx` file following a clean architecture:

```
App.tsx
├── Types & Interfaces
│   ├── Message
│   ├── ChatHistoryItem
│   └── SuggestionCardProps
├── Utility Functions
│   ├── formatTime()
│   └── groupChatsByTimePeriod()
├── Sub-Components
│   ├── SuggestionCard
│   ├── UserMessage
│   ├── AIMessage
│   ├── ActionBar
│   ├── NewChatButton
│   ├── HistorySection
│   ├── BottomActions
│   ├── Sidebar
│   ├── EmptyState
│   ├── MainChatArea
│   └── InputArea
└── Main App Component
    └── State Management & Layout
```

## 🚀 Setup Instructions

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The application will be available at `http://localhost:5173`

## 🎯 Design Principles

### Material Design 3
- Clean, minimal aesthetic with generous whitespace
- Smooth transitions and micro-interactions
- Consistent typography and spacing
- Accessible color contrasts

### Clean Futurism
- Dark mode with gradient accents
- Glowing effects on interactive elements
- Modern, sleek UI components
- Smooth animations and transitions

### User Experience
- Intuitive navigation with collapsible sidebar
- Clear visual hierarchy
- Responsive feedback on interactions
- Smooth scrolling and animations

## 🎮 Usage

1. **Start a New Chat** - Click the "New Chat" button in the sidebar
2. **View Chat History** - Expand time period sections to see previous conversations
3. **Send Messages** - Type in the input area and press Enter or click the send button
4. **Upload Files** - Click the upload icon to attach files
5. **Voice Input** - Click the microphone icon for voice commands
6. **Interact with Responses** - Use action buttons to copy, like, dislike, or share AI responses

## 📱 Responsive Breakpoints

- **Mobile** - Full-width layout with collapsible sidebar
- **Tablet** - Sidebar visible with adjusted spacing
- **Desktop** - Full sidebar with optimized chat area

## 🔮 Future Enhancements

- Real API integration with Gemini API
- User authentication
- Chat persistence with local storage
- Dark/Light theme toggle
- Custom model selection
- Advanced search in chat history
- Export conversations
- Collaborative chat sharing

## 📄 License

MIT License - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**