
import { GoogleGenAI, Modality } from "@google/genai";
import { AngleOption, PosePosition, ModelInput, ThemeOption, ProductType, ProductSlot } from "../types";
import { getRandomAngles, getPoses } from "../constants";

const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
        reader.readAsDataURL(file);
    });
    return {
        inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
    };
};

const getInteractionInstructions = (productType: ProductType): string => {
    switch (productType) {
        case 'fashion':
            return `The model should be wearing the product(s). Pay close attention to the garment's fit, drape, texture, and how it interacts with the model's body and pose.`;
        case 'food_drink':
            return `The model should be naturally interacting with the product(s). This could involve holding it attractively, taking a bite, taking a sip, or posing with it in a way that suggests enjoyment and consumption. The interaction must look realistic and appealing.`;
        case 'handheld_object':
            return `The model should be holding, using, or interacting with the product(s) in a realistic and context-appropriate manner (e.g., talking on a phone, reading a book, using a tool). The grip and interaction must be natural.`;
        case 'other':
        default:
            return `The product(s) should be featured prominently and naturally with the model. The model could be holding it, pointing to it, or the product could be placed on a surface nearby. The relationship between the model and product(s) should be clear.`;
    }
}

const getBasePrompt = (modelInput: ModelInput, productSlots: ProductSlot[], themeOption: ThemeOption, manualTheme: string, productType: ProductType) => {
    let modelInstructions = '';
    let backgroundInstructions = '';
    const useManualTheme = themeOption.value === 'Manual' && manualTheme.trim() !== '';
    // Fix: Corrected typo in function name.
    const interactionInstruction = getInteractionInstructions(productType);
    const productCount = productSlots.length;

    const productInputInstructions = productSlots.map((slot, index) =>
        `- **Product ${index + 1}:** ${slot.description || 'No description provided.'}`
    ).join('\n');


    if (modelInput.type === 'file') {
        modelInstructions = `1.  The first image contains the 'model'.
2.  The subsequent ${productCount} image(s) contain the 'product(s)'.
3.  Create a new, photorealistic image featuring the model and ALL products listed below.

**Product Details:**
${productInputInstructions}

Key Requirements:
- **Preserve the Model:** The model's face, body, and expression MUST be preserved perfectly from the original model image. Do not change their physical appearance.`;

        if (useManualTheme) {
            backgroundInstructions = `- **Background Theme:** Create a new background based on this description: '${manualTheme}'. This should be a photorealistic setting that complements the model and product. Do NOT use the background from the original model image.`;
        } else if (themeOption.value === 'Manual') {
            backgroundInstructions = `- **Preserve the Background:** The background from the model's original image MUST be used.`;
        } else {
            backgroundInstructions = `- **Background Theme:** Create a new background with a '${themeOption.label}' theme. This should be a photorealistic setting that complements the model and product. Do NOT use the background from the original model image.`;
        }

    } else { // 'generate'
        modelInstructions = `1.  The provided ${productCount} image(s) contain the 'product(s)'.
2.  Generate a new, photorealistic model with the following characteristics:
    - Gender: ${modelInput.gender}
    - Ethnicity: ${modelInput.ethnicity}
    - Age: ${modelInput.ageRange}
3.  Create an image of the generated model featuring ALL 'product(s)'.

**Product Details:**
${productInputInstructions}

Key Requirements:
- **Realistic Model:** The generated model must be photorealistic and match the specified characteristics.`;
        
        if (useManualTheme) {
            backgroundInstructions = `- **Background Theme:** The background MUST be a photorealistic environment based on this description: '${manualTheme}'.`;
        } else if (themeOption.value === 'Studio' || themeOption.value === 'Manual') {
            backgroundInstructions = `- **Simple Background:** The model should be against a simple, neutral studio background.`;
        } else {
            backgroundInstructions = `- **Background Theme:** The background MUST be a '${themeOption.label}' style environment. This should be a photorealistic setting that complements the model and product.`;
        }
    }

    return `IMPORTANT: The final output image MUST have a 9:16 portrait aspect ratio. This is a critical requirement.

Task: Create a photorealistic image of a model with a product.

Instructions:
${modelInstructions}
${backgroundInstructions}
- **Product Interaction:** ${interactionInstruction} The model must interact with ALL provided products in a cohesive and natural way. For example, if given a shirt and hat, the model should wear both. If given a phone and a coffee cup, the model could be holding both. Use the product descriptions to guide the interaction.
- **Seamless Integration:** The product must be realistically integrated with the model and the scene. Pay close attention to scale, perspective, lighting, and shadows to create a seamless composition.
- **High Quality:** The final image must be high-resolution, clear, and photorealistic, with no visible artifacts or glitches.`;
}


export const generateTryOnImages = async (
    modelInput: ModelInput,
    productSlots: ProductSlot[],
    angleOption: AngleOption,
    posePosition: PosePosition,
    themeOption: ThemeOption,
    manualTheme: string,
    productType: ProductType
): Promise<{ imageUrls: (string | null)[], prompt: string }> => {
    
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const productParts = await Promise.all(
        productSlots.map(slot => fileToGenerativePart(slot.file!))
    );

    const basePrompt = getBasePrompt(modelInput, productSlots, themeOption, manualTheme, productType);
    let modelImagePart = null;

    if (modelInput.type === 'file') {
        modelImagePart = await fileToGenerativePart(modelInput.file);
    }

    const imageCount = 10;
    const isRandomAngle = angleOption.value === 'Random (Surprise Me)';
    const anglesToGenerate = isRandomAngle ? getRandomAngles(imageCount) : Array(imageCount).fill(angleOption);
    const posesToGenerate = getPoses(posePosition, imageCount);

    const generationPromises = anglesToGenerate.map((angle, index) => {
        const pose = posesToGenerate[index];
        const finalPrompt = `${basePrompt}

Image-Specific Instructions:
- **Camera Angle:** The camera angle for this image MUST be **${angle.label}**.
- **Model Pose:** The model should be in a new pose, specifically: **${pose}**. This pose MUST be different from the other generated images.`;
        
        const parts = [];
        if (modelImagePart) {
            parts.push(modelImagePart);
        }
        parts.push(...productParts);
        parts.push({ text: finalPrompt });

        return ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: { parts: parts },
            config: { responseModalities: [Modality.IMAGE] },
        });
    });

    try {
        const results = await Promise.allSettled(generationPromises);
        
        const imageUrls = results.map(result => {
            if (result.status === 'fulfilled') {
                const response = result.value;
                const firstPart = response.candidates?.[0]?.content?.parts?.[0];
                if (firstPart && firstPart.inlineData) {
                    const base64ImageBytes: string = firstPart.inlineData.data;
                    const mimeType = firstPart.inlineData.mimeType;
                    return `data:${mimeType};base64,${base64ImageBytes}`;
                }
            }
            console.warn('A generation request failed or returned no image.', result.status === 'rejected' ? result.reason : 'No image data');
            return null; // Return null for failed generations
        });

        if (imageUrls.every(url => url === null)) {
             throw new Error("All image generation attempts failed. This might be due to a policy violation or an internal error.");
        }

        return { imageUrls, prompt: basePrompt };

    } catch (error) {
        console.error(`Error generating try-on images:`, error);
        throw error;
    }
};
