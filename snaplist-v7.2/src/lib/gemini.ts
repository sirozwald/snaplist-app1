import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// We use a fallback to prevent the app from crashing immediately if the key is missing.
// The actual API calls will fail with a clear error message.
const apiKey = process.env.GEMINI_API_KEY || 'MISSING_API_KEY';
export const ai = new GoogleGenAI({ apiKey });

function checkApiKey() {
  if (apiKey === 'MISSING_API_KEY' || !apiKey) {
    throw new Error("Gemini API Key is missing. Please set the GEMINI_API_KEY environment variable in your deployment settings (Netlify, Render, etc.).");
  }
}

export interface PlatformListing {
  title: string;
  description: string;
  keywords?: string[]; // For Etsy tags, etc.
  seoDescription?: string; // For Shopify
}

export interface MarketAnalysis {
  averagePrice: number;
  demandLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  competitorCount: number;
  priceHistory: { month: string; price: number }[];
  topSellingKeywords: string[];
  seasonality: string;
}

export interface SocialMediaContent {
  instagram: string;
  tiktok: string;
  twitter: string;
}

export interface DetectedDetails {
  brand?: string;
  model?: string;
  barcode?: string;
  specs?: string[];
}

export interface CompetitorAnalysis {
  strengths: string[];
  weaknesses: string[];
  pricingStrategy: string;
  keywordGaps: string[];
  improvementSuggestions: string[];
  estimatedSales: string;
}

export interface ListingHealth {
  score: number;
  issues: string[];
  improvements: string[];
}

export interface ProfitCalculator {
  manufacturingCost: number;
  shippingCost: number;
  platformFeePercentage: number;
  recommendedPrice: number;
  profitMargin: number;
}

export interface BrandIdentity {
  shopName: string;
  slogan: string;
  brandVoice: string;
  colors: string[];
  targetAudience: string;
}

export interface SEOKeywords {
  highTraffic: string[];
  longTail: string[];
  backendKeywords: string[]; // For Amazon/eBay hidden fields
  hashtags: string[];
}

export interface ListingData {
  priceEstimate: string;
  category: string;
  condition: string;
  features: string[];
  
  general: PlatformListing & { keywords: string[] };
  ebay: PlatformListing;
  etsy: PlatformListing & { keywords: string[] };
  shopify: PlatformListing & { seoDescription: string };
  
  marketAnalysis: MarketAnalysis;
  socialMedia: SocialMediaContent;
  detectedDetails?: DetectedDetails;
  competitorAnalysis?: CompetitorAnalysis; // Only present in competitor mode
  
  listingHealth: ListingHealth;
  profitCalculator: ProfitCalculator;
  brandIdentity: BrandIdentity;
  seoKeywords: SEOKeywords;
}

export type GenerationMode = 'listing' | 'competitor';

export async function generateListing(
  imageFile: File, 
  instruction?: string, 
  language: string = 'English',
  mode: GenerationMode = 'listing',
  brandConfig?: { shopName: string; brandVoice: string; defaultHashtags: string }
): Promise<ListingData> {
  checkApiKey();
  try {
    const base64Data = await fileToGenerativePart(imageFile);

    let prompt = '';

    if (mode === 'competitor') {
      prompt = `
        Analyze this screenshot of a competitor's e-commerce listing.
        Perform a deep strategic analysis to help the user beat this competitor.
        
        OUTPUT LANGUAGE: ${language}

        Return ONLY a JSON object with the following structure:
        {
          "competitorAnalysis": {
            "strengths": ["List 3 strong points of their listing"],
            "weaknesses": ["List 3 weak points (e.g. bad photos, vague description)"],
            "pricingStrategy": "Analyze their pricing (e.g. Premium, Budget, Undercutting)",
            "keywordGaps": ["Keywords they missed that we should use"],
            "improvementSuggestions": ["Actionable tips to create a better listing"],
            "estimatedSales": "Estimate their sales volume based on reviews/rank (Low/Med/High)"
          },
          // Fill these with N/A or empty values as they aren't relevant for competitor analysis but required by type
          "priceEstimate": "N/A", "category": "N/A", "condition": "N/A", "features": [],
          "general": {"title": "", "description": "", "keywords": []},
          "ebay": {"title": "", "description": ""},
          "etsy": {"title": "", "description": "", "keywords": []},
          "shopify": {"title": "", "description": "", "seoDescription": ""},
          "marketAnalysis": {
            "averagePrice": 0, "demandLevel": "Low", "competitorCount": 0, 
            "priceHistory": [], "topSellingKeywords": [], "seasonality": ""
          },
          "socialMedia": {"instagram": "", "tiktok": "", "twitter": ""},
          "listingHealth": {"score": 0, "issues": [], "improvements": []},
          "profitCalculator": {"manufacturingCost": 0, "shippingCost": 0, "platformFeePercentage": 0, "recommendedPrice": 0, "profitMargin": 0},
          "brandIdentity": {"shopName": "", "slogan": "", "brandVoice": "", "colors": [], "targetAudience": ""},
          "seoKeywords": {"highTraffic": [], "longTail": [], "backendKeywords": [], "hashtags": []}
        }
      `;
    } else {
      prompt = `
        Analyze this product image. 
        1. Look for any BARCODES, LABELS, or TEXT on the product to extract precise Brand, Model, and Specs.
        2. Generate professional e-commerce listings.
        3. Perform market analysis.
        4. Generate social media content.
        5. Evaluate the "Listing Health" based on image quality and generated content.
        6. Provide default values for a profit calculator based on typical costs for this item category.
        7. Create a Brand Identity Kit based on the product style.
        8. Generate advanced SEO keywords (High Traffic, Long Tail, Backend).
        
        OUTPUT LANGUAGE: ${language}
        ${brandConfig ? `
        BRAND GUIDELINES:
        - Shop Name: ${brandConfig.shopName}
        - Brand Voice: ${brandConfig.brandVoice}
        - Mandatory Hashtags: ${brandConfig.defaultHashtags}
        
        Apply this brand voice to all descriptions and social media content.
        ` : ''}
        
        Return ONLY a JSON object with the following structure:
        {
          "detectedDetails": {
            "brand": "Detected brand name or null",
            "model": "Detected model number or null",
            "barcode": "Detected barcode/UPC numbers or null",
            "specs": ["Specific technical specs found on label"]
          },
          "priceEstimate": "Estimated price range (e.g. $25 - $35)",
          "category": "Best fit category",
          "condition": "Estimated condition (New, Used, etc)",
          "features": ["List of 3-5 key features/specs"],
          "general": {
            "title": "Standard SEO title",
            "description": "Standard description",
            "keywords": ["5-7 keywords"]
          },
          "ebay": {
            "title": "eBay optimized title (max 80 chars, no emojis, keyword stuffed)",
            "description": "HTML formatted description suitable for eBay description editor"
          },
          "etsy": {
            "title": "Etsy optimized title (max 140 chars)",
            "description": "Warm, handmade-feel description",
            "keywords": ["13 tags max"]
          },
          "shopify": {
            "title": "Clean product title",
            "description": "Professional description",
            "seoDescription": "Meta description (max 160 chars)"
          },
          "marketAnalysis": {
            "averagePrice": 35,
            "demandLevel": "High",
            "competitorCount": 120,
            "priceHistory": [
              {"month": "Jan", "price": 30},
              {"month": "Feb", "price": 32},
              {"month": "Mar", "price": 35},
              {"month": "Apr", "price": 34},
              {"month": "May", "price": 38},
              {"month": "Jun", "price": 35}
            ],
            "topSellingKeywords": ["vintage", "handmade", "rare"],
            "seasonality": "Best sold in Summer"
          },
          "socialMedia": {
            "instagram": "Aesthetic caption with emojis and hashtags",
            "tiktok": "Short video script hook and caption",
            "twitter": "Punchy thread-style sales pitch"
          },
          "listingHealth": {
            "score": 85,
            "issues": ["List 1-2 potential issues (e.g. title length, missing specs)"],
            "improvements": ["List 1-2 quick wins to improve score"]
          },
          "profitCalculator": {
            "manufacturingCost": 10,
            "shippingCost": 5,
            "platformFeePercentage": 15,
            "recommendedPrice": 35,
            "profitMargin": 40
          },
          "brandIdentity": {
            "shopName": "Creative shop name suggestion",
            "slogan": "Catchy slogan",
            "brandVoice": "e.g. Minimalist, Luxury, Eco-friendly",
            "colors": ["Hex code 1", "Hex code 2", "Hex code 3"],
            "targetAudience": "Who is this for?"
          },
          "seoKeywords": {
            "highTraffic": ["Broad terms with high volume"],
            "longTail": ["Specific phrases with lower competition"],
            "backendKeywords": ["Hidden search terms for Amazon/eBay"],
            "hashtags": ["#tag1", "#tag2", "#tag3"]
          }
        }
      `;
    }

    if (instruction) {
      prompt += `\n\nIMPORTANT REFINEMENT INSTRUCTION: The user wants to refine the result with this specific instruction: "${instruction}". Please adapt the tone, style, or details to match this instruction.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    return JSON.parse(text) as ListingData;
  } catch (error) {
    console.error("Error generating listing:", error);
    throw error;
  }
}

export async function generateScene(imageFile: File, scenePrompt: string): Promise<string> {
  checkApiKey();
  try {
    const base64Data = await fileToGenerativePart(imageFile);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: `Place this product in the following scene: "${scenePrompt}". Ensure the product looks natural with correct lighting, shadows, and perspective. Keep the product itself unchanged, only change the background/environment.`,
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error generating scene:", error);
    throw error;
  }
}

export async function removeBackground(imageFile: File): Promise<string> {
  checkApiKey();
  try {
    const base64Data = await fileToGenerativePart(imageFile);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: 'Generate a new image of this exact product but placed on a pure white background. Ensure the product looks identical to the original.',
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error removing background:", error);
    throw error;
  }
}

export async function enhanceImage(imageFile: File): Promise<string> {
  checkApiKey();
  try {
    const base64Data = await fileToGenerativePart(imageFile);
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: imageFile.type,
              data: base64Data,
            },
          },
          {
            text: 'Enhance this product image. Improve the lighting to be studio-quality, sharpen details, and correct colors. Keep the product looking authentic but professional. Do not change the background significantly unless it is distracting.',
          },
        ],
      },
    });

    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Error enhancing image:", error);
    throw error;
  }
}

export async function chatWithSupport(message: string, history: { role: 'user' | 'model', text: string }[]): Promise<string> {
  checkApiKey();
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are a helpful, friendly, and knowledgeable customer support agent for SnapList, an AI-powered e-commerce listing tool.
        
        Your goal is to help users with:
        1. Using the tool (uploading photos, generating listings, using the profit calculator).
        2. Troubleshooting issues (blurry images, error messages).
        3. E-commerce advice (pricing strategies, SEO tips, platform differences between eBay/Etsy/Shopify).
        
        Tone: Professional, encouraging, and concise.
        If you don't know the answer, admit it and suggest they email support@snaplist.com.
        
        Key Features of SnapList to know:
        - AI Listing Generation
        - Competitor Spy Mode
        - Market Lens Analytics
        - Profit Calculator
        - Listing Health Score
        - Background Removal & Image Enhancement
        `,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }],
      })),
    });

    const result = await chat.sendMessage({ message });
    const response = result.text;
    
    if (!response) throw new Error("No response from AI");
    
    return response;
  } catch (error) {
    console.error("Error chatting with support:", error);
    throw error;
  }
}

async function fileToGenerativePart(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve(base64Data);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
