import { apiRequest } from "./queryClient";
import { useState } from "react";
import { ChatMessage } from "@/types";
import { useToast } from "@/hooks/use-toast";

export const useAIChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 0,
      content: "Hi there! I'm your AI assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date().toISOString()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;
    
    try {
      // Add user message to state
      const userMessage: ChatMessage = {
        content,
        isUser: true,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, userMessage]);
      setIsLoading(true);
      
      // Send to API
      const response = await apiRequest("POST", "/api/chat", { message: content });
      const data = await response.json();
      
      // Add AI response to state
      const aiMessage: ChatMessage = {
        id: data.id,
        content: data.message,
        isUser: false,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error sending message:", error);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setMessages([
      {
        id: 0,
        content: "Hi there! I'm your AI assistant. How can I help you today?",
        isUser: false,
        timestamp: new Date().toISOString()
      }
    ]);
  };

  return {
    messages,
    sendMessage,
    clearMessages,
    isLoading
  };
};
