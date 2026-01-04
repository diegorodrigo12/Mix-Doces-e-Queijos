
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export const getAIPairingSuggestion = async (product: Product): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Sugira uma harmonização perfeita para o produto: "${product.name}".`,
      config: {
        systemInstruction: "Você é um Sommelier de Queijos e Doces da Mix Doces e Queijos. Sua missão é dar dicas curtas, elegantes e apetitosas de harmonização (ex: vinhos, cafés, acompanhamentos). Máximo 250 caracteres.",
        temperature: 0.7,
      },
    });
    return response.text || "Uma escolha clássica que realça o sabor artesanal. Experimente com um café mineiro fresquinho.";
  } catch (error) {
    console.error("Gemini Pairing Error:", error);
    return "Este produto combina perfeitamente com momentos de lazer e uma boa companhia.";
  }
};

export const getMineiroWelcome = async (): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Crie uma saudação de boas-vindas.",
      config: {
        systemInstruction: "Você é o anfitrião da loja Mix Doces e Queijos em Araras, SP. Crie uma frase curta (uma linha) que seja acolhedora, profissional e destaque o sabor da fazenda.",
        temperature: 0.8,
      }
    });
    return response.text || "Seja bem-vindo! O melhor do sabor mineiro selecionado especialmente para você.";
  } catch (error) {
    return "O legítimo sabor mineiro direto na sua mesa.";
  }
};
