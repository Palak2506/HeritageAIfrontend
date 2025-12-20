import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { AuthContext } from "./AuthContext.jsx";
import { useContext, useState } from "react";
import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

function ChatWindow() {
  const {
    prompt,
    setPrompt,
    currThreadId,
    setPrevChats,
    setNewChat
  } = useContext(MyContext);

  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getReply = async () => {
    if (!prompt.trim()) return;

    const userMessage = prompt.trim();
    const token = localStorage.getItem("token");

    setLoading(true);
    setNewChat(false);

    // show user message instantly
    setPrevChats(prev => [
      ...prev,
      { role: "user", content: userMessage }
    ]);

    setPrompt("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            message: userMessage,
            threadId: currThreadId
          })
        }
      );

      if (!response.ok) {
        throw new Error("Chat request failed");
      }

      const data = await response.json();

      setPrevChats(prev => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);
    } catch (err) {
      console.error("CHAT ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chatWindow">
      <div className="navbar">
        <h3>HeritageAI</h3>
        <div className="userIconDiv" onClick={() => setIsOpen(!isOpen)}>
          <i className="fa-solid fa-user"></i>
        </div>
      </div>

      {isOpen && (
        <div className="dropDown">
          <div onClick={() => navigate("/settings")}>Settings</div>
          <div onClick={() => navigate("/upgrade")}>Upgrade</div>
          <div
            onClick={() => {
              logout();
              navigate("/login");
            }}
          >
            Logout
          </div>
        </div>
      )}

      <Chat />

      {/* Loader above input */}
      {loading && (
        <div className="chatLoader">
          <ScaleLoader color="#fff" height={18} />
        </div>
      )}

      <div className="chatInput">
        <div className="inputBox">
          <input
            value={prompt}
            placeholder="Ask anything"
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => e.key === "Enter" && getReply()}
          />
          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>

        <p className="info">
          Heritage AI can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;
