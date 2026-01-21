import type { ChatRoom } from "../types/chat";

interface ChatListProps {
    rooms: ChatRoom[];
    selectedRoom: string | null;
    onSelectRoom: (roomId: string) => void;
}

export const ChatList = ({ rooms, selectedRoom, onSelectRoom }: ChatListProps) => {
    return (
        <div className="w-80 bg-white border-r flex flex-col">
            {/* 헤더 */}
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold">채팅방</h2>
            </div>

            {/* 채팅방 목록 */}
            <div className="flex-1 overflow-y-auto">
                {rooms.map((room) => (
                    <div
                        key={room.id}
                        onClick={() => onSelectRoom(room.id)}
                        className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                            selectedRoom === room.id ? 'bg-blue-50' : ''
                            }`}
                    >
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-semibold text-gray-800">{room.name}</h3>
                            {room.unreadCount > 0 && (
                                <span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                                    {room.unreadCount}
                                </span>
                            )}
                        </div>
                        <p className="text-sm text-gray-600 truncate">{room.lastMessage}</p>
                        <p className="text-xs text-gray-400 mt-1">
                            {room.participants.length}명 참여중
                        </p>
                    </div>
                ))}
            </div>

            <div className="p-4 border-t">
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                    + 새 채팅방
                </button>
            </div>
        </div>
    )
}