import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { templates, STAR_TREK_LOCATIONS, STAR_TREK_STYLES, HEADSHOT_PLATFORMS, THEMATIC_BACKGROUNDS } from './constants';
import { GeneratedImage, TemplatePrompt, ThematicBackground } from './types';
import { generateImageWithRetry, generateDynamicPrompt } from './services/geminiService';
import { toBase64, cropImage, formatDateForBrazil, triggerDownload } from './utils/imageUtils';
import { IconCamera, IconDownload, IconSparkles, IconUpload } from './components/Icons';

import Button from './components/Button';
import CameraModal from './components/CameraModal';
import ErrorNotification from './components/ErrorNotification';
import PhotoDisplay from './components/PhotoDisplay';
import LoadingCard from './components/LoadingCard';
import ErrorCard from './components/ErrorCard';
import TemplateCard from './components/TemplateCard';
import RadioPill from './components/RadioPill';
import PostProcessingModal from './components/PostProcessingModal';
import CollapsibleSection from './components/CollapsibleSection';

const STAR_TREK_ROLES_BY_ERA: { [key: string]: string[] } = {
    // TOS Era - Gold/Blue/Red
    'The Original Series': ['Capitão', 'Comandante', 'Oficial de Ciências', 'Oficial Médico', 'Chefe de Engenharia'],
    'Strange New Worlds': ['Capitão', 'Primeiro Oficial', 'Oficial de Ciências', 'Oficial Médico', 'Chefe de Engenharia'],
    'Cinema Kelvin Timeline': ['Capitão', 'Primeiro Oficial', 'Oficial de Ciências', 'Oficial Médico', 'Chefe de Engenharia'],

    // TNG Era - Red/Gold/Blue
    'The Next Generation': ['Capitão', 'Primeiro Oficial', 'Chefe de Engenharia', 'Oficial de Operações', 'Oficial de Ciências', 'Oficial Médico'],
    'Deep Space Nine': ['Comandante', 'Primeiro Oficial', 'Chefe de Engenharia', 'Oficial de Operações', 'Oficial de Ciências', 'Oficial Médico', 'Almirante da Frota'],
    'Voyager': ['Capitão', 'Primeiro Oficial', 'Chefe de Engenharia', 'Oficial de Operações', 'Oficial de Ciências', 'Oficial Médico', 'Almirante da Frota'],
    
    // Movie Eras
    'Cinema Série Original': ['Capitão', 'Primeiro Oficial', 'Comandante', 'Tenente Comandante', 'Oficial Médico Chefe', 'Almirante', 'Almirante da Frota'], // Monster Maroons
    'Cinema Next Generation': ['Capitão', 'Primeiro Oficial', 'Almirante', 'Almirante da Frota'], // First Contact style

    // Prequel/Sequel Eras
    'Enterprise': ['Capitão', 'Primeiro Oficial', 'Chefe de Engenharia', 'Oficial de Ciências', 'Médico Chefe'], // Jumpsuits
    'Discovery': ['Capitão', 'Primeiro Oficial', 'Oficial de Ciências', 'Chefe de Engenharia'], // Blue uniforms
    'Picard': ['Almirante', 'Capitão', 'Comandante', 'Almirante da Frota'], // Late 24th/Early 25th century
};

const STAR_TREK_PROPS_BY_ERA: { [key: string]: string[] } = {
    'The Original Series': ['Nenhum', 'Phaser Clássico', 'Comunicador', 'Tricorder', 'Faca de Combate'],
    'Strange New Worlds': ['Nenhum', 'Phaser (SNW)', 'Comunicador', 'Tricorder', 'Faca de Combate'],
    'Cinema Kelvin Timeline': ['Nenhum', 'Phaser (Kelvin)', 'Rifle Phaser (Kelvin)', 'Comunicador'],
    'The Next Generation': ['Nenhum', 'Phaser (TNG)', 'Rifle Phaser (TNG)', 'Tricorder (TNG)', 'PADD', 'VISOR (Geordi La Forge)'],
    'Deep Space Nine': ['Nenhum', 'Phaser (DS9)', 'Rifle Phaser (DS9)', 'Tricorder (DS9)', 'PADD', 'Faca de Combate'],
    'Voyager': ['Nenhum', 'Phaser (Voyager)', 'Rifle Phaser de Compressão', 'Tricorder (Voyager)', 'PADD'],
    'Cinema Série Original': ['Nenhum', 'Phaser (A Ira de Khan)', 'Rifle Phaser (Cinema)', 'Comunicador'],
    'Cinema Next Generation': ['Nenhum', 'Rifle Phaser (Primeiro Contato)', 'Phaser (Primeiro Contato)'],
    'Enterprise': ['Nenhum', 'Pistola de Fase', 'Rifle de Fase', 'Comunicador (NX-01)', 'Scanner', 'Faca de Combate'],
    'Discovery': ['Nenhum', 'Phaser (Discovery)', 'Rifle Phaser (Discovery)', 'Tricorder (Discovery)'],
    'Picard': ['Nenhum', 'Phaser (Picard)', 'Rifle Phaser (Picard)', 'PADD (Picard)'],
};

const App: React.FC = () => {
    // Core state
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [generatedImages, setGeneratedImages] = useState<GeneratedImage[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isSettingUp, setIsSettingUp] = useState(false);
    const [isDownloadingAlbum, setIsDownloadingAlbum] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const resultsRef = useRef<HTMLDivElement>(null);

    // Template state
    const [template, setTemplate] = useState<string | null>(null);
    const [currentAlbumStyle, setCurrentAlbumStyle] = useState('');

    // Hair Styler State
    const [hairColors, setHairColors] = useState<string[]>([]);
    const [selectedHairStyles, setSelectedHairStyles] = useState<string[]>([]);
    const [customHairStyle, setCustomHairStyle] = useState('');
    const [isCustomHairActive, setIsCustomHairActive] = useState(false);

    // Style Lookbook State
    const [lookbookStyle, setLookbookStyle] = useState('');
    const [customLookbookStyle, setCustomLookbookStyle] = useState('');

    // Headshot-specific state
    const [headshotExpression, setHeadshotExpression] = useState('Friendly Smile');
    const [headshotPose, setHeadshotPose] = useState('Forward');
    const [headshotPlatform, setHeadshotPlatform] = useState('default');
    const [headshotLighting, setHeadshotLighting] = useState('Padrão');
    
    // Birthday Theme State
    const [birthdayAge, setBirthdayAge] = useState('');
    const [birthdayDate, setBirthdayDate] = useState('');
    const [includeAge, setIncludeAge] = useState(false);
    const [includeDate, setIncludeDate] = useState(false);

    // Star Trek Theme State
    const [starTrekEra, setStarTrekEra] = useState('The Next Generation');
    const [starTrekRole, setStarTrekRole] = useState('Capitão');
    const [starTrekProp, setStarTrekProp] = useState('Nenhum');
    const [starTrekLocation, setStarTrekLocation] = useState('Ponte de Comando');
    const [starTrekStyle, setStarTrekStyle] = useState('Poster Cinematográfico');
    
    // Impossible Selfies State
    const [impossibleSelfieCategory, setImpossibleSelfieCategory] = useState<string>('Aleatório');
    const [techHistorySubCategory, setTechHistorySubCategory] = useState<string>('Aleatório');

    // Corporate Portraits State
    const [selectedCorporatePortraits, setSelectedCorporatePortraits] = useState<string[]>([]);
    const [corporateGender, setCorporateGender] = useState<'male' | 'female' | null>(null);


    // Perfect Profile Pic State
    const [profilePicLighting, setProfilePicLighting] = useState('Padrão');

    // Shared State for Headshots & Profile Pic
    const [thematicBackground, setThematicBackground] = useState('default');
    const [studioBackgroundColor, setStudioBackgroundColor] = useState('Cinza Claro');

    // Post Processing Modal State
    const [postProcessingImage, setPostProcessingImage] = useState<{imageUrl: string, era: string} | null>(null);


    // Effect to keep role and prop consistent with selected era
    useEffect(() => {
        if (template === 'starTrek') {
            const availableRoles = STAR_TREK_ROLES_BY_ERA[starTrekEra] || [];
            if (!availableRoles.includes(starTrekRole)) {
                setStarTrekRole(availableRoles[0] || '');
            }
            const availableProps = STAR_TREK_PROPS_BY_ERA[starTrekEra] || [];
            if (!availableProps.includes(starTrekProp)) {
                setStarTrekProp(availableProps[0] || 'Nenhum');
            }
        }
    }, [starTrekEra, template, starTrekRole, starTrekProp]);


    const getModelInstruction = (
        templateId: string, 
        prompt: TemplatePrompt, 
        options: { [key: string]: any }
    ): string => {
        const {
            headshotExpression, headshotPose,
            currentAlbumStyle,
            hairColors,
        } = options;

        switch (templateId) {
            case 'corporatePortraits': {
                const { corporateGender } = options;
                let basePrompt: string;

                if (typeof prompt.base === 'object' && corporateGender) {
                    basePrompt = prompt.base[corporateGender as 'male' | 'female'];
                } else {
                    // Fallback to the male prompt or the string itself if it's not an object
                    basePrompt = typeof prompt.base === 'string' ? prompt.base : prompt.base.male;
                }
                return `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a high-quality, ultra-realistic corporate portrait based on the following scene, ensuring the final image looks like an executive magazine portrait. The scene is: ${basePrompt}. Do not alter the person's core facial structure. Respond with only the image file.`;
            }
            case 'starTrek': {
                const { starTrekEra, starTrekRole, starTrekProp, starTrekLocationPrompt, starTrekStylePrompt } = options;
                let propInstruction = '';
                if (starTrekProp && starTrekProp !== 'Nenhum') {
                    if (starTrekProp === 'VISOR (Geordi La Forge)') {
                        propInstruction = ` They are wearing the iconic VISOR over their eyes, in the style of Geordi La Forge.`;
                    } else {
                        propInstruction = ` They are holding a classic ${starTrekProp} from that era.`;
                    }
                }
                
                let uniformInstruction = '';
                if (starTrekRole === 'Almirante da Frota') {
                    uniformInstruction = "wearing the formal white Starfleet admiral's dress uniform appropriate for that specific era.";
                } else {
                    uniformInstruction = `a Starfleet officer with the rank/role of '${starTrekRole}', wearing the appropriate uniform with the correct color and insignia for that specific era.`;
                }

                const styleInstruction = starTrekStylePrompt ? `The overall artistic direction is: "${starTrekStylePrompt}".` : '';

                return `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a high-quality photo from the Star Trek universe. The visual style, technology, and starship design should match the '${starTrekEra}' era. The person is ${uniformInstruction}. They are in the following pose: ${prompt.base}.${propInstruction} The scene is: ${starTrekLocationPrompt}. ${styleInstruction} Do not alter the person's core facial structure. The final image should look like a production still from a Star Trek show or movie. The final image must not contain any text, letters, logos, numbers, or watermarks.`;
            }
            case 'decades':
                return `The highest priority is to maintain the exact facial features, likeness, perceived gender, framing, and composition of the person in the provided reference photo. Keeping the original photo's composition, change the person's hair, clothing, and accessories, as well as the photo's background, to match the style of the ${prompt.id}. Do not alter the person's core facial structure.`;
            case 'impossibleSelfies':
                return `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Seamlessly integrate the person into the following scene, ensuring their entire appearance (clothing, hair, lighting, and color grading) perfectly matches the style of the scene described: ${prompt.base}. The final image must be a single, cohesive photograph with consistent styling throughout. Do not alter the person's core facial structure. Respond with only the image file.`;
            case 'hairStyler': {
                let instruction = `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Keeping the original photo's composition, style the person's hair to be a perfect example of ${prompt.base}. If the person's hair already has this style, enhance and perfect it. Do not alter the person's core facial structure, clothing, or the background.`;
                if (['Short', 'Medium', 'Long'].includes(prompt.id)) {
                    instruction += " Maintain the person's original hair texture (e.g., straight, wavy, curly).";
                }
                if (hairColors && hairColors.length > 0) {
                    if (hairColors.length === 1) {
                        instruction += ` The hair color should be ${hairColors[0]}.`;
                    } else if (hairColors.length === 2) {
                        instruction += ` The hair should be a mix of two colors: ${hairColors[0]} and ${hairColors[1]}.`;
                    }
                }
                return instruction;
            }
            case 'headshots': {
                const { headshotExpression, headshotPose, headshotLighting, thematicBackground, studioBackgroundColor, backgroundOptions } = options;
                const poseInstruction = headshotPose === 'Forward' ? 'facing forward towards the camera' : 'posed at a slight angle to the camera';
                
                let backgroundInstruction = `The background should be a clean, neutral, out-of-focus studio background (like light gray, beige, or white).`; // Default
                const selectedBg = backgroundOptions.find((bg: ThematicBackground) => bg.id === thematicBackground);

                if (selectedBg && selectedBg.id !== 'default') {
                    if (selectedBg.id === 'studio' && selectedBg.colors) {
                        const selectedColor = selectedBg.colors.find(c => c.name === studioBackgroundColor);
                        const colorPromptValue = selectedColor?.promptValue || 'light gray'; // Fallback
                        backgroundInstruction = selectedBg.prompt.replace('{{color}}', colorPromptValue);
                    } else {
                        backgroundInstruction = `The background should be ${selectedBg.prompt}`;
                    }
                }

                let instruction = `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a professional headshot. The person should be ${poseInstruction} with a "${headshotExpression}" expression. They should be ${prompt.base}. Please maintain the original hairstyle from the photo. ${backgroundInstruction}`;
                
                let lightingInstruction = '';
                if (headshotLighting && headshotLighting !== 'Padrão') {
                    if (headshotLighting === 'Chiaroscuro') {
                        lightingInstruction = ' The lighting should be dramatic Chiaroscuro, with strong, high-contrast between light and shadow.';
                    } else if (headshotLighting === 'Iluminação Rembrandt') {
                        lightingInstruction = ' The lighting should be in the style of Rembrandt, characterized by a small, inverted triangle of light on the cheek opposite the light source.';
                    } else if (headshotLighting === 'Luz Suave') {
                        lightingInstruction = ' The lighting should be soft and diffused, creating gentle shadows and a flattering, even light on the face.';
                    }
                }

                return `${instruction}${lightingInstruction} Do not alter the person's core facial structure. The final image should be a well-lit, high-quality professional portrait.`;
            }
            case 'eightiesMall':
                return `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a photo from a single 1980s mall photoshoot. The overall style for the entire photoshoot is: "${currentAlbumStyle}". For this specific photo, the person should be in ${prompt.base}. The person's hair and clothing should be 80s style and be consistent across all photos in this set. The background and lighting must also match the overall style for every photo.`;
            case 'styleLookbook': {
                const finalStyle = options.lookbookStyle === 'Other' ? options.customLookbookStyle : options.lookbookStyle;
                return `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a high-fashion lookbook photo. The overall fashion style for the entire lookbook is "${finalStyle}". For this specific photo, create a unique, stylish outfit that fits the overall style, and place the person in ${prompt.base} in a suitable, fashionable setting. The person's hair and makeup should also complement the style. Each photo in the lookbook should feature a different outfit. Do not alter the person's core facial structure.`;
            }
            case 'figurines':
                return `The highest priority is to maintain the exact facial features and likeness of the person in the provided reference photo. Transform the person into a miniature figurine based on the following description, placing it in a realistic environment: ${prompt.base}. The final image should look like a real photograph of a physical object. Do not alter the person's core facial structure.`;
            case 'aniversario': {
                let instruction = `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a birthday-themed photograph. The scene should be: ${prompt.base}. Do not alter the person's core facial structure.`;
                if (options.includeAge && options.birthdayAge) {
                    instruction += ` Creatively incorporate the number "${options.birthdayAge}" into the image, for example on the cake, balloons, or as a decorative element.`;
                }
                if (options.includeDate && options.birthdayDate) {
                    instruction += ` Creatively incorporate the date "${options.birthdayDate}" into the image, for example as subtle text on a banner or decoration.`;
                }
                return instruction;
            }
            case 'perfectProfilePic': {
                const { profilePicLighting, thematicBackground, studioBackgroundColor, backgroundOptions } = options;
                let instruction = `The highest priority is to maintain the exact facial features, likeness, and perceived gender of the person in the provided reference photo. Transform the image into a perfect profile picture. The style should be: ${prompt.base}.`;
                
                if (profilePicLighting && profilePicLighting !== 'Padrão') {
                    if (profilePicLighting === 'Chiaroscuro') {
                        instruction += ' The lighting should be dramatic Chiaroscuro, with strong, high-contrast between light and shadow.';
                    } else if (profilePicLighting === 'Iluminação Rembrandt') {
                        instruction += ' The lighting should be in the style of Rembrandt, characterized by a small, inverted triangle of light on the cheek opposite the light source.';
                    } else if (profilePicLighting === 'Luz Suave') {
                        instruction += ' The lighting should be soft and diffused, creating gentle shadows and a flattering, even light on the face.';
                    }
                }
                
                const selectedBg = backgroundOptions?.find((bg: ThematicBackground) => bg.id === thematicBackground);
                if (selectedBg && selectedBg.id !== 'default') {
                     if (selectedBg.id === 'studio' && selectedBg.colors) {
                        const selectedColor = selectedBg.colors.find(c => c.name === studioBackgroundColor);
                        const colorPromptValue = selectedColor?.promptValue || 'light gray'; // Fallback
                        const backgroundInstruction = selectedBg.prompt.replace('{{color}}', colorPromptValue);
                        instruction += ` The background of the image must be: ${backgroundInstruction}. This background instruction overrides any other background description mentioned in the style.`;
                    } else {
                        instruction += ` The background of the image must be: ${selectedBg.prompt}. This background instruction overrides any other background description mentioned in the style.`;
                    }
                }

                instruction += " Do not alter the person's core facial structure. The final image should be a well-lit, high-quality, and engaging portrait suitable for a profile picture.";
                return instruction;
            }
            default:
                const basePrompt = typeof prompt.base === 'string' ? prompt.base : prompt.base.male;
                return `Create an image based on the reference photo and this prompt: ${basePrompt}`;
        }
    };

    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setIsUploading(true);
            setError(null);
            try {
                const base64Image = await toBase64(file);
                setUploadedImage(base64Image);
                setGeneratedImages([]); 
            } catch (err) {
                console.error("Error during image upload:", err);
                setError("Não foi possível processar essa imagem. Por favor, tente outro ficheiro.");
            } finally {
                setIsUploading(false);
            }
        }
    };
    
    const handleCaptureConfirm = (imageDataUrl: string) => {
        setUploadedImage(imageDataUrl);
        setGeneratedImages([]);
        setError(null);
    };

    const regenerateImageAtIndex = async (imageIndex: number) => {
        const imageToRegenerate = generatedImages[imageIndex];
        if (!imageToRegenerate || !template) return;
    
        setGeneratedImages(prev => prev.map((img, index) =>
            index === imageIndex ? { ...img, status: 'pending' } : img
        ));
        setError(null);
    
        const activeTemplate = templates[template];
        let prompt: TemplatePrompt | undefined;

        if (template === 'impossibleSelfies' && activeTemplate.categories) {
            const promptId = imageToRegenerate.id;
            for (const categoryKey in activeTemplate.categories) {
                const categoryContent = activeTemplate.categories[categoryKey];
                
                // Handle nested subcategories for Tech History
                if (categoryKey === 'Momentos Históricos da Tecnologia' && typeof categoryContent === 'object' && !Array.isArray(categoryContent)) {
                    for (const subCategoryKey in categoryContent) {
                        const subCategoryPrompts = categoryContent[subCategoryKey as keyof typeof categoryContent];
                        const found = subCategoryPrompts.find(p => p.id === promptId);
                        if (found) {
                            prompt = found;
                            break;
                        }
                    }
                } else if (Array.isArray(categoryContent)) {
                    const found = categoryContent.find(p => p.id === promptId);
                    if (found) {
                        prompt = found;
                    }
                }
                if (prompt) break;
            }
        } else {
            let promptsForGeneration: TemplatePrompt[];
            if (template === 'hairStyler') {
                const selectedPrompts = activeTemplate.prompts.filter(p => selectedHairStyles.includes(p.id));
                if (isCustomHairActive && customHairStyle.trim() !== '') {
                    selectedPrompts.push({ id: customHairStyle, base: customHairStyle });
                }
                promptsForGeneration = selectedPrompts;
            } else if (template === 'corporatePortraits') {
                promptsForGeneration = activeTemplate.prompts.filter(p => selectedCorporatePortraits.includes(p.id));
            }
            else {
                promptsForGeneration = activeTemplate.prompts;
            }
             prompt = promptsForGeneration.find(p => p.id === imageToRegenerate.id);
        }
    
        if (!prompt || !uploadedImage) {
            setError("Não foi possível encontrar o prompt para recriar.");
            setGeneratedImages(prev => prev.map((img, index) => index === imageIndex ? { ...img, status: 'failed' } : img));
            return;
        }
    
        try {
            if (template === 'eightiesMall' && !currentAlbumStyle) {
                throw new Error("Não é possível recriar sem um estilo de álbum. Por favor, comece de novo.");
            }

            const imageWithoutPrefix = uploadedImage.split(',')[1];
            
            const selectedLocation = STAR_TREK_LOCATIONS.find(loc => loc.id === starTrekLocation);
            const selectedStyle = STAR_TREK_STYLES.find(style => style.id === starTrekStyle);

            const modelInstruction = getModelInstruction(template, prompt, {
                headshotExpression, headshotPose, headshotLighting,
                currentAlbumStyle,
                lookbookStyle, customLookbookStyle,
                hairColors,
                includeAge, birthdayAge,
                includeDate, birthdayDate: formatDateForBrazil(birthdayDate),
                starTrekEra, starTrekRole, starTrekProp, 
                starTrekLocationPrompt: selectedLocation?.base || '',
                starTrekStylePrompt: selectedStyle?.prompt || '',
                profilePicLighting,
                thematicBackground,
                studioBackgroundColor,
                backgroundOptions: activeTemplate.backgrounds || [],
                corporateGender
            });
            
            const imageUrl = await generateImageWithRetry(modelInstruction, imageWithoutPrefix);
            
            let previewUrl = imageUrl;
            if (template === 'headshots') {
                const platform = HEADSHOT_PLATFORMS.find(p => p.id === headshotPlatform);
                if (platform) {
                    previewUrl = await cropImage(imageUrl, platform.ratio);
                }
            }
    
            setGeneratedImages(prev => prev.map((img, index) =>
                index === imageIndex ? { ...img, status: 'success', imageUrl, previewUrl } : img
            ));
    
        } catch (err: any) {
            console.error(`Regeneration failed for ${prompt.id}:`, err);
            const errorMessage = err.message || `Oops! A recriação para "${prompt.id}" falhou. Por favor, tente novamente.`;
            setError(errorMessage);
            setGeneratedImages(prev => prev.map((img, index) =>
                index === imageIndex ? { ...img, status: 'failed' } : img
            ));
        }
    };
    
    const handleGenerateClick = async () => {
        if (!uploadedImage) return setError("Por favor, carregue uma foto para começar!");
        if (!template) return setError("Por favor, selecione um tema!");
        if (template === 'styleLookbook' && (lookbookStyle === '' || (lookbookStyle === 'Other' && customLookbookStyle.trim() === ''))) return setError("Por favor, escolha ou insira um estilo de moda para o seu lookbook!");
        if (template === 'hairStyler' && selectedHairStyles.length === 0 && (!isCustomHairActive || customHairStyle.trim() === '')) return setError("Por favor, selecione pelo menos um penteado para gerar!");
        if (template === 'hairStyler' && isCustomHairActive && customHairStyle.trim() === '') return setError("Por favor, insira o seu estilo de cabelo personalizado ou desmarque 'Outro...'");
        if (template === 'corporatePortraits' && selectedCorporatePortraits.length === 0) return setError("Por favor, selecione pelo menos um retrato para gerar!");
        if (template === 'corporatePortraits' && !corporateGender) return setError("Por favor, selecione se a foto é de um homem ou de uma mulher.");


        setIsLoading(true);
        setError(null);
        setGeneratedImages([]);
        
        setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);

        const imageWithoutPrefix = uploadedImage.split(',')[1];
        const activeTemplate = templates[template];

        let dynamicStyleForAlbum = '';
        if (template === 'eightiesMall') {
            setIsSettingUp(true);
            try {
                dynamicStyleForAlbum = await generateDynamicPrompt("A specific, creative, and detailed style for an 80s mall portrait studio photoshoot.");
                setCurrentAlbumStyle(dynamicStyleForAlbum);
            } catch(e: any) {
                setError(e.message || "Não foi possível gerar um estilo de sessão de fotos. Por favor, tente novamente.");
                setIsLoading(false);
                setIsSettingUp(false);
                return;
            }
            setIsSettingUp(false);
        } else {
            setCurrentAlbumStyle(''); 
        }

        let promptsForGeneration: TemplatePrompt[];
        if (template === 'impossibleSelfies' && activeTemplate.categories) {
            if (impossibleSelfieCategory === 'Aleatório') {
                const allPrompts = Object.values(activeTemplate.categories).flatMap(category => {
                    if (Array.isArray(category)) {
                        return category;
                    }
                    // Handle nested subcategories for Tech History
                    return Object.values(category).flat();
                });
                promptsForGeneration = allPrompts.sort(() => 0.5 - Math.random()).slice(0, 6);
            } else if (impossibleSelfieCategory === 'Momentos Históricos da Tecnologia') {
                const techHistoryPrompts = activeTemplate.categories['Momentos Históricos da Tecnologia'] as { [subCategory: string]: TemplatePrompt[] };
                if (techHistorySubCategory === 'Aleatório') {
                    const allTechPrompts = Object.values(techHistoryPrompts).flat();
                    promptsForGeneration = allTechPrompts.sort(() => 0.5 - Math.random()).slice(0, 6);
                } else {
                    const selectedEraPrompts = techHistoryPrompts[techHistorySubCategory] || [];
                    if (selectedEraPrompts.length > 6) {
                        promptsForGeneration = selectedEraPrompts.sort(() => 0.5 - Math.random()).slice(0, 6);
                    } else {
                        promptsForGeneration = selectedEraPrompts;
                    }
                }
            } else {
                promptsForGeneration = activeTemplate.categories[impossibleSelfieCategory] as TemplatePrompt[] || [];
            }
        } else if (template === 'hairStyler') {
            const selectedPrompts = activeTemplate.prompts.filter(p => selectedHairStyles.includes(p.id));
            if (isCustomHairActive && customHairStyle.trim() !== '') {
                selectedPrompts.push({ id: customHairStyle, base: customHairStyle });
            }
            promptsForGeneration = selectedPrompts;
        } else if (template === 'corporatePortraits') {
            promptsForGeneration = activeTemplate.prompts.filter(p => selectedCorporatePortraits.includes(p.id));
        } else {
            promptsForGeneration = activeTemplate.prompts;
        }

        if (!promptsForGeneration || promptsForGeneration.length === 0) {
            setError("Houve um problema ao preparar as ideias criativas. Por favor, tente novamente.");
            setIsLoading(false);
            return;
        }

        setGeneratedImages(promptsForGeneration.map(p => ({ id: p.id, status: 'pending', imageUrl: null, previewUrl: null })));

        const selectedLocation = STAR_TREK_LOCATIONS.find(loc => loc.id === starTrekLocation);
        const selectedStyle = STAR_TREK_STYLES.find(style => style.id === starTrekStyle);

        for (let i = 0; i < promptsForGeneration.length; i++) {
            const p = promptsForGeneration[i];
            try {
                const modelInstruction = getModelInstruction(template, p, {
                    headshotExpression, headshotPose, headshotLighting,
                    currentAlbumStyle: dynamicStyleForAlbum || currentAlbumStyle,
                    lookbookStyle, customLookbookStyle,
                    hairColors,
                    includeAge, birthdayAge,
                    includeDate, birthdayDate: formatDateForBrazil(birthdayDate),
                    starTrekEra, starTrekRole, starTrekProp, 
                    starTrekLocationPrompt: selectedLocation?.base || '',
                    starTrekStylePrompt: selectedStyle?.prompt || '',
                    profilePicLighting,
                    thematicBackground,
                    studioBackgroundColor,
                    backgroundOptions: activeTemplate.backgrounds || [],
                    corporateGender,
                });
                
                const imageUrl = await generateImageWithRetry(modelInstruction, imageWithoutPrefix);

                let previewUrl = imageUrl;
                if (template === 'headshots') {
                    const platform = HEADSHOT_PLATFORMS.find(p => p.id === headshotPlatform);
                    if (platform) {
                        previewUrl = await cropImage(imageUrl, platform.ratio);
                    }
                }

                setGeneratedImages(prev => prev.map((img, index) => 
                    index === i ? { ...img, status: 'success', imageUrl, previewUrl } : img
                ));

            } catch (err: any) {
                console.error(`Failed to generate image for ${p.id} after all retries:`, err);
                
                // If it's a quota error, stop the whole process.
                if (err.message && err.message.includes('cota de API')) {
                    setError(err.message);
                    // Mark all remaining pending images as failed
                    setGeneratedImages(prev => prev.map(img => img.status === 'pending' ? { ...img, status: 'failed' } : img));
                    setIsLoading(false); // Stop loading indicator
                    return; // Exit the loop
                }

                setGeneratedImages(prev => prev.map((img, index) =>
                    index === i ? { ...img, status: 'failed' } : img
                ));
            }
        }
        setIsLoading(false);
    };

    const handleDownloadRequest = async (imageUrl: string, era: string, ratio: '1:1' | '9:16') => {
        const fileName = `picture-me-${era.toLowerCase().replace(/\s+/g, '-')}-${ratio.replace(':', 'x')}.png`;
        try {
            const finalImageUrl = await cropImage(imageUrl, ratio);
            await triggerDownload(finalImageUrl, fileName);
        } catch (err) {
            console.error(`Failed to prepare image for download:`, err);
            setError(`Não foi possível preparar essa imagem para download. Por favor, tente novamente.`);
        }
    };

    const handleAlbumDownloadRequest = async (ratio: '1:1' | '9:16') => {
        if (isDownloadingAlbum || !template) return;
        setIsDownloadingAlbum(true);
        setError(null);
    
        try {
            const successfulImages = generatedImages.filter(img => img.status === 'success' && img.imageUrl);
            if (successfulImages.length === 0) throw new Error("Não há imagens bem-sucedidas para incluir num álbum.");
    
            const croppedImageUrls = await Promise.all(
                successfulImages.map(img => cropImage(img.imageUrl!, ratio))
            );
    
            const imagesToStitch: HTMLImageElement[] = await Promise.all(
                croppedImageUrls.map(url => new Promise<HTMLImageElement>((resolve, reject) => {
                    const img = new Image();
                    img.crossOrigin = "anonymous";
                    img.src = url;
                    img.onload = () => resolve(img);
                    img.onerror = reject;
                }))
            );
    
            if (imagesToStitch.length === 0) throw new Error("No images to create an album.");
            
            const stitchCanvas = document.createElement('canvas');
            const stitchCtx = stitchCanvas.getContext('2d');
            if (!stitchCtx) throw new Error('Canvas context failed');
    
            const cols = imagesToStitch.length > 4 ? 3 : 2;
            const rows = Math.ceil(imagesToStitch.length / cols);
            const imageWidth = imagesToStitch[0].width;
            const imageHeight = imagesToStitch[0].height;
            const padding = Math.floor(imageWidth * 0.05);
    
            stitchCanvas.width = (cols * imageWidth) + ((cols + 1) * padding);
            stitchCanvas.height = (rows * imageHeight) + ((rows + 1) * padding);
            
            stitchCtx.fillStyle = '#FFFFFF';
            stitchCtx.fillRect(0, 0, stitchCanvas.width, stitchCanvas.height);
    
            imagesToStitch.forEach((img, index) => {
                const row = Math.floor(index / cols);
                const col = index % cols;
                stitchCtx.drawImage(img, padding + col * (imageWidth + padding), padding + row * (imageHeight + padding), imageWidth, imageHeight);
            });
    
            await triggerDownload(stitchCanvas.toDataURL('image/png'), `picture-me-album-${ratio.replace(':', 'x')}.png`);
        } catch (err: any) {
            console.error("Failed to create or download album:", err);
            setError(err.message || "Desculpe, o download do álbum falhou. Por favor, tente novamente.");
        } finally {
            setIsDownloadingAlbum(false);
        }
    };

    const openPostProcessingModal = (imageUrl: string, era: string) => {
        setPostProcessingImage({ imageUrl, era });
    };

    const handleTemplateSelect = (templateId: string | null) => {
        setTemplate(templateId);
        // Reset all other template states
        setHeadshotExpression('Friendly Smile');
        setHeadshotPose('Forward');
        setHeadshotPlatform('default');
        setHeadshotLighting('Padrão');
        setThematicBackground('default');
        setStudioBackgroundColor('Cinza Claro');
        setLookbookStyle('');
        setCustomLookbookStyle('');
        setHairColors([]);
        setSelectedHairStyles([]);
        setCustomHairStyle('');
        setIsCustomHairActive(false);
        setIncludeAge(false);
        setIncludeDate(false);
        setBirthdayAge('');
        setBirthdayDate('');
        setStarTrekEra('The Next Generation');
        setStarTrekRole('Capitão');
        setStarTrekProp('Nenhum');
        setStarTrekLocation('Ponte de Comando');
        setStarTrekStyle('Poster Cinematográfico');
        setImpossibleSelfieCategory('Aleatório');
        setTechHistorySubCategory('Aleatório');
        setProfilePicLighting('Padrão');
        setSelectedCorporatePortraits([]);
        setCorporateGender(null);

        // Set default for the newly selected template
        if (templateId === 'corporatePortraits' && templates.corporatePortraits.prompts.length > 0) {
            setSelectedCorporatePortraits([templates.corporatePortraits.prompts[0].id]);
        }
    };

    const handleStartOver = () => {
        setGeneratedImages([]);
        setUploadedImage(null);
        setError(null);
        handleTemplateSelect(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const progress = generatedImages.length > 0
        ? (generatedImages.filter(img => img.status !== 'pending').length / generatedImages.length) * 100
        : 0;

    const [isAlbumMenuOpen, setIsAlbumMenuOpen] = useState(false);
    const albumMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (albumMenuRef.current && !albumMenuRef.current.contains(event.target as Node)) {
                setIsAlbumMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <>
            <CameraModal isOpen={isCameraOpen} onClose={() => setIsCameraOpen(false)} onCapture={handleCaptureConfirm} />
            {postProcessingImage && (
                <PostProcessingModal
                    isOpen={!!postProcessingImage}
                    imageUrl={postProcessingImage.imageUrl}
                    era={postProcessingImage.era}
                    onClose={() => setPostProcessingImage(null)}
                />
            )}
            <div className="bg-black text-gray-200 min-h-screen flex flex-col items-center p-4 pb-20">
                <ErrorNotification message={error} onDismiss={() => setError(null)} />
                
                <div className="w-full max-w-6xl mx-auto">
                    <header className="text-center my-12">
                        <h1 className="text-6xl md:text-7xl font-caveat text-white tracking-tight flex items-baseline justify-center gap-x-4 flex-wrap">
                            <span>Picture <span className="text-yellow-400">Me</span></span>
                            <span className="text-3xl md:text-4xl text-gray-400 font-sans tracking-normal font-medium">by <span className="text-yellow-400">Bizuti</span></span>
                        </h1>
                        <p className="mt-4 text-lg text-gray-500">Transforme as suas fotos com o poder da IA do Gemini.</p>
                    </header>

                    <main>
                        <div className="bg-gray-900/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-800 mb-16">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                {/* Uploader Section */}
                                <div>
                                    <h2 className="text-2xl font-semibold mb-6 text-white">1. A Sua Foto</h2>
                                    <div 
                                        className="w-full aspect-square border-4 border-dashed border-gray-700 rounded-xl flex items-center justify-center cursor-pointer hover:border-yellow-400 transition-colors bg-gray-800 overflow-hidden shadow-inner"
                                        onClick={() => !uploadedImage && fileInputRef.current?.click()}
                                    >
                                        {isUploading ? (
                                            <div className="flex flex-col items-center">
                                                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-yellow-400"></div>
                                                <p className="text-gray-400 mt-4">A carregar...</p>
                                            </div>
                                        ) : uploadedImage ? (
                                            <img src={uploadedImage} alt="Uploaded preview" className="w-full h-full object-cover" />
                                        ) : (
                                            <div className="flex flex-col items-center justify-center p-6 text-center text-gray-500">
                                                <IconUpload />
                                                <p className="mt-4 text-lg text-gray-300">Clique para carregar um ficheiro</p>
                                                <p className="mt-4 text-sm">ou</p>
                                                <Button onClick={(e) => { e.stopPropagation(); setIsCameraOpen(true); }} className="mt-2">
                                                    <div className="flex items-center gap-2">
                                                        <IconCamera />
                                                        <span>Usar Câmera</span>
                                                    </div>
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                    {uploadedImage && !isUploading && (
                                        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full">
                                            <Button onClick={() => fileInputRef.current?.click()} className="flex-1">Mudar Ficheiro</Button>
                                            <Button onClick={() => setIsCameraOpen(true)} className="flex-1">
                                                <div className="flex items-center justify-center gap-2">
                                                    <IconCamera /><span>Usar Câmera</span>
                                                </div>
                                            </Button>
                                        </div>
                                    )}
                                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/png, image/jpeg" className="hidden" />
                                </div>
                                {/* Template Selection & Options */}
                                <div>
                                     <h2 className="text-2xl font-semibold mb-6 text-white">2. Escolha um Tema</h2>
                                     <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
                                        {Object.entries(templates).map(([key, data]) => (
                                            <TemplateCard key={key} id={key} {...data} isSelected={template === key} onSelect={handleTemplateSelect} />
                                        ))}
                                     </div>
                                     {/* Dynamic Options UI will go here */}
                                     {template === 'corporatePortraits' && (
                                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-6 border border-gray-700 rounded-xl space-y-4 bg-gray-800/50">
                                            <div>
                                                <h4 className="font-semibold mb-3 text-white">A foto de referência é de um:</h4>
                                                <div className="flex flex-wrap gap-3">
                                                    <RadioPill name="gender" value="male" label="Homem" checked={corporateGender === 'male'} onChange={(e) => setCorporateGender(e.target.value as 'male' | 'female')} />
                                                    <RadioPill name="gender" value="female" label="Mulher" checked={corporateGender === 'female'} onChange={(e) => setCorporateGender(e.target.value as 'male' | 'female')} />
                                                </div>
                                            </div>
                                            <AnimatePresence>
                                            {corporateGender && (
                                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                                    <div className="pt-4 mt-4 border-t border-gray-700">
                                                        <h3 className='text-xl font-semibold text-white'>Opções de Retrato</h3>
                                                        <div className="space-y-3 max-h-60 overflow-y-auto pr-2 mt-4">
                                                            <label className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-gray-700/50 transition-colors">
                                                                <input
                                                                    type="checkbox"
                                                                    className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-yellow-400 focus:ring-yellow-500"
                                                                    onChange={(e) => {
                                                                        if (e.target.checked) {
                                                                            setSelectedCorporatePortraits(templates.corporatePortraits.prompts.map(p => p.id));
                                                                        } else {
                                                                            setSelectedCorporatePortraits([]);
                                                                        }
                                                                    }}
                                                                    checked={selectedCorporatePortraits.length > 0 && selectedCorporatePortraits.length === templates.corporatePortraits.prompts.length}
                                                                />
                                                                <span className="font-semibold text-gray-300">Selecionar Todos</span>
                                                            </label>
                                                            {templates.corporatePortraits.prompts.map(prompt => (
                                                                <label key={prompt.id} className="flex items-center gap-3 cursor-pointer p-2 rounded-md hover:bg-gray-700/50 transition-colors">
                                                                    <input
                                                                        type="checkbox"
                                                                        className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-yellow-400 focus:ring-yellow-500"
                                                                        value={prompt.id}
                                                                        checked={selectedCorporatePortraits.includes(prompt.id)}
                                                                        onChange={(e) => {
                                                                            if (e.target.checked) {
                                                                                setSelectedCorporatePortraits(prev => [...prev, prompt.id]);
                                                                            } else {
                                                                                setSelectedCorporatePortraits(prev => prev.filter(id => id !== prompt.id));
                                                                            }
                                                                        }}
                                                                    />
                                                                    <span className="text-gray-300">{prompt.id}</span>
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                            </AnimatePresence>
                                        </motion.div>
                                     )}
                                     {template === 'impossibleSelfies' && templates.impossibleSelfies.categories && (
                                        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-6 border border-gray-700 rounded-xl space-y-4 bg-gray-800/50">
                                            <h3 className='text-xl font-semibold text-white'>Escolha a Categoria</h3>
                                            <div className="flex flex-wrap gap-3">
                                                {['Aleatório', ...Object.keys(templates.impossibleSelfies.categories)].map(category => (
                                                    <RadioPill
                                                        key={category}
                                                        name="impossible-category"
                                                        value={category}
                                                        label={category}
                                                        checked={impossibleSelfieCategory === category}
                                                        onChange={(e) => {
                                                            setImpossibleSelfieCategory(e.target.value);
                                                            setTechHistorySubCategory('Aleatório');
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                            <AnimatePresence>
                                            {impossibleSelfieCategory === 'Momentos Históricos da Tecnologia' && (
                                                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 pt-6 border-t border-gray-700">
                                                    <h4 className='text-lg font-semibold text-white mb-4'>Selecione uma Era</h4>
                                                    <div className="flex flex-wrap gap-3">
                                                        {['Aleatório', ...Object.keys(templates.impossibleSelfies.categories['Momentos Históricos da Tecnologia'])].map(subCategory => (
                                                            <RadioPill
                                                                key={subCategory}
                                                                name="tech-subcategory"
                                                                value={subCategory}
                                                                label={subCategory}
                                                                checked={techHistorySubCategory === subCategory}
                                                                onChange={(e) => setTechHistorySubCategory(e.target.value)}
                                                            />
                                                        ))}
                                                    </div>
                                                </motion.div>
                                            )}
                                            </AnimatePresence>
                                        </motion.div>
                                     )}
                                     {template === 'aniversario' && (
                                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="p-6 border border-gray-700 rounded-xl space-y-6 bg-gray-800/50">
                                            <h3 className='text-xl font-semibold text-white'>Personalizar Festa</h3>
                                            <div className="space-y-4">
                                                <div>
                                                    <label className="flex items-center gap-3 cursor-pointer">
                                                        <input type="checkbox" checked={includeAge} onChange={(e) => setIncludeAge(e.target.checked)} className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-yellow-400 focus:ring-yellow-500" />
                                                        <span className="text-gray-300">Incluir idade na foto</span>
                                                    </label>
                                                    <AnimatePresence>
                                                        {includeAge && (
                                                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-2">
                                                                <input
                                                                    type="number"
                                                                    value={birthdayAge}
                                                                    onChange={(e) => setBirthdayAge(e.target.value)}
                                                                    placeholder="Ex: 30"
                                                                    className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
                                                                />
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                                <div>
                                                    <label className="flex items-center gap-3 cursor-pointer">
                                                        <input type="checkbox" checked={includeDate} onChange={(e) => setIncludeDate(e.target.checked)} className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-yellow-400 focus:ring-yellow-500" />
                                                        <span className="text-gray-300">Incluir data de aniversário na foto</span>
                                                    </label>
                                                    <AnimatePresence>
                                                        {includeDate && (
                                                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-2">
                                                                <input
                                                                    type="date"
                                                                    value={birthdayDate}
                                                                    onChange={(e) => setBirthdayDate(e.target.value)}
                                                                    className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 [color-scheme:dark]"
                                                                />
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </div>
                                        </motion.div>
                                     )}
                                     {template === 'starTrek' && (
                                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="p-6 border border-gray-700 rounded-xl space-y-6 bg-gray-800/50">
                                            <h3 className='text-xl font-semibold text-white'>Personalizar Jornada</h3>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-3">Época</label>
                                                <div className="flex flex-wrap gap-3">
                                                    <RadioPill name="trek-era" value="The Original Series" label="The Original Series" checked={starTrekEra === 'The Original Series'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="The Next Generation" label="The Next Generation" checked={starTrekEra === 'The Next Generation'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Deep Space Nine" label="Deep Space Nine" checked={starTrekEra === 'Deep Space Nine'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Voyager" label="Voyager" checked={starTrekEra === 'Voyager'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Enterprise" label="Enterprise" checked={starTrekEra === 'Enterprise'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Discovery" label="Discovery" checked={starTrekEra === 'Discovery'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Strange New Worlds" label="Strange New Worlds" checked={starTrekEra === 'Strange New Worlds'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Picard" label="Picard" checked={starTrekEra === 'Picard'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Cinema Série Original" label="Cinema Série Original" checked={starTrekEra === 'Cinema Série Original'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Cinema Next Generation" label="Cinema Next Generation" checked={starTrekEra === 'Cinema Next Generation'} onChange={e => setStarTrekEra(e.target.value)} />
                                                    <RadioPill name="trek-era" value="Cinema Kelvin Timeline" label="Cinema Kelvin Timeline" checked={starTrekEra === 'Cinema Kelvin Timeline'} onChange={e => setStarTrekEra(e.target.value)} />
                                                </div>
                                            </div>
                                             <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-3">Localização</label>
                                                <div className="flex flex-wrap gap-3">
                                                    {STAR_TREK_LOCATIONS.map(loc => (
                                                        <RadioPill 
                                                            key={loc.id}
                                                            name="trek-location" 
                                                            value={loc.id}
                                                            label={loc.id}
                                                            checked={starTrekLocation === loc.id} 
                                                            onChange={e => setStarTrekLocation(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-3">Estilo da Imagem</label>
                                                <div className="flex flex-wrap gap-3">
                                                    {STAR_TREK_STYLES.map(style => (
                                                        <RadioPill 
                                                            key={style.id}
                                                            name="trek-style" 
                                                            value={style.id}
                                                            label={style.id}
                                                            checked={starTrekStyle === style.id} 
                                                            onChange={e => setStarTrekStyle(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-3">Cargo / Divisão</label>
                                                <div className="flex flex-wrap gap-3">
                                                    {(STAR_TREK_ROLES_BY_ERA[starTrekEra] || []).map(role => (
                                                        <RadioPill 
                                                            key={role}
                                                            name="trek-role" 
                                                            value={role}
                                                            label={role}
                                                            checked={starTrekRole === role} 
                                                            onChange={e => setStarTrekRole(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-400 mb-3">Acessório</label>
                                                <div className="flex flex-wrap gap-3">
                                                    {(STAR_TREK_PROPS_BY_ERA[starTrekEra] || []).map(prop => (
                                                        <RadioPill 
                                                            key={prop}
                                                            name="trek-prop" 
                                                            value={prop}
                                                            label={prop}
                                                            checked={starTrekProp === prop} 
                                                            onChange={e => setStarTrekProp(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                     )}
                                     {template === 'headshots' && (
                                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="p-4 border border-gray-700 rounded-xl bg-gray-800/50">
                                            <h3 className='text-xl font-semibold text-white mb-2 px-2'>Personalizar Headshot</h3>
                                            
                                            <CollapsibleSection title="Expressão Facial" defaultOpen={true}>
                                                <div className="flex flex-wrap gap-3">
                                                    <RadioPill name="expression" value="Friendly Smile" label="Sorriso Amigável" checked={headshotExpression === 'Friendly Smile'} onChange={e => setHeadshotExpression(e.target.value)} />
                                                    <RadioPill name="expression" value="Confident Look" label="Olhar Confiante" checked={headshotExpression === 'Confident Look'} onChange={e => setHeadshotExpression(e.target.value)} />
                                                    <RadioPill name="expression" value="Thoughtful Gaze" label="Olhar Pensativo" checked={headshotExpression === 'Thoughtful Gaze'} onChange={e => setHeadshotExpression(e.target.value)} />
                                                </div>
                                            </CollapsibleSection>
                                            
                                            <CollapsibleSection title="Pose" defaultOpen={true}>
                                                <div className="flex flex-wrap gap-3">
                                                    <RadioPill name="pose" value="Forward" label="De Frente" checked={headshotPose === 'Forward'} onChange={e => setHeadshotPose(e.target.value)} />
                                                    <RadioPill name="pose" value="Angle" label="Ligeiro Ângulo" checked={headshotPose === 'Angle'} onChange={e => setHeadshotPose(e.target.value)} />
                                                </div>
                                            </CollapsibleSection>

                                            <CollapsibleSection title="Estilo de Iluminação" defaultOpen={true}>
                                                <div className="flex flex-wrap gap-3">
                                                    {templates.headshots.styles?.map(style => (
                                                        <RadioPill 
                                                            key={style}
                                                            name="lighting" 
                                                            value={style}
                                                            label={style}
                                                            checked={headshotLighting === style} 
                                                            onChange={e => setHeadshotLighting(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </CollapsibleSection>
                                            
                                            <CollapsibleSection title="Fundo Temático">
                                                <div className="flex flex-wrap gap-3">
                                                    {THEMATIC_BACKGROUNDS.map(bg => (
                                                        <RadioPill 
                                                            key={bg.id}
                                                            name="background" 
                                                            value={bg.id}
                                                            label={bg.label}
                                                            checked={thematicBackground === bg.id} 
                                                            onChange={e => setThematicBackground(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </CollapsibleSection>

                                            <AnimatePresence>
                                            {thematicBackground === 'studio' && (
                                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                                    <CollapsibleSection title="Cor do Fundo do Estúdio" defaultOpen={true}>
                                                        <div className="flex flex-wrap gap-3">
                                                            {THEMATIC_BACKGROUNDS.find(bg => bg.id === 'studio')?.colors?.map(color => (
                                                                <RadioPill
                                                                    key={color.name}
                                                                    name="studio-color"
                                                                    value={color.name}
                                                                    label={color.name}
                                                                    checked={studioBackgroundColor === color.name}
                                                                    onChange={e => setStudioBackgroundColor(e.target.value)}
                                                                />
                                                            ))}
                                                        </div>
                                                    </CollapsibleSection>
                                                </motion.div>
                                            )}
                                            </AnimatePresence>

                                            <CollapsibleSection title="Otimizar para Plataforma">
                                                <div className="flex flex-wrap gap-3">
                                                    {HEADSHOT_PLATFORMS.map(platform => (
                                                        <RadioPill
                                                            key={platform.id}
                                                            name="platform"
                                                            value={platform.id}
                                                            label={platform.label}
                                                            checked={headshotPlatform === platform.id}
                                                            onChange={e => setHeadshotPlatform(e.target.value)}
                                                        />
                                                    ))}
                                                </div>
                                            </CollapsibleSection>
                                         </motion.div>
                                     )}
                                     {template === 'perfectProfilePic' && (
                                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} transition={{ duration: 0.3 }} className="p-4 border border-gray-700 rounded-xl bg-gray-800/50">
                                            <h3 className='text-xl font-semibold text-white mb-2 px-2'>Personalizar Foto de Perfil</h3>
                                            
                                            <CollapsibleSection title="Estilo de Iluminação" defaultOpen={true}>
                                                <div className="flex flex-wrap gap-3">
                                                    {templates.perfectProfilePic.styles?.map(style => (
                                                        <RadioPill 
                                                            key={style}
                                                            name="lighting" 
                                                            value={style}
                                                            label={style}
                                                            checked={profilePicLighting === style} 
                                                            onChange={e => setProfilePicLighting(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </CollapsibleSection>

                                            <CollapsibleSection title="Fundo Temático" defaultOpen={true}>
                                                <div className="flex flex-wrap gap-3">
                                                    {templates.perfectProfilePic.backgrounds?.map(bg => (
                                                        <RadioPill 
                                                            key={bg.id}
                                                            name="background" 
                                                            value={bg.id}
                                                            label={bg.label}
                                                            checked={thematicBackground === bg.id} 
                                                            onChange={e => setThematicBackground(e.target.value)} 
                                                        />
                                                    ))}
                                                </div>
                                            </CollapsibleSection>

                                            <AnimatePresence>
                                            {thematicBackground === 'studio' && (
                                                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                                                    <CollapsibleSection title="Cor do Fundo do Estúdio" defaultOpen={true}>
                                                        <div className="flex flex-wrap gap-3">
                                                            {THEMATIC_BACKGROUNDS.find(bg => bg.id === 'studio')?.colors?.map(color => (
                                                                <RadioPill
                                                                    key={color.name}
                                                                    name="studio-color"
                                                                    value={color.name}
                                                                    label={color.name}
                                                                    checked={studioBackgroundColor === color.name}
                                                                    onChange={e => setStudioBackgroundColor(e.target.value)}
                                                                />
                                                            ))}
                                                        </div>
                                                    </CollapsibleSection>
                                                </motion.div>
                                            )}
                                            </AnimatePresence>
                                        </motion.div>
                                     )}
                                     {/* ... Other template options ... */}

                                </div>
                            </div>

                            <div className="mt-12 text-center">
                                 <Button onClick={handleGenerateClick} disabled={!uploadedImage || !template || isLoading || isUploading || isSettingUp || (template === 'corporatePortraits' && (!corporateGender || selectedCorporatePortraits.length === 0))} primary className="text-lg px-12 py-4">
                                    <div className="flex items-center gap-3">
                                        {isLoading || isSettingUp ? (
                                            <><div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-black"></div>{isSettingUp ? "A preparar o palco..." : `A gerar... (${Math.round(progress)}%)`}</>
                                        ) : (
                                            <><IconSparkles />Gerar Fotos</>
                                        )}
                                    </div>
                                 </Button>
                            </div>
                        </div>

                        {/* Results Section */}
                        <div ref={resultsRef}>
                             {(isLoading || generatedImages.length > 0) && (
                                <div className="mt-16">
                                    <h2 className="text-3xl font-bold text-white mb-8 text-center">As Suas Fotos Geradas</h2>
                                    {isLoading && (
                                        <div className="w-full max-w-4xl mx-auto mb-8 text-center">
                                            <div className="bg-gray-800 rounded-full h-3 overflow-hidden shadow-md">
                                                <motion.div className="bg-yellow-400 h-3 rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
                                            </div>
                                            <p className="text-gray-400 mt-4 text-sm">Por favor, mantenha esta janela aberta enquanto as suas fotos estão a ser geradas.</p>
                                        </div>
                                    )}
                                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-8">
                                        {generatedImages.map((img, index) => {
                                            if (!template) return null;
                                            
                                            const activeTemplate = templates[template];
                                            const isPolaroid = activeTemplate?.isPolaroid ?? false;
                                            const showLabel = !['headshots', 'eightiesMall', 'styleLookbook', 'figurines', 'aniversario', 'perfectProfilePic'].includes(template);
                                            
                                            switch (img.status) {
                                                case 'success':
                                                    return <PhotoDisplay key={`${img.id}-${index}-success`} era={img.id} imageUrl={img.previewUrl || img.imageUrl!} onDownload={handleDownloadRequest} onRegenerate={() => regenerateImageAtIndex(index)} onEdit={() => openPostProcessingModal(img.imageUrl!, img.id)} isPolaroid={isPolaroid} index={index} showLabel={showLabel} />;
                                                case 'failed':
                                                    return <ErrorCard key={`${img.id}-${index}-failed`} era={img.id} isPolaroid={isPolaroid} onRegenerate={() => regenerateImageAtIndex(index)} showLabel={showLabel} />;
                                                default:
                                                    return <LoadingCard key={`${img.id}-${index}-pending`} era={img.id} isPolaroid={isPolaroid} showLabel={showLabel} />;
                                            }
                                        })}
                                    </div>
                                    <p className="text-center text-xs text-gray-600 mt-8">Made with Gemini</p>
                                </div>
                            )}
                            {!isLoading && generatedImages.length > 0 && (
                                <div className="text-center mt-16 mb-12 flex justify-center gap-6">
                                    <Button onClick={handleStartOver}>Começar de Novo</Button>
                                    <div className="relative" ref={albumMenuRef}>
                                        <Button primary disabled={isDownloadingAlbum} onClick={() => setIsAlbumMenuOpen(!isAlbumMenuOpen)}>
                                            {isDownloadingAlbum ? (
                                                <div className="flex items-center justify-center gap-2"><div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-black"></div><span>A preparar...</span></div>
                                            ) : (
                                                <div className="flex items-center gap-2"><IconDownload /><span>Baixar Álbum</span></div>
                                            )}
                                        </Button>
                                        {isAlbumMenuOpen && !isDownloadingAlbum && (
                                            <motion.div initial={{ opacity: 0, scale: 0.95, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.1 }} className="absolute bottom-full mb-3 left-1/2 -translate-x-1/2 z-20">
                                            <div className="bg-black/80 backdrop-blur-lg rounded-xl text-white text-sm flex flex-col items-start p-1 shadow-2xl w-48 border border-gray-700">
                                                <button onClick={() => { handleAlbumDownloadRequest('1:1'); setIsAlbumMenuOpen(false); }} className="w-full text-left px-4 py-2 hover:bg-yellow-400/20 rounded-lg transition-colors">Quadrado (1:1)</button>
                                                <button onClick={() => { handleAlbumDownloadRequest('9:16'); setIsAlbumMenuOpen(false); }} className="w-full text-left px-4 py-2 hover:bg-yellow-400/20 rounded-lg transition-colors">Retrato (9:16)</button>
                                            </div>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
};

export default App;