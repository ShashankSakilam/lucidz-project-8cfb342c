import React, { useState } from 'react';
import { Menu, Plus, MessageSquare, Settings, HelpCircle, LogOut, Upload, Mic, Send, Copy, ThumbsUp, ThumbsDown, Share2, MoreVertical, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
}

interface ChatHistoryItem {
  id: string;
  title: string;
  timestamp: Date;
}

interface SuggestionCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function formatTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString();
}

function groupChatsByTimePeriod(chats: ChatHistoryItem[]): Record<string, ChatHistoryItem[]> {
  const now = new Date();
  const groups: Record<string, ChatHistoryItem[]> = {
    'Recent': [],
    '7 Days': [],
    '30 Days': [],
    'Older': []
  };

  chats.forEach(chat => {
    const diffDays = Math.floor((now.getTime() - chat.timestamp.getTime()) / 86400000);
    if (diffDays === 0) groups['Recent'].push(chat);
    else if (diffDays <= 7) groups['7 Days'].push(chat);
    else if (diffDays <= 30) groups['30 Days'].push(chat);
    else groups['Older'].push(chat);
  });

  return groups;
}

// ============================================================================
// SUB-COMPONENTS
// ============================================================================

function SuggestionCard({ icon, title, description }: SuggestionCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -4 }}
      className="bg-gradient-to-br from-[#1E1F20] to-[#282A2C] rounded-2xl p-6 cursor-pointer border border-[#3A3D40] hover:border-[#D3E3FD] transition-all duration-300 group"
    >
      <div className="flex items-start gap-4">
        <div className="text-[#D3E3FD] group-hover:scale-110 transition-transform duration-300">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-[#E3E3E3] font-semibold text-sm mb-1">{title}</h3>
          <p className="text-[#C4C7C5] text-xs leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function UserMessage({ content }: { content: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-end mb-6"
    >
      <div className="bg-[#282A2C] rounded-3xl px-6 py-3 max-w-xs lg:max-w-md text-[#E3E3E3] text-sm leading-relaxed border border-[#3A3D40]">
        {content}
      </div>
    </motion.div>
  );
}

function AIMessage({ content }: { content: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex justify-start mb-6"
    >
      <div className="max-w-2xl">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D3E3FD] to-[#A8C5FF] flex items-center justify-center flex-shrink-0 mt-1">
            <Sparkles size={16} className="text-[#131314]" />
          </div>
          <div className="flex-1">
            <p className="text-[#E3E3E3] text-sm leading-relaxed mb-3">{content}</p>
            <ActionBar />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ActionBar() {
  return (
    <div className="flex items-center gap-2 mt-3">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 hover:bg-[#282A2C] rounded-lg transition-colors duration-200 text-[#C4C7C5] hover:text-[#D3E3FD]"
      >
        <Copy size={16} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 hover:bg-[#282A2C] rounded-lg transition-colors duration-200 text-[#C4C7C5] hover:text-[#D3E3FD]"
      >
        <ThumbsUp size={16} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 hover:bg-[#282A2C] rounded-lg transition-colors duration-200 text-[#C4C7C5] hover:text-[#D3E3FD]"
      >
        <ThumbsDown size={16} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 hover:bg-[#282A2C] rounded-lg transition-colors duration-200 text-[#C4C7C5] hover:text-[#D3E3FD]"
      >
        <Share2 size={16} />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="p-2 hover:bg-[#282A2C] rounded-lg transition-colors duration-200 text-[#C4C7C5] hover:text-[#D3E3FD]"
      >
        <MoreVertical size={16} />
      </motion.button>
    </div>
  );
}

function NewChatButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#D3E3FD] to-[#A8C5FF] text-[#131314] font-semibold py-3 rounded-xl hover:shadow-lg hover:shadow-[#D3E3FD]/20 transition-all duration-300 mb-6"
    >
      <Plus size={20} />
      New Chat
    </motion.button>
  );
}

function HistorySection({ title, items, onSelect }: { title: string; items: ChatHistoryItem[]; onSelect: (id: string) => void }) {
  const [expanded, setExpanded] = useState(true);

  if (items.length === 0) return null;

  return (
    <div className="mb-6">
      <motion.button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-[#C4C7C5] text-xs font-semibold uppercase tracking-wider mb-3 hover:text-[#E3E3E3] transition-colors"
      >
        <motion.div
          animate={{ rotate: expanded ? 0 : -90 }}
          transition={{ duration: 0.2 }}
        >
          <MessageSquare size={14} />
        </motion.div>
        {title}
      </motion.button>
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="space-y-2"
          >
            {items.map(item => (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                onClick={() => onSelect(item.id)}
                className="w-full text-left px-3 py-2 rounded-lg text-[#C4C7C5] text-sm hover:bg-[#282A2C] hover:text-[#E3E3E3] transition-all duration-200 truncate"
              >
                {item.title}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function BottomActions() {
  return (
    <div className="space-y-2 border-t border-[#3A3D40] pt-4">
      <motion.button
        whileHover={{ x: 4 }}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#C4C7C5] hover:bg-[#282A2C] hover:text-[#E3E3E3] transition-all duration-200"
      >
        <Settings size={18} />
        <span className="text-sm">Settings</span>
      </motion.button>
      <motion.button
        whileHover={{ x: 4 }}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#C4C7C5] hover:bg-[#282A2C] hover:text-[#E3E3E3] transition-all duration-200"
      >
        <HelpCircle size={18} />
        <span className="text-sm">Help</span>
      </motion.button>
      <motion.button
        whileHover={{ x: 4 }}
        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#C4C7C5] hover:bg-[#282A2C] hover:text-[#E3E3E3] transition-all duration-200"
      >
        <LogOut size={18} />
        <span className="text-sm">Sign Out</span>
      </motion.button>
    </div>
  );
}

function Sidebar({ isOpen, onClose, onNewChat }: { isOpen: boolean; onClose: () => void; onNewChat: () => void }) {
  const [chatHistory] = useState<ChatHistoryItem[]>([
    { id: '1', title: 'Understanding React Hooks', timestamp: new Date(Date.now() - 3600000) },
    { id: '2', title: 'Best practices for TypeScript', timestamp: new Date(Date.now() - 86400000) },
    { id: '3', title: 'Tailwind CSS optimization', timestamp: new Date(Date.now() - 172800000) },
    { id: '4', title: 'Web performance tips', timestamp: new Date(Date.now() - 604800000) },
    { id: '5', title: 'API design patterns', timestamp: new Date(Date.now() - 1209600000) },
  ]);

  const groupedChats = groupChatsByTimePeriod(chatHistory);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      <motion.div
        initial={{ x: -320 }}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="fixed lg:static lg:translate-x-0 left-0 top-0 h-screen w-64 bg-[#1E1F20] border-r border-[#3A3D40] p-4 flex flex-col z-50 overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#D3E3FD] to-[#A8C5FF] bg-clip-text text-transparent">Nebula</h1>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClose}
            className="lg:hidden p-2 hover:bg-[#282A2C] rounded-lg transition-colors"
          >
            <X size={20} className="text-[#C4C7C5]" />
          </motion.button>
        </div>

        <NewChatButton onClick={onNewChat} />

        <div className="flex-1 overflow-y-auto mb-6">
          {Object.entries(groupedChats).map(([period, items]) => (
            <HistorySection
              key={period}
              title={period}
              items={items}
              onSelect={(id) => {
                console.log('Selected chat:', id);
                onClose();
              }}
            />
          ))}
        </div>

        <BottomActions />
      </motion.div>
    </>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center min-h-screen px-4"
    >
      <div className="text-center max-w-2xl">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#D3E3FD] to-[#A8C5FF] flex items-center justify-center">
            <Sparkles size={40} className="text-[#131314]" />
          </div>
        </motion.div>

        <h1 className="text-5xl font-bold mb-4">
          <span className="bg-gradient-to-r from-[#D3E3FD] via-[#A8C5FF] to-[#D3E3FD] bg-clip-text text-transparent">Hello, I'm Nebula</span>
        </h1>
        <p className="text-[#C4C7C5] text-lg mb-12 leading-relaxed">
          Your AI assistant powered by advanced language models. Ask me anything, and I'll help you explore ideas, solve problems, and create amazing things.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          <SuggestionCard
            icon={<MessageSquare size={24} />}
            title="Brainstorm ideas"
            description="Get creative suggestions for your projects and initiatives"
          />
          <SuggestionCard
            icon={<Sparkles size={24} />}
            title="Explain concepts"
            description="Understand complex topics with clear, detailed explanations"
          />
          <SuggestionCard
            icon={<Settings size={24} />}
            title="Code assistance"
            description="Get help with programming, debugging, and optimization"
          />
          <SuggestionCard
            icon={<Share2 size={24} />}
            title="Creative writing"
            description="Collaborate on stories, articles, and creative content"
          />
        </div>
      </div>
    </motion.div>
  );
}

function MainChatArea({ messages }: { messages: Message[] }) {
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        {messages.map(message => (
          <div key={message.id}>
            {message.type === 'user' ? (
              <UserMessage content={message.content} />
            ) : (
              <AIMessage content={message.content} />
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}

function InputArea({ onSendMessage }: { onSendMessage: (message: string) => void }) {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSend = () => {
    if (input.trim()) {
      onSendMessage(input);
      setInput('');
    }
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="border-t border-[#3A3D40] bg-[#131314] p-4 lg:p-8"
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          animate={{
            boxShadow: isFocused
              ? '0 0 30px rgba(211, 227, 253, 0.2)'
              : '0 0 0px rgba(211, 227, 253, 0)'
          }}
          transition={{ duration: 0.3 }}
          className="bg-[#282A2C] rounded-2xl border border-[#3A3D40] p-4 flex items-end gap-3"
        >
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-[#1E1F20] rounded-lg transition-colors text-[#C4C7C5] hover:text-[#D3E3FD]"
          >
            <Upload size={20} />
          </motion.button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask me anything..."
            className="flex-1 bg-transparent text-[#E3E3E3] placeholder-[#C4C7C5] outline-none text-sm"
          />

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-[#1E1F20] rounded-lg transition-colors text-[#C4C7C5] hover:text-[#D3E3FD]"
          >
            <Mic size={20} />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSend}
            disabled={!input.trim()}
            className="p-2 bg-gradient-to-r from-[#D3E3FD] to-[#A8C5FF] rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#D3E3FD]/20"
          >
            <Send size={20} className="text-[#131314]" />
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'ai',
        content: `That's a great question! I appreciate your curiosity. Based on what you've asked, here are some key insights:\n\n1. **Understanding the fundamentals** - It's important to grasp the core concepts before diving into advanced topics.\n\n2. **Practical application** - Theory becomes much clearer when you apply it to real-world scenarios.\n\n3. **Continuous learning** - The field is always evolving, so staying updated is crucial.\n\nWould you like me to dive deeper into any of these points or explore related topics?`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  const handleNewChat = () => {
    setMessages([]);
    setSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-[#131314] text-[#E3E3E3] overflow-hidden">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
      />

      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-[#3A3D40] px-4 lg:px-8 py-4 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-[#282A2C] rounded-lg transition-colors"
          >
            <Menu size={24} className="text-[#C4C7C5]" />
          </motion.button>
          <h1 className="text-xl font-bold bg-gradient-to-r from-[#D3E3FD] to-[#A8C5FF] bg-clip-text text-transparent">Nebula</h1>
          <div className="w-10" />
        </div>

        {/* Main Chat Area */}
        <MainChatArea messages={messages} />

        {/* Input Area */}
        <InputArea onSendMessage={handleSendMessage} />
      </div>
    </div>
  );
}