export default function InputBox({ input, setInput, disabled, enterAction }) {
    return (
      <div className="input-wrapper">
        <input
          type="text"
          value={input}
          placeholder="Type a message…"
          disabled={disabled}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (input.trim()) enterAction();
            }
          }}
        />
      </div>
    );
  }