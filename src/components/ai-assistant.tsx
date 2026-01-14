import { useAIChat } from "@/lib/ai";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AIAssistant: React.FC = () => {
  const { messages, sendMessage, isLoading } = useAIChat();
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input);
      setInput("");
    }
  };
  
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h4 className="text-xl font-bold">AI Assistant</h4>
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-sm text-gray-300">Online</span>
        </div>
      </div>
      
      <div className="h-48 overflow-y-auto mb-4 bg-background p-4 rounded-lg border border-gray-800" id="chat-messages">
        <AnimatePresence>
          {messages.map((msg, index) => (
            <motion.div 
              key={index}
              className={`flex items-start mb-4 ${msg.isUser ? 'justify-end' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {!msg.isUser && (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-robot text-sm text-primary"></i>
                </div>
              )}
              <div className={`${msg.isUser ? 'bg-primary/20 mr-3' : 'bg-gray-800 ml-3'} rounded-lg p-3 max-w-[80%]`}>
                <p className="text-sm">{msg.content}</p>
              </div>
              {msg.isUser && (
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-user text-sm text-gray-300"></i>
                </div>
              )}
            </motion.div>
          ))}
          <div ref={messagesEndRef} />
        </AnimatePresence>
        
        {isLoading && (
          <div className="flex items-start mb-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
              <i className="fas fa-robot text-sm text-primary"></i>
            </div>
            <div className="bg-gray-800 ml-3 rounded-lg p-3">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      <form className="flex space-x-2" onSubmit={handleSubmit}>
        <input 
          type="text" 
          className="flex-grow p-3 bg-background border border-gray-700 rounded-lg focus:outline-none focus:border-primary" 
          placeholder="Ask me anything..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isLoading}
        />
        <motion.button 
          className="px-4 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:bg-gray-700 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={isLoading || !input.trim()}
          type="submit"
        >
          <i className="fas fa-paper-plane"></i>
        </motion.button>
      </form>
    </>
  );
};

export default AIAssistant;
