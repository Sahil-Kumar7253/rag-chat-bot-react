import React, {useRef, useState, useEffect} from "react";
import { postChatMessage } from "../../Services/api";
import ReactMarkdown from "react-markdown";
import "./Chat.css";

function ChatWindow() {
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'Hello! How can I help you with your documents today?' }]);
  const [newMessage, setNewMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (newMessage.trim() === "") return;

        const userMessage = { sender: 'user', text: newMessage };
        setMessages((prevMessages) => [...prevMessages, userMessage]);
        setNewMessage("");
        setIsLoading(true);

        try{
            const botResponse = await postChatMessage(newMessage);
            console.log("Bot response:", botResponse);
            const botMessage = { sender: 'bot', text: botResponse };
            setMessages((prevMessages) => [...prevMessages, botMessage]);
        } catch (error) {
            const errorMessage = { sender: 'bot', text: "Sorry, there was an error processing your request." };
            setMessages((prevMessages) => [...prevMessages, errorMessage]);
            console.error("Error in handleSendMessage:", error);
        }finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="chat-window">
            <div className="chat-header">
                <h3>Document Chatbot</h3>
                <button onClick={onclose} className="close-btn">&times;</button>
            </div>
            <div className="chat-messages">
                {
                    messages.map((msg,index) => (
                        <div key={index} className={`message ${msg.sender}`}>
                            <ReactMarkdown>{msg.text}</ReactMarkdown>
                            {index === messages.length - 1 && <div ref={messagesEndRef} />}
                        </div>
                    ))
                }
                {isLoading && <div className="message bot">Typing...</div>}
                <div ref={messagesEndRef} />
            </div>
            <form className="chat-input-form" onSubmit={handleSendMessage}>
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    disabled={isLoading}
                />
                <button type="submit" disabled={isLoading || newMessage.trim() === ""}>Send</button>
            </form>
        </div>
    )
}
export default ChatWindow;