import { useState, useEffect } from 'react'
import { io } from "socket.io-client";

import './App.css'

const socket = io("http://localhost:3000");


function App() {
  const [msg, setMsg] = useState("")
  const [chatLog, setChatLog] = useState([]);

  useEffect(()=>{
    socket.on('chat message',(msg)=>{
      setChatLog((prev)=>[...prev, msg]);
    })

    return () => {
      socket.off("chat message");
    };
  },[])

  const sendMessage = (e)=>{
    e.preventDefault();
    socket.emit('chat message',msg);
    setMsg("");
  };

  return (
    <>
     <div>
      <ul>
        {chatLog.map((message, i) => {
          return (<li key={i}>{message}</li>);
        })}
      </ul>

      <form onSubmit={sendMessage}>
        <input type="text" onChange={(e)=>{setMsg(e.target.value)}} value={msg}></input>
        <button type="submit">Send</button>
      </form>
     </div>
    </>
  )
}

export default App
