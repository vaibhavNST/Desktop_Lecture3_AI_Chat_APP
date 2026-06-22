export default function ErrorBox({ message, onDismiss }) {
    return (
      <div className="error-box">
        <span>{message}</span>
        <button className="error-dismiss" onClick={onDismiss} aria-label="Dismiss error">
          ✕
        </button>
      </div>
    );
  }