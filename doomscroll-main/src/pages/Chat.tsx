import { useState, useEffect, useRef } from "react";
import { TabNavigation } from "@/components/TabNavigation";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { mockChatMessages, type ChatMessage } from "@/lib/mockData";

const Chat = () => {
  // Sort initial messages by timestamp (oldest first)
  const [messages, setMessages] = useState<ChatMessage[]>(
    [...mockChatMessages].sort(
      (a, b) => a.timestamp.getTime() - b.timestamp.getTime(),
    ),
  );
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      avatar: "🌟",
      message: newMessage,
      timestamp: new Date(),
    };

    // Add new message to the END of the array (bottom of chat)
    setMessages((prev) => [...prev, message]);
    setNewMessage("");
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 flex flex-col">
      {/* iOS-style header */}
      <div className="bg-white border-b border-gray-200 px-4 pt-12 pb-4 shrink-0">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900">Community</h1>
          <p className="text-sm text-gray-500 mt-1">
            Be kind. We're all in this together.
          </p>
        </div>
      </div>

      {/* Welcome banner */}
      <div className="px-4 py-3 shrink-0">
        <Card className="bg-blue-50 border-blue-200 shadow-sm rounded-xl">
          <div className="p-3 text-center">
            <p className="text-blue-800 text-sm font-medium">
              💙 Safe space for encouragement and support
            </p>
          </div>
        </Card>
      </div>

      {/* Messages area - takes available space */}
      <div className="flex-1 px-4 overflow-hidden">
        <div className="h-full flex flex-col">
          {/* Messages list */}
          <div className="flex-1 overflow-y-auto space-y-3 pb-4">
            {messages.map((message) => (
              <div key={message.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                  <span className="text-lg">{message.avatar}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="bg-white rounded-2xl rounded-tl-md p-3 shadow-sm border border-gray-200">
                    <p className="text-gray-800 text-sm leading-relaxed">
                      {message.message}
                    </p>
                  </div>
                  <p className="text-gray-500 text-xs mt-1 ml-2">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}
            {/* Invisible element to scroll to */}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input area - fixed at bottom */}
      <div className="px-4 py-3 bg-white border-t border-gray-200 shrink-0">
        <form onSubmit={handleSendMessage} className="flex gap-2 items-end">
          <div className="flex-1">
            <Input
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Share your thoughts..."
              className="border-gray-300 rounded-2xl bg-gray-50 resize-none min-h-[40px] max-h-[100px]"
              style={{ paddingTop: "10px", paddingBottom: "10px" }}
            />
          </div>
          <Button
            type="submit"
            size="icon"
            className="bg-blue-500 hover:bg-blue-600 text-white rounded-full w-10 h-10 shrink-0"
          >
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>

      <TabNavigation />
    </div>
  );
};

export default Chat;
