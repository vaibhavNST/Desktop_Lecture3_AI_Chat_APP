export default function ChatBubble({ text, role }) {
    return (
      <div className={`bubble-row ${role}`}>
        <div className={`bubble ${role}`}>
          {text}
        </div>
      </div>
    );
  }