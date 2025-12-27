"use client";

import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { HOSTS, CONVERSATIONS, type Message, type Conversation } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; 
import { Card } from "@/components/ui/card";
import { Send, User } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const initialHostId = searchParams.get("with");

  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize active conversation based on URL param
  useEffect(() => {
    if (initialHostId) {
      const existingConv = conversations.find(c => c.hostId === initialHostId);
      if (existingConv) {
        setActiveConvId(existingConv.id);
      } else {
        // Create new temporary mock conversation if it doesn't exist
        const host = HOSTS.find(h => h.id === initialHostId);
        if (host) {
            const newConv: Conversation = {
                id: `new_${Date.now()}`,
                hostId: host.id,
                userId: "user_1", // Current user
                messages: [],
                lastMessage: { id: "init", senderId: host.id, receiverId: "user_1", text: "Start a conversation...", timestamp: new Date().toISOString(), isRead: true }
            };
            setConversations(prev => [...prev, newConv]);
            setActiveConvId(newConv.id);
        }
      }
    } else if (conversations.length > 0 && !activeConvId) {
        setActiveConvId(conversations[0].id);
    }
  }, [initialHostId, conversations, activeConvId]);

  const activeConv = conversations.find(c => c.id === activeConvId);
  const activeHost = activeConv ? HOSTS.find(h => h.id === activeConv.hostId) : null;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConv?.messages]);

  const handleSendMessage = () => {
    if (!inputText.trim() || !activeConvId) return;

    const newMessage: Message = {
      id: `msg_${Date.now()}`,
      senderId: "user_1",
      receiverId: activeConv?.hostId || "",
      text: inputText,
      timestamp: new Date().toISOString(),
      isRead: false
    };

    // Optimistic update
    setConversations(prev => prev.map(c => {
      if (c.id === activeConvId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMessage: newMessage
        };
      }
      return c;
    }));

    setInputText("");

    // Simulate auto-reply
    setTimeout(() => {
        const reply: Message = {
            id: `reply_${Date.now()}`,
            senderId: activeConv?.hostId || "",
            receiverId: "user_1",
            text: "That sounds wonderful! Tell me more.",
            timestamp: new Date().toISOString(),
            isRead: false
        };
        setConversations(prev => prev.map(c => {
            if (c.id === activeConvId) {
              return { ...c, messages: [...c.messages, reply], lastMessage: reply };
            }
            return c;
        }));
    }, 2000);
  };

  return (
    <div className="flex h-[calc(100vh-theme(spacing.16))] overflow-hidden bg-zinc-950 text-foreground">
       {/* Sidebar List */}
       <div className="w-80 border-r border-zinc-800 flex flex-col bg-black/20">
         <div className="p-4 border-b border-zinc-800">
            <h2 className="font-serif text-xl text-gold-400">Messages</h2>
         </div>
         <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="flex flex-col gap-1 p-2">
                {conversations.map(conv => {
                    const host = HOSTS.find(h => h.id === conv.hostId);
                    if (!host) return null;
                    return (
                        <button
                            key={conv.id}
                            onClick={() => setActiveConvId(conv.id)}
                            className={cn(
                                "flex items-center gap-3 p-3 text-left rounded-lg transition-colors",
                                activeConvId === conv.id ? "bg-gold-400/10 border border-gold-400/20" : "hover:bg-zinc-900"
                            )}
                        >
                            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-zinc-700">
                                <Image src={host.mainImage} alt={host.name} fill className="object-cover" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <h4 className={cn("font-medium text-sm truncate", activeConvId === conv.id ? "text-gold-400" : "text-zinc-200")}>{host.name}</h4>
                                <p className="text-xs text-zinc-500 truncate">{conv.lastMessage?.text}</p>
                            </div>
                        </button>
                    )
                })}
            </div>
         </div>
       </div>

       {/* Chat Window */}
       <div className="flex-1 flex flex-col bg-zinc-900/10">
          {activeConv && activeHost ? (
            <>
                <div className="p-4 border-b border-zinc-800 flex items-center gap-3 bg-zinc-950/50 backdrop-blur-md">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden border border-gold-400">
                        <Image src={activeHost.mainImage} alt={activeHost.name} fill className="object-cover" />
                    </div>
                    <div>
                        <h3 className="font-serif font-bold text-white">{activeHost.name}</h3>
                        <p className="text-xs text-green-400 flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-400 block"></span> Online</p>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                    <div className="space-y-4 max-w-3xl mx-auto">
                        {activeConv.messages.map(msg => {
                            const isMe = msg.senderId === "user_1";
                            return (
                                <div key={msg.id} className={cn("flex", isMe ? "justify-end" : "justify-start")}>
                                    <div className={cn(
                                        "max-w-[70%] rounded-2xl px-4 py-2 text-sm",
                                        isMe ? "bg-gold-400 text-black rounded-tr-sm" : "bg-zinc-800 text-zinc-200 rounded-tl-sm"
                                    )}>
                                        {msg.text}
                                    </div>
                                </div>
                            )
                        })}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                <div className="p-4 border-t border-zinc-800 bg-zinc-950">
                    <div className="max-w-3xl mx-auto flex gap-2">
                        <Input 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                            placeholder="Type a message..."
                            className="bg-black/50 border-zinc-800 focus:border-gold-400"
                        />
                        <Button onClick={handleSendMessage} variant="gold" size="icon">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </>
          ) : (
             <div className="flex-1 flex items-center justify-center text-zinc-500">
                <p>Select a conversation to start chatting</p>
             </div>
          )}
       </div>
    </div>
  );
}
