import { Send } from "lucide-react";
import { useState } from "react";

interface MessageInputProps {
    onSendMessage: (text: string) => void;
}

export const MessageInput = ({onSendMessage}: MessageInputProps) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (message.trim()) {
            onSendMessage(message);
            setMessage('');
        }
    };
    
    return (
        <form onSubmit={handleSubmit} className="p-4 bg-white border-t">
            <div className="flex gap-2">
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="메시지를 입력하세요..."
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
                >
                    <Send size={18} />
                    전송
                </button>
            </div>
        </form>
    )
}
