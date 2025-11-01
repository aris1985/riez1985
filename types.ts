export type Gender = 'male' | 'female';
export type Ethnicity = 'Asian' | 'Caucasian' | 'African' | 'Hispanic' | 'Middle Eastern';
export type AgeRange = '1-5' | '6-10' | '11-17' | '18-25' | '25-35' | '35-45' | '45+';

export type ModelInput = 
    | { type: 'file', file: File } 
    | { type: 'generate', gender: Gender, ethnicity: Ethnicity, ageRange: AgeRange };

export type ProductType = 'fashion' | 'food_drink' | 'handheld_object' | 'other';

export interface ProductTypeOption {
    value: ProductType;
    label: string;
}

export interface ProductSlot {
    file: File | null;
    description: string;
}

export interface Metadata {
    created: string;
    model_image: string;
    product_images: {
        filename: string;
        description: string;
    }[];
    angle_selected: string;
    pose_position_selected: PosePosition;
    theme_selected: string;
    model_pipeline: string;
    prompt: string;
    output_files: string[];
    generated_model_details?: {
        gender: Gender;
        ethnicity: Ethnicity;
        ageRange: AgeRange;
    };
}

export interface TryOnResult {
    imageUrls: (string | null)[]; // Allow null for failed generations
    metadata: Metadata;
}

export interface AngleOption {
    value: string;
    label:string;
}

export type PosePosition = 'standing' | 'sitting' | 'both';

export type Theme = 'Luxury' | 'Streetwear' | 'Casual' | 'Minimalist' | 'Vintage' | 'Studio' | 'Cafe' | 'Fantasy' | 'Sci-fi' | 'Manual';

export interface ThemeOption {
    value: Theme;
    label: string;
}

// Kept for compatibility if other components are added back
export interface BackgroundOption {
    value: string;
    label: string;
    description: string;
}

export interface AspectRatioOption {
    value: string;
    label: string;
}
