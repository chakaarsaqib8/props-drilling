import MessageBox from "./MessageBox"; 

function LevelTwo({ message, setMessage }) {
  return (
    <div className="box">
      <h3>Level Two</h3>
      <MessageBox message={message} setMessage={setMessage} />
    </div>
  );
}

export default LevelTwo;
