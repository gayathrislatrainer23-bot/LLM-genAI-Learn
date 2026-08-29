import {BrowserRouter , Routes, Route } from "react-router-dom";
import Chat from "../components/chat/Chat";

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<h1>Home</h1>} />
      <Route path="/chat" element={<Chat/>} />
    </Routes>
    </BrowserRouter>
  );
}

export default App;