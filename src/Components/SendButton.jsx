export default function SendButton({ disabled, clickAction }) {
    return (
      <button
        className="send-btn"
        disabled={disabled}
        onClick={clickAction}
      >
        Send
      </button>
    );
  }