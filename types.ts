

export type GeneratedImageStatus = 'pending' | 'success' | 'failed';

export interface GeneratedImage {
  id: string;
  status: GeneratedImageStatus;
  imageUrl: string | null;
  previewUrl?: string | null;
}

export interface TemplatePrompt {
  id:string;
  base: string | { male: string; female: string; };
}

export interface ThematicBackground {
  id: string;
  label: string;
  prompt: string;
  colors?: {
    name: string;
    promptValue: string;
  }[];
}

export interface TemplateData {
  name: string;
  description: string;
  icon: string;
  isPolaroid?: boolean;
  prompts: TemplatePrompt[];
  styles?: string[];
  backgrounds?: ThematicBackground[];
  categories?: { [key: string]: TemplatePrompt[] | { [subCategory: string]: TemplatePrompt[] } };
}

export interface Templates {
  [key:string]: TemplateData;
}