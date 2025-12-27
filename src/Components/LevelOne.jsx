import LevelTwo from "./LevelTwo"; 

function LevelOne({ message, setMessage }) {
  return (
    <div className="box">
      <h3>Level One</h3>
      <LevelTwo message={message} setMessage={setMessage} />
    </div>
  );
}

export default LevelOne;
