import { useState } from "react";
import "./App.css";

function App() {
  ///sets states for text and list
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  /// checks if there is anything in text and replaces list with a new array containing
  // the old array + text

  const updateList = () => {
    if (text.trim() !== "") {
      setList((prevList) => [...prevList, { title: text, completed: false }]);
      setText("");
    }
  };

  return (
    <>
      <input
        value={text}
        type="text"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={updateList}>Add</button>
      <ul>
        {list.map((item, i) => (
          <li key={i}> {item.title}</li>
        ))}
      </ul>
    </>
  );
}

export default App;
