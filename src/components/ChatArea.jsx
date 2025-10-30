function ChatArea({ chat, onShowDetails, onToggleChatList, isMobile }) {
  if (!chat) {
    return (
      <div className="col-12 d-flex align-items-center justify-content-center vh-100">
        <div className="text-muted">Select a chat to start messaging</div>
      </div>
    );
  }

  return (
    <div className={`d-flex flex-column vh-100 ${isMobile ? 'col-12' : 'col-md-8'}`}>
      <div
        className="d-flex align-items-center justify-content-between p-2 bg-primary text-white"
        onClick={onShowDetails}
        style={{ cursor: "pointer" }}
      >
        <div className="d-flex align-items-center">
          {isMobile && (
            <button
              className="btn btn-outline-light btn-sm me-3"
              onClick={(e) => {
                e.stopPropagation();
                onToggleChatList();
              }}
            >
              <i className="bi bi-list"></i>
            </button>

          )}

          <img
            src={chat.room.image_url}
            alt={chat.room.name}
            className="rounded-circle me-3"
            width="40"
            height="40"
          />
          <h5 className="mb-0">{chat.room.name}</h5>
        </div>
      </div>


      <div className="flex-grow-1 overflow-auto p-3 bg-light">
        {chat.comments.map((msg) => {
          const isCustomer = msg.sender === "customer@mail.com";

          return (
            <div
              key={msg.id}
              className={`d-flex mb-3 ${isCustomer ? "justify-content-start" : "justify-content-end"
                }`}
            >
              <div
                className={`p-3 rounded-3 text-break ${isCustomer ? "bg-white text-dark border" : "bg-info text-dark"
                  }`}
                style={{ maxWidth: "60%" }}
              >
                {msg.message && <div className="mb-2">{msg.message}</div>}

                {msg.type === "text" && !msg.attachments && null}

                {msg.type === "image" && msg.attachments && (
                  <div className="d-flex flex-column gap-2">
                    {msg.attachments.map((att, idx) => (
                      <img
                        key={idx}
                        src={att.url}
                        alt={`attachment-${idx}`}
                        className="img-fluid rounded"
                        onClick={() => window.open(att.url, "_blank")}
                      />
                    ))}
                  </div>
                )}

                {msg.type === "file" && msg.attachments && (
                  <div>
                    <div className="fw-semibold mb-1">
                      {msg.attachments.length} attachment
                      {msg.attachments.length > 1 ? "s" : ""}
                    </div>
                    <ul className="list-unstyled mb-0">
                      {msg.attachments.map((file, i) => (
                        <li key={i}>
                          <a
                            href={file.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-decoration-underline text-dark"
                          >
                            {file.name || `Attachment ${i + 1}`}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="d-flex align-items-center p-2 border-top bg-white">
        <button type="button" className="btn btn-outline-secondary me-2" disabled>
          <i className="bi bi-image"></i>
        </button>
        <button type="button" className="btn btn-outline-secondary me-2" disabled>
          <i className="bi bi-paperclip"></i>
        </button>

        <input
          type="text"
          className="form-control me-2"
          placeholder="Type a message..."
          disabled
        />

        <button type="button" className="btn btn-primary" disabled>
          <i className="bi bi-send"></i>
        </button>
      </div>

    </div>
  );
}

export default ChatArea;