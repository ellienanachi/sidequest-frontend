// MessageInput: the text box and Send button.
import { useState, useRef } from "react";
import { SendHorizontal } from "lucide-react";

function MessageInput({ onSend }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    const body = text.trim();
    if (!body) {
      return;
    }

    try {
      await onSend(body);
      setText("");
      setError("");
      // Put the cursor back in the box for the next message (Lab 6 Step 6).
      inputRef.current.focus();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-2.5">
        <input
          ref={inputRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a message..."
          maxLength={2000}
          className="h-[50px] flex-1 rounded-[26px] bg-[#fbf8f2] px-[18px] text-lg outline-none placeholder:text-[#526044]"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Send"
          className="grid size-[50px] place-items-center rounded-full bg-[#1e3b2f] text-[#fbf8f2] disabled:opacity-40"
        >
          <SendHorizontal size={24} />
        </button>
      </div>
      {error && <p className="mt-2 text-[#8f2d2d]">{error}</p>}
    </form>
  );
}

export default MessageInput;