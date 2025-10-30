import { useEffect, useState } from "react";
import data from "./chat_response.json";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const chat = data.results[0];
    setMessages(chat.comments);
  }, []);

  const Message = ({ msg }) => {
    const isCustomer = msg.sender === "customer@mail.com";
    
    return (
      <div
        className={`d-flex mb-2 ${isCustomer ? "justify-content-start" : "justify-content-end"}`}
      >
        <div
          className={`p-2 rounded-3 ${isCustomer ? "bg-light text-dark border" : "bg-primary text-white"}`}
          style={{ maxWidth: "50%" }}
        >
          {msg.message}
        </div>
      </div>
    );
  };

  return (
    <div className="min-vh-100 bg-body d-flex align-items-center justify-content-center p-3">
      <div className="card shadow border-0" style={{ width: "100%", maxWidth: "75%" }}>
        
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Chat</h5>
        </div>
        
        <div className="card-body overflow-auto" style={{ maxHeight: "70vh" }}>
          {messages.map((msg) => (
            <Message key={msg.id} msg={msg} />
          ))}
        </div>
        
        <div className="card-footer">
          <div className="input-group">
            <input
              type="text"
              className="form-control"
              placeholder="Type a message..."
              disabled
            />
            <button className="btn btn-primary" disabled>
              Send
            </button>
          </div>
        </div>
        
      </div>
    </div>
  );
}

export default App;