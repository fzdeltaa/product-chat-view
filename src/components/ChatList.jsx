function ChatList({ chats, selectedChat, onSelectChat, onClose, isMobile }) {
  return (
    <>
      {isMobile && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
          style={{ zIndex: 1040 }}
          onClick={onClose}
        />
      )}

      <div className={`${isMobile ? 'position-fixed start-0 top-0 h-100' : 'col-md-4 border-end'} bg-white`}
        style={{
          zIndex: 1050,
          width: isMobile ? '280px' : undefined,
        }}>

        <div className={`p-3 border-bottom d-flex justify-content-between align-items-center`}>
          <h5 className="mb-0">Chats</h5>
          {isMobile && (
            <button className="btn btn-sm btn-outline-secondary" onClick={onClose}>
              <i className="bi bi-x-lg"></i>
            </button>

          )}
        </div>

        <div style={{ maxHeight: "80vh", overflowY: "auto" }}>
          {chats.map(chat => (
            <div
              key={chat.room.id}
              className={`p-3 border-bottom ${selectedChat?.room.id === chat.room.id ? "bg-light" : ""}`}
              onClick={() => onSelectChat(chat)}
              style={{ cursor: "pointer" }}
            >
              <div className="d-flex align-items-center">
                <img
                  src={chat.room.image_url}
                  alt={chat.room.name}
                  className="rounded-circle me-3"
                  style={{
                    width: "2.5rem",
                    height: "2.5rem",
                    objectFit: "cover",
                  }}
                />
                <div className="flex-grow-1">
                  <h6 className="mb-1">{chat.room.name}</h6>
                  <small className="text-muted text-break">
                    {chat.comments[chat.comments.length - 1]?.message}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}


export default ChatList;