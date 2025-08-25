import React, { useState } from "react";
import ChatIcon from '../Components/Chat/ChatIcon';
import ChatWindow from '../Components/Chat/ChatWindow';
import "./Home.css";

function Home(){
    const [isChatOpen, setIsChatOpen] = useState(false);
    const toggleChat = () => {
        setIsChatOpen(!isChatOpen);
    }

    return(
        <div className="home-container">
            <h1>Welcome to the Chat Application</h1>
            <p>This is a simple chat application.</p>
            
            <ChatIcon onClick={toggleChat} />
            {isChatOpen && <ChatWindow onClose={toggleChat} />} 
        </div>
    )
}

export default Home;