import type { Message } from "../types/chat";
import { MessageInput } from "./MessageInput";

interface ChatRoomProps {
    roomName: string;
    messages: Message[];
    currentUser: string;
    onSendMessage: (text: string) => void;
}

export const ChatRoom = ({roomName, messages,currentUser, onSendMessage}: ChatRoomProps) => {
    return (
        <div className="flex-1 flex flex-col">
            {/* 헤더 */}
            <div className="bg-white border-b px-6 py-4">
                <h2 className="text-xl font-semibold">{roomName}</h2>
                <p className="text-sm text-gray-500">온라인 사용자 3명</p>
            </div>

            {/* 메시지 부분 */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50 space-y-4">
                {messages.length === 0 ? (
                    <div className="text-center text-gray-500 mt-10">
                <p>아직 메시지가 없습니다.</p>
                <p className="text-sm">첫 메시지를 보내보세요!  </p>
            </div>
        ) : (
            messages.map((msg) => (
                <div
                    key={msg.id}
                    className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                >
                    <div className={`max-w-md ${msg.isMe ? 'order-2' : 'order-1'}`}>
                        {!msg.isMe && (
                            <p className="text-xs text-gray-600 mb-1 ml-1">{msg.user}</p>
                        )}
                        <div
                            className={`px-4 py-2 rounded-lg ${
                                msg.isMe
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-white text-gray-800 border'
                            }`}
                        >
                            <p>{msg.text}</p>
                        </div>
                        <p className="text-xs text-gray-500 mt-1 ml-1">
                            {new Date(msg.timestamp).toLocaleTimeString('ko-KR', {
                                hour: '2-digit',
                                minute: '2-digit',
                            })}
                        </p>
                </div>
                </div>
            ))
        )}
        </div>
        {/* 메시지 입력 */}
        <MessageInput onSendMessage={onSendMessage} />
        </div>
    )
}