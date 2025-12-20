import "./Chat.css";
import { useContext } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat() {
  const { newChat, prevChats } = useContext(MyContext);

  return (
    <>
      {newChat && (
        <h2>
          Start your journey. <br />
          What is the first royal secret you want to uncover?
        </h2>
      )}

      <div className="chats">
        {prevChats.map((chat, idx) => {
          // group messages safely
          return (
            <div key={idx} className="chatBlock">
              {chat.role === "user" && (
                <div className="userDiv">
                  <p className="userMessage">{chat.content}</p>
                </div>
              )}

              {chat.role === "assistant" && (
                <div className="gptDiv">
                  <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                    {chat.content}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Chat;
