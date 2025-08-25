const { GEMINI_API_KEY } = require('../configfile');
const {getGenerativeModel} = require('../services/geminiServices');

function createChatController(collection){
    const model = getGenerativeModel();

    async function chatController(req, res){
        const {prompt} = req.body;
        if(!prompt || prompt.trim() === ""){
            return res.status(400).json({error : "Prompt is required"});
        }
    
        try{
            const results = await collection.query({
                queryTexts : [prompt],
                nResults : 5
            });

            const context = results.documents[0].join("\n\n");

            const augmentedPrompt = `
              Based on the "PROVIDED CONTEXT", answer the "USER QUESTION".
              If the context doesn't have the answer, say the documents don't contain that information.
              Never mention the "PROVIDED CONTEXT" in your response.
              Format with markdown.

              ---
              PROVIDED CONTEXT:
              ${context}
              ---
              USER QUESTION:
              "${prompt}"
            `;

            const result = await model.generateContent(augmentedPrompt);
            const responseText = result.response.text();

            return res.status(200).json({response: responseText});
        }catch(error){
            console.error("Error in chatController:", error);
            return res.status(500).json({error : "Internal Server Error"});
        }
    }

    return {
        chatController
    };
}

module.exports = {createChatController};