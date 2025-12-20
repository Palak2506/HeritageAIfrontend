import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";
import rajasthanLogo from "./assets/rajasthan.webp";


function Sidebar() {
  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
  } = useContext(MyContext);

  // Fetch all threads
  const getAllThreads = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/thread`
      );
      const res = await response.json();

      const filteredData = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title,
      }));

      setAllThreads(filteredData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  // Create new chat
  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setPrevChats([]);
    setCurrThreadId(uuidv1()); // ✅ FIXED
  };

  // Change active thread
  const changeThread = async (threadId) => {
    setCurrThreadId(threadId);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/thread/${threadId}`
      );
      const res = await response.json();

      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch (err) {
      console.log(err);
    }
  };

  // Delete a thread
  const deleteThread = async (threadId) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/thread/${threadId}`,
        { method: "DELETE" }
      );

      const res = await response.json();
      console.log(res);

      // Update thread list
      setAllThreads((prev) =>
        prev.filter((thread) => thread.threadId !== threadId)
      );

      // If deleted thread was active, reset chat
      if (threadId === currThreadId) {
        createNewChat();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <section className="sidebar">
      {/* New chat button */}
      <button onClick={createNewChat}>
        <img src={rajasthanLogo} alt="ChatAI logo" className="logo" />
        <span>
          <i className="fa-solid fa-pen-to-square"></i>
        </span>
      </button>

      {/* Chat history */}
      <ul className="history">
        {allThreads?.map((thread, idx) => (
          <li
            key={idx}
            onClick={() => changeThread(thread.threadId)}
            className={
              thread.threadId === currThreadId ? "highlighted" : ""
            }
          >
            {thread.title}
            <i
              className="fa-solid fa-trash"
              onClick={(e) => {
                e.stopPropagation();
                deleteThread(thread.threadId);
              }}
            ></i>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="sign">
        <p>By Palak Dwivedi &hearts;</p>
      </div>
    </section>
  );
}

export default Sidebar;
