import { useState } from 'react'
import { LoginForm } from './components/LoginForm';
import type {ChatRoom as ChatRoomType, Message} from './types/chat';
import { ChatList } from './components/ChatList';
import { ChatRoom } from './components/ChatRoom';

function App() {
  const [username, setUsername] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([]);

  // 채팅방 더미 데이터
  const [chatRooms] = useState<ChatRoomType[]>([
    {
      id: '1',
      name: '프론트엔드 스터디',
      lastMessage: '오늘 회의 있어요!',
      unreadCount: 2,
      participants: ['김민수', '이지은', '박철수'],
    },
    {
      id: '2',
      name: 'React 개발자 모임',
      lastMessage: 'TypeScript 최고!',
      unreadCount: 0,
      participants: ['최수진', '정다은'],
    },
    {
      id: '3',
      name: '점심 메뉴 고민',
      lastMessage: '오늘 뭐 먹지?',
      unreadCount: 5,
      participants: ['강민호', '윤서연', '김태희', '이준혁'],
    },
  ]);

  const handleLogin = (name:string) => {
    setUsername(name);
  }

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setMessages([]);
  }

  const handleSendMessage = (text: string) => {
    if(!username || !selectedRoomId) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      user: username,
      text,
      timestamp: new Date().toISOString(),
      isMe: true,
    };
    setMessages((prev) => [...prev, newMessage]);

    setTimeout(() => {
      const replyMessage: Message = {
        id: (Date.now() +1).toString(),
        user: '친구',
        text: '메시지를 받았어요.',
        timestamp: new Date().toISOString(),
        isMe: false,
      };
      setMessages((prev) => [...prev, replyMessage]);
    }, 1000)
  }

  if(!username) {
    return <LoginForm onLogin={handleLogin} />;
  }

  const selectedRoom = chatRooms.find((room) => room.id === selectedRoomId);

  return (
    <div className='h-screen flex'>
      <ChatList
        rooms={chatRooms}
        selectedRoom={selectedRoomId}
        onSelectRoom={handleSelectRoom}
      />

      {selectedRoom ? (
        <ChatRoom
          roomName={selectedRoom.name}
          messages={messages}
          currentUser={username}
          onSendMessage={handleSendMessage}
        />

      ) : (
        <div className='flex-1 flex items-center justify-center bg-gray-50'>
          <div className='text-center'>
            <h2 className='text-center'>
              환영합니다. {username}님!!
            </h2>
            <p className='text-gray-500'>왼쪽에서 채팅방을 선택해주세요!</p>
          </div>
          </div>
      )}
    </div>
  )
}

export default App
