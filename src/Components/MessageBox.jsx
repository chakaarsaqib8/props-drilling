function MessageBox({ message, setMessage }) {
  return (
    <div className="box">
      <h3>Message Box (Child)</h3>
      <p>{message}</p>

      <button onClick={() => setMessage("Message updated from Child!")}>
        Change Message
      </button>
    </div>
  );
}

export default MessageBox;
