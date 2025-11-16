

import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // This will be caught by the environment, but it's good practice to check.
  // In a real app, you might have a more graceful fallback or error message.
  console.error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY as string });

const isQuotaError = (error: Error): boolean => {
    const message = error.message.toLowerCase();
    return message.includes('resource_exhausted') || message.includes('quota');
}

export const generateImageWithRetry = async (
  modelInstruction: string,
  base64Image: string,
  totalAttempts = 3
): Promise<string> => {
  let lastError: Error | undefined;

  for (let attempt = 1; attempt <= totalAttempts; attempt++) {
    try {
      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { text: modelInstruction },
            {
              inlineData: {
                mimeType: "image/png",
                data: base64Image,
              },
            },
          ],
        },
        config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
        },
      });
      
      if (!response.candidates || response.candidates.length === 0) {
        if (response.promptFeedback?.blockReason) {
            const blockMessage = response.promptFeedback.blockReasonMessage ? ` Motivo: ${response.promptFeedback.blockReasonMessage}` : '';
            console.error("Image generation blocked:", response.promptFeedback);
            // This is a terminal error, so we shouldn't retry.
            throw new Error(`Sua solicitação foi bloqueada por motivos de segurança (${response.promptFeedback.blockReason}).${blockMessage}`);
        }
        // If there are no candidates and no block reason, it's an unknown issue. Let's retry.
        throw new Error("A API não retornou nenhum candidato para imagem.");
      }

      // Find the image part in the response
      const parts = response.candidates[0].content.parts;
      for (const part of parts) {
        if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
          const base64Data = part.inlineData.data;
          return `data:image/png;base64,${base64Data}`;
        }
      }
      
      const textResponse = parts.find(p => p.text)?.text;
      if (textResponse) {
        console.error("API returned text instead of an image:", textResponse);
      }
      throw new Error("A API não retornou dados de imagem na resposta.");

    } catch (error) {
      lastError = error as Error;
      console.error(`Attempt ${attempt}/${totalAttempts} failed:`, error);

      // If the error is a block reason, don't retry.
      if (lastError.message.includes('bloqueada por motivos de segurança')) {
          throw lastError;
      }
      
      // Fail fast on quota errors.
      if (isQuotaError(lastError)) {
          throw new Error('Você excedeu sua cota de API. Verifique seu plano e detalhes de faturamento e tente novamente mais tarde.');
      }

      if (attempt < totalAttempts) {
        // Exponential backoff with jitter
        const delay = 2500 * Math.pow(2, attempt - 1) + Math.random() * 1000;
        console.log(`Waiting ${delay / 1000}s before next attempt...`);
        await new Promise(res => setTimeout(res, delay));
      }
    }
  }

  // More user-friendly generic error message
  throw new Error(`A geração da imagem falhou após ${totalAttempts} tentativas. Por favor, tente novamente.`);
};

export const generateDynamicPrompt = async (themeDescription: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a short, specific, creative, and detailed style description for a 1980s mall portrait studio photoshoot. Be descriptive about the background, lighting, and overall mood. Example: "A retro 80s studio background with pink and blue laser beams, neon geometric shapes, soft fog, and dramatic purple backlighting." The theme is: ${themeDescription}`,
      config: {
        temperature: 0.9,
      }
    });

    const text = response.text.trim().replace(/"/g, ''); // Clean up the response
    if (!text) {
        throw new Error("Gemini returned an empty prompt.");
    }
    return text;
  } catch (error) {
    console.error("Failed to generate dynamic prompt:", error);
     if (error instanceof Error && isQuotaError(error)) {
        throw new Error('Você excedeu sua cota de API. Verifique seu plano e detalhes de faturamento e tente novamente mais tarde.');
    }
    // Fallback to a predefined style in case of API failure
    return "A retro 80s studio background with laser beams, neon geometric shapes, fog, and dramatic backlighting.";
  }
};

export const upscaleImageWithAI = async (
  base64Image: string,
  totalAttempts = 3
): Promise<string> => {
    let lastError: Error | undefined;
    const imageWithoutPrefix = base64Image.split(',')[1];
    
    for (let attempt = 1; attempt <= totalAttempts; attempt++) {
        try {
            const response: GenerateContentResponse = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: {
                    parts: [
                        { text: "Upscale this image to a higher resolution, enhancing its details and sharpness. Do not alter the content, colors, or composition of the original image. The result should be a photorealistic, high-definition version of the provided image. Respond with only the image file." },
                        {
                            inlineData: {
                                mimeType: "image/png",
                                data: imageWithoutPrefix,
                            },
                        },
                    ],
                },
                config: {
                    responseModalities: [Modality.IMAGE, Modality.TEXT],
                },
            });

            if (!response.candidates || response.candidates.length === 0) {
                if (response.promptFeedback?.blockReason) {
                    const blockMessage = response.promptFeedback.blockReasonMessage ? ` Motivo: ${response.promptFeedback.blockReasonMessage}` : '';
                    console.error("Upscale blocked:", response.promptFeedback);
                    throw new Error(`A melhoria da imagem foi bloqueada por motivos de segurança (${response.promptFeedback.blockReason}).${blockMessage}`);
                }
                throw new Error("A API não retornou nenhum candidato para a melhoria.");
            }

            const parts = response.candidates[0].content.parts;
            for (const part of parts) {
                if (part.inlineData && part.inlineData.mimeType.startsWith('image/')) {
                    const base64Data = part.inlineData.data;
                    return `data:image/png;base64,${base64Data}`;
                }
            }
            throw new Error("A API não retornou dados de imagem para a melhoria.");
        } catch (error) {
            lastError = error as Error;
            console.error(`Upscale Attempt ${attempt}/${totalAttempts} failed:`, error);
            
            if (lastError.message.includes('bloqueada por motivos de segurança')) {
                throw lastError;
            }
            
            if (isQuotaError(lastError)) {
                throw new Error('Você excedeu sua cota de API. Não foi possível melhorar a imagem.');
            }
            if (attempt < totalAttempts) {
                const delay = 1500 * Math.pow(2, attempt - 1) + Math.random() * 500;
                await new Promise(res => setTimeout(res, delay));
            }
        }
    }
    throw new Error(`A melhoria da imagem falhou após ${totalAttempts} tentativas. Por favor, tente novamente.`);
};