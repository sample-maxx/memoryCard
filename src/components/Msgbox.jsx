import { useState ,useEffect} from "react";

let addMessage;

function Msgbox() {
  const [messages, setMessages] = useState([]);

  addMessage = (text) => {
    setMessages((prev) => {
      const updated = [...prev];

      if (updated.length >= 5) {
        updated.shift(); // remove LAST message
      }

      updated.push(text); // add new message
      return updated;
    });
  };
  if (messages.length === 0) {
    addMessage('This is a memory game.');
    addMessage('You cannot click a card twice.');
    addMessage('Let\'s see if you can complete it.');
  }
  return (
    <div id="msg">
      <h3>Messages</h3>
      <hr />
      {messages.map((msg, i) => (
        <p key={i} className="message">{msg}</p>
      ))}
    </div>
  );
}

function Message(text) {
  if (addMessage) {
    addMessage(text);
  }
}
export { Msgbox, Message };
