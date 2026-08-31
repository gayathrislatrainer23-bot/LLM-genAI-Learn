import {BrowserRouter , Routes, Route } from "react-router-dom";
import Chat from "../components/chat/Chat";
import StreamChat from "../components/StreamChat/StreamChat";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/chat" element={<Chat/>} />
      <Route path="/stream_chat" element={<StreamChat/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;