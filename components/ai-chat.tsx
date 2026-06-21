"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { MessageSquare, X, Send } from "lucide-react";

export function AIChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ text: string; isBot: boolean }[]>([
    {
      text: "Hi! I'm Diwakar's AI assistant. Ask me anything about his skills, projects, or experience!",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getAIResponse = (message: string): string => {
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("skill") || lowerMessage.includes("technology")) {
      return "Diwakar specializes in Python, JavaScript, ML/DL, NLP, LLMs, RAG, React, Flask, and many more technologies. Check out the Skills section for detailed information!";
    }
    if (lowerMessage.includes("project")) {
      return "Diwakar has built 5+ major projects including VoteBot (AI Election Assistant), CarbonTrack (Sustainability Platform), RAG Document Assistant, AI Scheme Finder, and FireGuard (IoT System).";
    }
    if (lowerMessage.includes("experience")) {
      return "Diwakar is a GirlScript Summer of Code 2026 contributor, selected from 35,000+ applicants. He's also an independent AI researcher focusing on LLMs and RAG systems.";
    }
    if (lowerMessage.includes("contact") || lowerMessage.includes("email")) {
      return "You can reach Diwakar at diwakar142008@gmail.com or through LinkedIn at linkedin.com/in/diwakar";
    }
    if (
      lowerMessage.includes("education") ||
      lowerMessage.includes("college")
    ) {
      return "Diwakar is pursuing B.Tech in AI & Data Science at Panimalar Engineering College (2025-2029) with a CGPA of 9.4/10, ranking in the top 5% of his cohort.";
    }
    if (
      lowerMessage.includes("achievement") ||
      lowerMessage.includes("award")
    ) {
      return "Diwakar's achievements include: GSSoC 2026 Contributor, PromptWars Runner-Up, EDGEX Hackathon Runner-Up, Conference Paper Presenter at PECTEAM 2K26, and AWS Certified.";
    }

    return "That's a great question! Diwakar is passionate about AI, ML, and building innovative solutions. Feel free to explore the portfolio or reach out through the contact form!";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, isBot: false };
    setMessages([...messages, userMessage]);
    setInput("");

    setTimeout(() => {
      const botMessage = { text: getAIResponse(input), isBot: true };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/60 z-50"
          size="icon"
        >
          <MessageSquare className="w-6 h-6" />
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[350px] h-[500px] glass-card flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h3 className="font-bold gradient-text">AI Assistant</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="h-8 w-8"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${message.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? "bg-primary/10 border border-primary/30"
                      : "bg-secondary/20 border border-secondary/30"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-2 bg-card border border-border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button
                onClick={handleSend}
                size="icon"
                className="rounded-full bg-gradient-to-r from-primary to-secondary"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
