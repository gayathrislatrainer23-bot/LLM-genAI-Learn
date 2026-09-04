import {BrowserRouter , Routes, Route } from "react-router-dom";
import Chat from "../components/chat/Chat";
import StreamChat from "../components/StreamChat/StreamChat";
import SupportChat from "../components/supportChat/SupportChat";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/chat" element={<Chat/>} />
      <Route path="/stream_chat" element={<StreamChat/>} />
      <Route path="/support_chat" element={  <SupportChat />} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;