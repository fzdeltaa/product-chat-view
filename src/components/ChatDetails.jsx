function ChatDetails({ chat, onClose }) {
  return (
    <div className="modal show d-block bg-dark bg-opacity-50">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Chat Details</h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body text-center">
            <div className="mx-auto mb-3 rounded overflow-hidden ratio ratio-1x1" style={{ maxWidth: '200px' }}>
              <img
                src={chat.room.image_url}
                alt={chat.room.name}
                className="w-100 h-100 object-fit-cover"
              />
            </div>

            <h4 className="mb-3">{chat.room.name}</h4>

            <h6 className="mt-4 mb-3">Participants</h6>
            <div className="d-flex flex-column align-items-center gap-2">
              {chat.room.participant.map(person => {
                const isAdmin = person.role === 0;
                return (
                  <div
                    key={person.id}
                    className={`d-flex align-items-center w-75 p-2 rounded ${isAdmin ? 'bg-warning bg-opacity-25' : 'bg-light'
                      }`}
                  >
                    <div className="flex-shrink-0 rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center me-3"
                      style={{ aspectRatio: '1', width: '2.5rem' }}>
                      {person.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="text-start flex-grow-1">
                      <div className="d-flex align-items-center">
                        <span>{person.name}</span>
                        {isAdmin && (
                          <span className="badge bg-warning text-dark ms-2">Admin</span>
                        )}
                      </div>
                      <small className="text-muted">{person.id}</small>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatDetails;