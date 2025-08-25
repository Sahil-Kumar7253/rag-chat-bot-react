const {GoogleGenerativeAI} = require('@google/generative-ai');
const {GEMINI_API_KEY} = require('../configfile');


const genAi = new GoogleGenerativeAI(GEMINI_API_KEY);

const embeddingFunction = {
    generate : async (texts) => {
        const filteredTexts = texts.filter(text => text && text.trim() !== '');
        if (filteredTexts.length === 0) {
            return [];
        }
        const model = genAi.getGenerativeModel({model : "text-embedding-004"});

        try{
            const response = await model.batchEmbedContents({
                requests : filteredTexts.map(text => ({content: {parts : [{text}]}}))
            });
            return response.embeddings.map((embedding) => embedding.values);
        }catch(error){
            console.error("Error generating embeddings:", error);
            throw error;
        }
    }
};

function getGenerativeModel (){
    return genAi.getGenerativeModel({model : "gemini-1.5-flash-latest"});
}

module.exports = {embeddingFunction, getGenerativeModel};