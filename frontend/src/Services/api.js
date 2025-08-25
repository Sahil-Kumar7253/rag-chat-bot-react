import axios from 'axios';

export const postChatMessage = async (prompt) =>{
    try{
        const response1 = await axios.post('http://localhost:5000/api/chat', {prompt});
        console.log("Response from API:", response1);
        return response1.data.response;
    }catch(error){
        console.error("Error in postChatMessage:", error);
        throw error;
    }
}