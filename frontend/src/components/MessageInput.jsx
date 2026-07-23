// Controlled message composer used to add new local chat messages.
function MessageInput({ value, onChange, onSubmit, disabled }) {
  return (
    <form className="message-input" onSubmit={onSubmit}>
      <label className="sr-only" htmlFor="message-input">
        Type your message
      </label>
      <textarea
        id="message-input"
        className="message-input__field"
        value={value}
        onChange={onChange}
        placeholder="Type your message..."
        rows="1"
      />
      <button className="message-input__button" type="submit" disabled={disabled}>
        Send
      </button>
    </form>
  )
}

export default MessageInput