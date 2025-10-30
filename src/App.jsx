import { useEffect, useState } from "react";
import data from "./chat_response.json";
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap-icons/font/bootstrap-icons.css';
import ChatList from "./components/ChatList";
import ChatArea from "./components/ChatArea";
import ChatDetails from "./components/ChatDetails";

function App() {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showChatList, setShowChatList] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    setChats([data.results[0]]);
    setSelectedChat(data.results[0]);

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="container-fluid min-vh-100 bg-body p-0">
      <div className="row min-vh-100 g-0">
        {(!isMobile || showChatList) && (
          <ChatList 
            chats={chats}
            selectedChat={selectedChat}
            onSelectChat={(chat) => {
              setSelectedChat(chat);
              if (isMobile) setShowChatList(false);
            }}
            onClose={() => setShowChatList(false)}
            isMobile={isMobile}
          />
        )}
        
        <ChatArea 
          chat={selectedChat}
          onShowDetails={() => setShowDetails(true)}
          onToggleChatList={() => setShowChatList(!showChatList)}
          isMobile={isMobile}
        />
      </div>
      
      {showDetails && selectedChat && (
        <ChatDetails 
          chat={selectedChat}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
}

export default App;