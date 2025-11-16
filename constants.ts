import { Templates, ThematicBackground } from './types';

export const STAR_TREK_LOCATIONS = [
    { id: 'Ponte de Comando', base: 'on the bridge of a Federation starship, looking out the main viewscreen' },
    { id: 'Sala do Teletransporte', base: 'standing on a transporter pad during a dramatic energy swirl effect' },
    { id: 'Engenharia', base: 'in the main engineering room, with the warp core glowing in the background' },
    { id: 'Enfermaria', base: 'in the brightly lit Sickbay, surrounded by advanced medical equipment and biobeds' },
    { id: 'Holodeck', base: 'inside a holodeck, with the grid pattern visible on a partially formed wall' },
    { id: 'Ten Forward', base: 'relaxing in the Ten Forward lounge, with the vast starfield visible through large observation windows' },
    { id: 'Planeta Alienígena', base: 'on the surface of a strange alien planet with two moons in the sky' },
    { id: 'Selva Alienígena', base: 'exploring a dense, bioluminescent alien jungle, with strange and colorful flora all around' },
    { id: 'Retrato da Frota', base: 'posing for an official Starfleet portrait with a neutral, futuristic backdrop' },
];

export const STAR_TREK_STYLES = [
    { id: 'Poster Cinematográfico', prompt: 'The image should be styled as a cinematic movie poster with dramatic lighting, enhanced colors, and epic, textured details.' },
    { id: 'Retrato de Comando', prompt: 'A classic, formal command portrait with perfect uniform, against a backdrop of the starship bridge or a control panel.' },
    { id: 'Anos 60 Vintage', prompt: 'The image has a retro 1960s aesthetic, with saturated colors, film grain, and the distinct visual style of the original series.' },
    { id: 'Futurista Neon', prompt: 'A futuristic neon style, with vibrant colored backlights, lens flare, and glowing effects, reminiscent of contemporary sci-fi.' },
    { id: 'Quadrinhos/Arte Digital', prompt: 'Styled as a comic book or digital painting, with bold outlines and a stylized, artistic look.' },
    { id: 'Preto e Branco Dramático', prompt: 'A dramatic, high-contrast black and white photo, focusing on expression and classic poses.' },
    { id: 'Holográfico/Scanner Estelar', prompt: 'The person appears as a translucent hologram or seen through a scanner, with visible grid lines and digital artifacts.' },
];

export const HEADSHOT_PLATFORMS = [
    { id: 'default', label: 'Padrão (1:1)', ratio: '1:1' },
    { id: 'linkedin', label: 'LinkedIn (1:1)', ratio: '1:1' },
    { id: 'instagram_post', label: 'Instagram Post (4:5)', ratio: '4:5' },
    { id: 'instagram_story', label: 'Instagram Story (9:16)', ratio: '9:16' },
    { id: 'facebook', label: 'Facebook (1:1)', ratio: '1:1' },
    { id: 'whatsapp', label: 'WhatsApp (1:1)', ratio: '1:1' },
];

export const THEMATIC_BACKGROUNDS: ThematicBackground[] = [
    { id: 'default', label: 'Padrão do Estilo', prompt: '' },
    { 
        id: 'studio', 
        label: 'Estúdio Profissional', 
        prompt: 'a clean, professional, out-of-focus studio background in a {{color}} color.',
        colors: [
            { name: 'Cinza Claro', promptValue: 'light gray' },
            { name: 'Bege', promptValue: 'beige' },
            { name: 'Branco Suave', promptValue: 'soft white' },
        ]
    },
    { id: 'office', label: 'Escritório Moderno', prompt: 'a modern, bright office or coworking space in the background, subtly out of focus, with plants and good lighting.' },
    { id: 'urban_night', label: 'Urbano Noturno', prompt: 'a stylish urban city scene at night, with the vibrant glow of neon signs and beautiful bokeh from city lights creating a colorful, moody backdrop.' },
    { id: 'minimal_nature', label: 'Natureza Minimalista', prompt: 'a minimalist natural setting, like in front of a large, soft green leaf, a calm beach with a clear sky, or a simple field with soft backlighting.' },
    { id: 'bookshelf', label: 'Biblioteca/Estante', prompt: 'a cozy, out-of-focus library or bookshelf background, giving a scholarly and warm feel.' },
    { id: 'textured_wall', label: 'Parede Texturizada', prompt: 'a textured wall background (like exposed brick, concrete, or wood panels) with soft, side lighting.' },
    { id: 'gradient', label: 'Abstrato Gradiente', prompt: 'a modern and clean abstract background with a soft, beautiful gradient of two or three complementary colors.' },
];

export const templates: Templates = {
    corporatePortraits: {
        name: "Retratos Corporativos",
        description: "Crie retratos corporativos profissionais e sofisticados.",
        icon: '👔',
        isPolaroid: false,
        prompts: [
            { 
                id: 'Elegante Escritório', 
                base: {
                    male: 'A professional corporate portrait of a man standing in an elegant office space with a wooden wall and illuminated shelves in the background, decorated with golden chess pieces, plants, and ornaments. He has neatly styled hair, a professional and clean appearance, without glasses. He is wearing a well-fitted dark navy blue suit with a crisp white shirt. On one wrist, a gold luxury watch. One hand rests naturally on the back of an ornate black leather chair with golden carved details, with no rings on the fingers. The other hand is casually tucked into his pocket. The expression is serious, calm, and professional, conveying confidence and sophistication. The lighting is warm and balanced, enhancing the textures of the suit, the shine of the watch, and the elegant wood tones of the background. Captured in ultra-high resolution, hyper-realistic, with sharp details in the style of an executive magazine portrait.',
                    female: 'A professional corporate portrait of a woman standing in an elegant office space with a wooden wall and illuminated shelves in the background, decorated with golden chess pieces, plants, and ornaments. She has neatly styled hair, a professional and clean appearance, without glasses. She is wearing a well-fitted dark navy blue pantsuit or a blazer with a skirt, paired with an elegant silk blouse. On one wrist, a classic gold watch, complemented by subtle earrings. One hand rests gracefully on the back of an ornate black leather chair with golden carved details. The other hand is relaxed at her side. The expression is calm, confident, and professional, conveying sophistication. The lighting is warm and balanced, enhancing the textures of the clothing, the shine of the watch, and the elegant wood tones of the background. Captured in ultra-high resolution, hyper-realistic, with sharp details in the style of an executive magazine portrait.'
                }
            },
            { 
                id: 'Executivo de Terno Bege', 
                base: {
                    male: 'Professional studio portrait of a man standing against a plain gray background, captured in an elegant and confident pose. He has neatly styled hair, a professional and clean appearance, without glasses. He is wearing a tailored beige/khaki suit jacket, optionally with a matching vest, over a light-colored shirt in neutral tones, creating a sophisticated, modern, and stylish look. On one wrist, a luxury silver rectangular wristwatch, combined with a subtle leather bracelet. Hands are positioned naturally, for example with one hand gently holding the other wrist near the chest in a confident, composed gesture. The expression is serious, professional, and charismatic, conveying authority and elegance. Studio lighting is soft and balanced, enhancing textures of the suit, the watch, and facial details, while keeping the background clean and minimal. Editorial executive magazine style, ultra-high resolution, hyper-realistic, sharp details.',
                    female: 'Professional studio portrait of a woman standing against a plain gray background, captured in a poised and confident pose. She has elegantly styled hair, a professional and clean appearance, without glasses. She is wearing a tailored beige blazer over a sophisticated white or cream-colored blouse, paired with matching trousers or a pencil skirt, creating a modern and stylish look. On one wrist, an elegant silver watch and a minimalist bracelet. Hands are positioned naturally, perhaps one resting over the other or one lightly on her hip, in a composed gesture. The expression is professional and charismatic, conveying authority and elegance. Studio lighting is soft and balanced, enhancing textures of the suit, the watch, and facial details, while keeping the background clean and minimal. Editorial executive magazine style, ultra-high resolution, hyper-realistic, sharp details.'
                }
            },
            { 
                id: 'Estilo Corporativo (Poltrona)', 
                base: {
                    male: 'Professional studio portrait of a man sitting comfortably in a modern dark blue velvet armchair against a plain dark background. He has neatly styled hair, a professional and clean appearance, no glasses. He is wearing a tailored beige blazer over a white fitted t-shirt, paired with black trousers for a stylish smart-casual look. On the left wrist, a sleek black smartwatch. He is holding a tablet (Apple iPad) in one hand and a digital stylus pen in the other, posed naturally as if in the middle of creative or professional work. Legs crossed in a relaxed yet confident posture. Expression friendly and approachable, with a natural smile that conveys charisma and professionalism. Studio lighting soft and balanced, enhancing facial details, the texture of the blazer, and the modern elegance of the scene. Editorial corporate-lifestyle photography style, ultra-high resolution, hyper-realistic, sharp details.',
                    female: 'Professional studio portrait of a woman sitting comfortably in a modern dark blue velvet armchair against a plain dark background. She has elegantly styled hair, a professional and clean appearance, no glasses. She is wearing a chic beige blazer over a simple, elegant black dress or a black top with tailored trousers for a stylish smart-casual look. On one wrist, a stylish smartwatch with a metallic band. She is holding a tablet (Apple iPad) in one hand and a digital stylus pen in the other, posed naturally as if in the middle of creative or professional work. Legs elegantly crossed in a relaxed yet confident posture. Expression friendly and approachable, with a natural smile that conveys charisma and professionalism. Studio lighting soft and balanced, enhancing facial details, the texture of the blazer, and the modern elegance of the scene. Editorial corporate-lifestyle photography style, ultra-high resolution, hyper-realistic, sharp details.'
                }
            },
            { 
                id: 'Líder Executivo na Poltrona', 
                base: {
                    male: 'A hyper-realistic image of a man sitting in a dark gray velvet armchair, in an elegant corporate environment with a noble wood background. He is wearing a modern, well-fitted black suit with a closed black shirt, conveying power and sophistication. The lighting is soft and warm studio lighting. He has a confident expression and a direct gaze, comfortably resting in the armchair, with one hand on his chin in a reflective and imposing pose. Details: a silver watch on the left wrist and black dress shoes. There is a glass side table nearby. The scene should have a professional, refined, and cinematic atmosphere. Photographic style: contemporary executive portraits, 8K, impeccable realism, soft studio light, focus on the face and fabric textures.',
                    female: 'A hyper-realistic image of a woman sitting in a dark gray velvet armchair, in an elegant corporate environment with a noble wood background. She is wearing a modern, well-fitted black power suit (blazer and trousers) or a sophisticated black sheath dress with a blazer, conveying power and elegance. The lighting is soft and warm studio lighting. She has a confident expression and a direct gaze, comfortably resting in the armchair, with one hand on her chin in a reflective and imposing pose. Details: an elegant silver watch on one wrist and classic heels. There is a glass side table nearby. The scene should have a professional, refined, and cinematic atmosphere. Photographic style: contemporary executive portraits, 8K, impeccable realism, soft studio light, focus on the face and fabric textures.'
                }
            },
            { 
                id: 'Executivo Urbano (Preto)', 
                base: {
                    male: 'A hyper-realistic image of a man walking on a modern corporate street, surrounded by tall glass and metal buildings, with a sophisticated and urban style. He is wearing an elegant black overcoat, a black shirt, and black dress pants, conveying elegance and confidence. He is holding a cell phone in one hand, looking at the screen with a serious and focused expression, and carrying a black executive briefcase in the other. He is wearing dark sunglasses and has neatly styled hair and a professional, clean appearance. The lighting is soft and natural, typical of an overcast day or late afternoon, with cool tones and subtle contrasts that enhance the professional and cinematic mood. The photograph should have sharp focus, a slightly blurred background, 8K studio quality, and the aesthetic of a fashion editorial (Tom Ford, GQ Style, Forbes Executive Edition).',
                    female: 'A hyper-realistic image of a woman walking on a modern corporate street, surrounded by tall glass and metal buildings, with a sophisticated and urban style. She is wearing an elegant black trench coat or a structured wool overcoat, over a sophisticated black ensemble, conveying elegance and confidence. She is holding a cell phone in one hand, looking at the screen with a serious and focused expression, and carrying a high-end black leather tote or a structured handbag in the other. She is wearing chic dark sunglasses and has a polished hairstyle and a professional, clean appearance. The lighting is soft and natural, typical of an overcast day or late afternoon, with cool tones and subtle contrasts that enhance the professional and cinematic mood. The photograph should have sharp focus, a slightly blurred background, 8K studio quality, and the aesthetic of a fashion editorial (Vogue Business, Elle, Forbes Women).'
                }
            },
            { 
                id: 'Líder Estratégico (Mesa)', 
                base: {
                    male: 'A hyper-realistic image of a man sitting at a dark wood office desk in a modern corporate environment with a slightly blurred background and soft ambient light, conveying authority and confidence. He is wearing an elegant black velvet suit with a white shirt partially open at the collar, displaying a sophisticated and natural leadership look. He holds his hands together in a triangular shape in front of his face, in a pose of concentration and power, looking directly at the camera with a firm and strategic expression. On the desk, there is an open laptop (MacBook), a white coffee cup on a saucer, and a notebook with a pen. On his wrist, he wears an elegant silver watch. The lighting is warm and balanced, highlighting the face and creating subtle shadows that enhance the expression. The photograph must have 8K quality, sharp fabric and skin textures, cinematic depth of field, and an editorial corporate portrait style inspired by magazines like Forbes, GQ Business, and The CEO Magazine.',
                    female: 'A hyper-realistic image of a woman sitting at a dark wood office desk in a modern corporate environment with a slightly blurred background and soft ambient light, conveying authority and confidence. She is wearing an elegant black blazer (perhaps velvet or a textured fabric) over a silk camisole, paired with dark trousers, displaying a sophisticated and natural leadership look. She holds her hands together in a triangular shape in front of her face, in a pose of concentration and power, looking directly at the camera with a firm and strategic expression. On the desk, there is an open laptop (MacBook), a white coffee cup on a saucer, and a notebook with a pen. On her wrist, she wears an elegant silver watch and delicate bracelets. The lighting is warm and balanced, highlighting the face and creating subtle shadows that enhance the expression. The photograph must have 8K quality, sharp fabric and skin textures, cinematic depth of field, and an editorial corporate portrait style inspired by magazines like Forbes, and The CEO Magazine.'
                }
            },
            { 
                id: 'Mentor Estratégico (Estante)', 
                base: {
                    male: 'A hyper-realistic image of a man standing, leaning with both hands on a wooden desk, in an elegant and contemporary office environment. The background features a bookshelf illuminated by warm yellow LED lights, containing books, sculptures, and metallic decorative objects. He is wearing a well-cut gray-blue blazer over a minimalist black shirt or t-shirt, and dark trousers with a belt. He wears a silver watch and a discreet bracelet, conveying authority, focus, and confidence. On the desk is an open MacBook laptop, and the setting conveys a mood of strategic leadership and modern professionalism. The lighting should be soft and warm, highlighting the face and creating contrast with the wooden background. The framing is a medium shot, capturing the firm posture and serious, decisive expression, in the style of a businessman, mentor, or business strategist. The photograph should have 8K quality, realistic fabric and wood textures, with sharp depth of field and a premium corporate editorial aesthetic inspired by LinkedIn Influencers and Forbes Business Portraits.',
                    female: 'A hyper-realistic image of a woman standing, leaning with both hands on a wooden desk, in an elegant and contemporary office environment. The background features a bookshelf illuminated by warm yellow LED lights, containing books, sculptures, and metallic decorative objects. She is wearing a well-cut gray-blue blazer over a minimalist black silk blouse, and dark trousers. She wears a silver watch and delicate jewelry, conveying authority, focus, and confidence. On the desk is an open MacBook laptop, and the setting conveys a mood of strategic leadership and modern professionalism. The lighting should be soft and warm, highlighting the face and creating contrast with the wooden background. The framing is a medium shot, capturing the firm posture and a serious, decisive expression, in the style of a businesswoman, mentor, or business strategist. The photograph should have 8K quality, realistic fabric and wood textures, with sharp depth of field and a premium corporate editorial aesthetic inspired by LinkedIn Influencers and Forbes Business Portraits.'
                }
            },
            { 
                id: 'Executivo Casual Chic', 
                base: {
                    male: 'Create a hyper-realistic image of a man with the same face, hair, and skin tone as the reference photo, without altering his features or expression. He is sitting relaxed in a modern metal chair, with one leg crossed over the other, and a confident, friendly smile. He is wearing a lightly fitted light-colored dress shirt (gray or light blue), with dark tailored trousers and a black blazer hanging on the back of the chair, conveying a sophisticated, casual, and elegant look. On his wrist, he wears a classic dark leather watch, completing the contemporary professional style. The setting is a minimalist office with a polished concrete wall, a tall green plant in a black pot, and a black floor lamp lit beside it, creating a warm and modern environment. On the side table, there is a black chess horse ornament and a small decorative plant, symbolizing strategy and balance. The lighting is soft and directed, focusing on the face with warm ambient light from the lamp, highlighting the textures of the scenery and clothing. The image style should be natural corporate editorial, with 8K quality, realistic skin texture, slight depth of field, and an aesthetic inspired by LinkedIn Portraits and GQ Lifestyle Business.',
                    female: 'Create a hyper-realistic image of a woman with the same face, hair, and skin tone as the reference photo, without altering her features or expression. She is sitting relaxed in a modern metal chair, with her legs elegantly crossed, and a confident, friendly smile. She is wearing a light-colored silk blouse (gray or off-white) with modern-cut dark tailored trousers, and a black blazer hanging on the back of the chair, conveying a sophisticated, casual, and elegant look. On her wrist, she wears an elegant watch and fine gold bracelets, completing the contemporary professional style. The setting is a minimalist office with a polished concrete wall, a tall green plant in a black pot, and a black floor lamp lit beside it, creating a warm and modern environment. On the side table, there is a black chess horse ornament and a small decorative plant, symbolizing strategy and balance. The lighting is soft and directed, focusing on the face with warm ambient light from the lamp, highlighting the textures of the scenery and clothing. The image style should be natural corporate editorial, with 8K quality, realistic skin texture, slight depth of field, and an aesthetic inspired by LinkedIn Portraits and Vogue Business.'
                }
            },
            { 
                id: 'Retrato P&B Dramático', 
                base: {
                    male: 'Create a hyper-realistic black and white image of a man with the same face, hair, and skin tone as the reference photo, without altering his features, face shape, or expression. He is reclining casually on a dark sofa, with a confident gaze and a slightly introspective expression. He is wearing a tailored black blazer with visible texture, a white shirt partially open at the collar, and black dress pants. The lighting should be dramatic and soft, focusing on the face with subtle contrast in the shadows, highlighting the texture of the fabric and the contour of his hands. The background is neutral, with a slight wall texture, keeping the focus entirely on the portrait. The aesthetic should be reminiscent of editorial shoots from luxury men\'s magazines like GQ, Esquire, or Forbes Style. The composition should convey elegance, confidence, and magnetism, with a fine art black and white photography style. Technical details: 8K photographic quality, balanced studio lighting, minimalist and monochromatic background, realistic textures (skin, fabric, sofa), palette: shades of gray, black, and white, with soft contrast.',
                    female: 'Create a hyper-realistic black and white image of a woman with the same face, hair, and skin tone as the reference photo, without altering her features, face shape, or expression. She is reclining elegantly on a dark sofa, with a confident gaze and a slightly introspective expression. She is wearing a tailored black blazer with visible texture, over a silk or high-neck black top, and black dress pants. The lighting should be dramatic and soft, focusing on the face with subtle contrast in the shadows, highlighting the texture of the fabric and her graceful posture. The background is neutral, with a slight wall texture, keeping the focus entirely on the portrait. The aesthetic should be reminiscent of editorial shoots from luxury magazines like Vogue, Harper\'s Bazaar, or Forbes Style. The composition should convey elegance, power, and magnetism, with a fine art black and white photography style. Technical details: 8K photographic quality, balanced studio lighting, minimalist and monochromatic background, realistic textures (skin, fabric, sofa), palette: shades of gray, black, and white, with soft contrast.'
                }
            }
        ]
    },
    starTrek: {
        name: "Frota Estelar",
        description: "Crie o seu próprio álbum de fotos da Frota Estelar.",
        icon: '🖖',
        isPolaroid: false,
        prompts: [
            { id: 'Pose Heroica', base: 'standing heroically, looking determined and forward-thinking' },
            { id: 'No Comando', base: 'sitting in a command chair or at a console, focused and in control' },
            { id: 'Ação com Phaser', base: 'in a dynamic action pose, aiming a phaser with intensity' },
            { id: 'Análise com Tricorder', base: 'using a tricorder to scan an object or anomaly with curiosity' },
            { id: 'Saudação Vulcana', base: 'erguendo a mão para a icônica saudação Vulcana. O gesto é de importância crítica e deve ser preciso: a palma da mão virada para a frente. O polegar estendido para o lado. Os dedos indicador e médio ficam juntos, retos. Os dedos anelar e mindinho também ficam juntos, retos. Há uma separação nítida em forma de "V" entre o dedo médio e o anelar. A expressão deve ser serena e lógica, como a do Spock.' },
            { id: 'Momento Pensativo', base: 'looking thoughtfully out of a viewport or at a star chart' },
        ]
    },
    decades: {
        name: 'Viajante do Tempo',
        description: 'Veja-se através das décadas.',
        icon: '⏳',
        isPolaroid: false,
        prompts: [
            { id: 'Anos 50', base: 'A 1950s style portrait.' },
            { id: 'Anos 60', base: 'A 1960s style portrait.' },
            { id: 'Anos 70', base: 'A 1970s style portrait.' },
            { id: 'Anos 80', base: 'An 1980s style portrait.' },
            { id: 'Anos 90', base: 'A 1990s style portrait.' },
            { id: 'Anos 2000', base: 'A 2000s style portrait.' },
        ]
    },
    aniversario: {
        name: "Festa de Aniversário",
        description: "Celebre o seu dia especial com fotos.",
        icon: '🎂',
        isPolaroid: false,
        prompts: [
            { id: 'Com o Bolo', base: 'a person holding a beautiful birthday cake with lit candles.' },
            { id: 'Balões', base: 'a person surrounded by a large bunch of colorful, festive balloons.' },
            { id: 'Chapéu de Festa', base: 'a person wearing a fun party hat, smiling brightly at the camera.' },
            { id: 'Abrindo Presente', base: 'a person opening a gift with a look of genuine surprise and joy.' },
            { id: 'Chuva de Confete', base: 'a person in the middle of a vibrant confetti shower, laughing.' },
            { id: 'Fazendo um Pedido', base: 'a close-up of the person with their eyes closed, making a wish before blowing out birthday candles.' },
            { id: 'Brinde', base: 'a person raising a glass in a toast towards the camera, celebrating.' },
            { id: 'Dançando', base: 'a candid shot of the person dancing happily at their birthday party.' },
            { id: 'Retrato Elegante', base: 'an elegant portrait of the person against a sophisticated, festive background with bokeh lights.' },
        ]
    },
    styleLookbook: {
        name: "Lookbook de Estilo",
        description: "O seu ensaio de moda pessoal.",
        icon: '👗',
        isPolaroid: false,
        styles: [
            'Clássico / Casual', 'Streetwear', 'Vintage', 'Gótico', 'Preppy', 'Minimalista', 
            'Athleisure', 'Old Money / Luxo Discreto', 'Boêmio (Boho)', 'Business Casual', 
            'Grunge anos 90', 'Cocktail / Formal'
        ],
        prompts: [
            { id: 'Look 1', base: 'a full-body shot, standing' },
            { id: 'Look 2', base: 'a half-body shot, smiling' },
            { id: 'Look 3', base: 'a candid walking shot' },
            { id: 'Look 4', base: 'a shot showing off outfit details' },
            { id: 'Look 5', base: 'a seated pose' },
            { id: 'Look 6', base: 'a close-up shot focusing on accessories' },
        ]
    },
    eightiesMall: {
        name: "Sessão de Fotos anos 80",
        description: "Retratos dos anos 80 totalmente tubulares.",
        icon: '📼',
        isPolaroid: false,
        prompts: [
            { id: 'Sorrindo', base: 'a friendly, smiling pose' },
            { id: 'Pensativo', base: 'a thoughtful, looking away from the camera pose' },
            { id: 'Divertido', base: 'a fun, laughing pose' },
            { id: 'Sério', base: 'a serious, dramatic pose' },
            { id: 'Mão no Queixo', base: 'posing with their hand on their chin' },
            { id: 'Por Cima do Ombro', base: 'looking back over their shoulder' },
        ]
    },
    perfectProfilePic: {
        name: "Foto de Perfil Perfeita",
        description: "Crie a foto de perfil ideal para se destacar.",
        icon: '🖼️',
        isPolaroid: false,
        styles: [
            'Padrão', 'Chiaroscuro', 'Iluminação Rembrandt', 'Luz Suave'
        ],
        backgrounds: THEMATIC_BACKGROUNDS,
        prompts: [
            { id: 'Close-up Vibrante', base: 'A vibrant, friendly close-up portrait with a colorful, slightly out-of-focus background, perfect for social media.' },
            { id: 'Cândido e Natural', base: 'A candid, natural-light portrait, with the person laughing or smiling genuinely, taken outdoors in a park or cafe setting.' },
            { id: 'Estúdio Minimalista', base: 'A clean, minimalist studio portrait against a solid, neutral-colored background (like gray, beige, or a soft pastel), with soft, flattering lighting.' },
            { id: 'Preto e Branco Dramático', base: 'A dramatic, high-contrast black and white portrait that emphasizes facial features and expression, with deep shadows and bright highlights.' },
            { id: 'Hora Dourada ao Ar Livre', base: 'A beautiful outdoor portrait taken during the golden hour, with warm, glowing sunlight backlighting the person in a scenic, natural location.' },
            { id: 'Urbano Noturno com Neon', base: 'A stylish and modern urban portrait taken at night, with the vibrant glow of neon signs and city lights creating a colorful, moody background.' },
        ]
    },
    figurines: {
        name: 'Miniatura de Mim',
        description: 'As suas próprias figuras colecionáveis.',
        icon: '🧍‍♂️',
        isPolaroid: false,
        prompts: [
            { id: 'Bobblehead', base: 'A realistic bobblehead figure of the person with an oversized head, displayed on a polished wooden desk next to a computer keyboard.' },
            { id: 'Estatueta de Porcelana', base: 'A delicate souvenir porcelain figurine of the person, painted with glossy colors, sitting on a lace doily on a vintage dresser.' },
            { id: 'Figura de Ação Retro', base: 'A retro 1980s-style action figure of the person, complete with articulated joints and slightly worn paint, posed in a dynamic stance on a rocky diorama base.' },
            { id: 'Figura de Vinil', base: 'A stylized collectible vinyl art toy of the person with minimalist features, standing on a shelf filled with other similar toys.' },
            { id: 'Boneco de Pelúcia', base: 'A soft, cute plushy figure of the person with detailed fabric texture and stitching, sitting on a neatly made bed.' },
            { id: 'Arte Popular em Madeira', base: 'A hand-carved wooden folk art figure of the person, painted with rustic, charming details, standing on a simple wooden block on a craft fair table.' },
        ]
    },
    hairStyler: {
        name: 'Estilista de Cabelo',
        description: 'Experimente novos penteados e cores.',
        icon: '💇‍♀️',
        isPolaroid: false,
        prompts: [
            { id: 'Curto', base: 'a short hairstyle' },
            { id: 'Médio', base: 'a medium-length hairstyle' },
            { id: 'Longo', base: 'a long hairstyle' },
            { id: 'Liso', base: 'straight hair' },
            { id: 'Ondulado', base: 'wavy hair' },
            { id: 'Cacheado', base: 'curly hair' },
        ]
    },
    impossibleSelfies: {
        name: 'Fotos Impossíveis',
        description: 'Fotos que desafiam a realidade.',
        icon: '🚀',
        isPolaroid: false,
        prompts: [],
        categories: {
            'Personalidades Históricas': [
                { id: 'Xadrez com Einstein', base: 'A black and white 1920s style photograph of the person playing chess with Albert Einstein in his study, with chalkboards full of equations in the background.' },
                { id: 'Retrato por Da Vinci', base: 'The person posing for a portrait being painted by Leonardo da Vinci in his studio. The style should be reminiscent of the Mona Lisa.' },
                { id: 'Na sala com Churchill', base: 'In the war room with Winston Churchill during WWII, planning strategy over a large map table. The photo should have a dramatic, 1940s black and white documentary style.' },
                { id: 'Selfie com Cleópatra', base: 'A vibrant, cinematic photo of the person taking a selfie with Cleopatra on her royal barge on the Nile river, with pyramids in the background.' },
                { id: 'A maçã de Newton', base: 'The person helping a pensive Isaac Newton when an apple falls from a tree, capturing the moment of inspiration. The style should be like an 18th-century oil painting.' },
                { id: 'Discurso com Lincoln', base: 'Taking a selfie with Abraham Lincoln just moments before the Gettysburg Address in 1863. The photo is in a vintage sepia style.' },
            ],
            'Celebridades e Ícones Pop': [
                { id: 'No Palco com Queen', base: 'The person on stage, singing alongside Freddie Mercury with the band Queen at the Live Aid concert in 1985. The image should have the look of a 1980s concert photograph.' },
                { id: 'Dançando com Michael Jackson', base: 'Dancing with Michael Jackson in the "Thriller" music video, dressed as a zombie in a graveyard scene. The photo has a grainy, 80s music video look.' },
                { id: 'Com os Beatles', base: 'On Abbey Road with The Beatles, crossing the street in the iconic album cover photo. The style is a 1960s color photograph.' },
                { id: 'No set com Marilyn Monroe', base: 'On the set of "The Seven Year Itch" with Marilyn Monroe as her famous white dress blows up over a subway grate. The photo is a classic 1950s black and white still.' },
                { id: 'Com Muhammad Ali', base: 'In the boxing ring with Muhammad Ali, playfully sparring before a big fight. The photo is a grainy black and white sports photograph from the 1960s.' },
            ],
            'Personagens Ficcíonais e Fantasia': [
                { id: 'Montando um Dragão', base: 'A cinematic, epic fantasy scene of the person riding on the back of a majestic, flying dragon over a medieval castle.' },
                { id: 'Entrevista com Aliens', base: 'A surreal, cinematic scene of the person in a job interview, being interviewed by three classic Grey aliens in a minimalist, futuristic office onboard a spaceship.' },
                { id: 'Chá com o Pé Grande', base: 'A whimsical, color photograph of the person having a tea party on a picnic blanket in a dense forest with a friendly, curious Bigfoot (Sasquatch).' },
                { id: 'Fugindo de Godzilla', base: 'A dramatic action shot of the person running through the streets of Tokyo while Godzilla rampages in the background. The style is like a still from a classic monster movie.' },
                { id: 'Mordomo do Batman', base: 'The person, dressed as a butler, serving tea to Batman (in full costume) in the Batcave, with the Batmobile visible in the background.' },
                { id: 'Nadando com Nessie', base: 'A mysterious underwater photograph of the person swimming alongside the Loch Ness Monster in the murky waters of the lake.' },
            ],
            'Cenários Históricos Impossíveis': [
                { id: 'Gladiador no Coliseu', base: 'The person dressed as a Roman gladiator, standing in the middle of the Colosseum, ready for battle, with a cheering crowd in the background.' },
                { id: 'Queda do Muro de Berlim', base: 'A grainy, 1989 photograph of the person helping to break down the Berlin Wall with a hammer and chisel, with crowds celebrating in the background.' },
                { id: 'Construindo as Pirâmides', base: 'The person helping to build the Great Pyramids of Giza, working alongside ancient Egyptians under the hot desert sun. The photo looks like a realistic historical reconstruction.' },
                { id: 'Voo dos Irmãos Wright', base: 'Witnessing the first flight of the Wright brothers at Kitty Hawk in 1903, standing near the Wright Flyer. The photo is a vintage sepia tone.' },
                { id: 'Corte de Versalhes', base: 'Attending a lavish ball in the Hall of Mirrors at the Palace of Versailles, dressed in elaborate 18th-century French court attire with King Louis XIV.' },
                { id: 'Na Lua com Armstrong', base: 'A vintage 1969 photograph of the person standing on the surface of the Moon next to Neil Armstrong, with the Earth visible in the sky above.' },
            ],
            'Situações Absurdas e Surreais': [
                { id: 'Montando um T-Rex', base: 'The person riding a Tyrannosaurus Rex through a prehistoric jungle, holding on for dear life. A dynamic, action-packed scene.' },
                { id: 'Yeti Photobomb', base: 'A photorealistic yeti photobombs the picture, standing just behind the person and smiling awkwardly at the camera. The lighting and style should perfectly match the original photo.' },
                { id: 'Nugget Gigante', base: 'The person taking a huge bite out of a giant chicken nugget that is the size of a car. The scene is hyper-realistic and comedic.' },
                { id: 'Astronauta nos anos 20', base: 'An anachronistic, 1920s black and white photo of the person as an astronaut on the moon, but their spacesuit has a retro, steampunk design.' },
                { id: 'Surfando com Megalodon', base: 'A thrilling underwater shot of the person surfing on the back of a giant Megalodon shark in a crystal clear ocean.' },
                { id: 'Dentro de uma Xícara', base: 'The person is tiny, sitting inside a giant, steaming cup of cappuccino with latte art. The perspective makes them look like a toy.' },
            ],
            'Eventos Mundiais e Cultura Pop': [
                { id: 'Woodstock 1969', base: 'In the crowd at the Woodstock festival in 1969, covered in mud, with the stage visible in the background. The photo has a grainy, vintage 35mm film look.' },
                { id: 'Estreia de Star Wars', base: 'In line for the very first screening of Star Wars in 1977, with people in costume and a classic cinema marquee in the background. The photo has a faded 1970s color film aesthetic.' },
                { id: 'Studio 54', base: 'Dancing under the disco ball at the legendary Studio 54 in the late 1970s, surrounded by celebrities. The photo is a candid, flash-heavy shot.' },
                { id: 'Construção da Torre Eiffel', base: 'Working as a construction worker on the Eiffel Tower in Paris in 1888. The photo is a high-altitude, black and white image with the city sprawling below.' },
            ],
            'Brasileiros e Contexto Local': [
                { id: 'Voo com Santos Dumont', base: 'A vintage, sepia-toned photograph of the person standing proudly next to Santos Dumont and his 14-Bis aircraft just before its historic flight in Paris.' },
                { id: 'Pódio com Senna', base: 'The person on the winner\'s podium at the Monaco Grand Prix, celebrating with Ayrton Senna, both covered in champagne. The photo should feel like it was taken in the late 1980s.' },
                { id: 'Samba com Carmen Miranda', base: 'A vibrant, colorized photo from the 1940s of the person dancing samba with Carmen Miranda, who is wearing one of her iconic fruit hats, at a lively Brazilian casino.' },
                { id: 'Café com Machado de Assis', base: 'Having a coffee with writer Machado de Assis in a classic Rio de Janeiro café from the late 19th century. The photo looks like a restored daguerreotype.' },
                { id: 'Independência do Brasil', base: 'Standing next to Dom Pedro I on the banks of the Ipiranga River during the declaration of Brazil\'s independence in 1822. The scene is styled like a grand historical oil painting.' },
                { id: 'Maracanazo 1950', base: 'In the stands of the Maracanã stadium during the 1950 World Cup final (the "Maracanazo"), capturing the shocked silence of the crowd. The photo is a dramatic black and white image.' },
            ],
            'Momentos Históricos da Tecnologia': {
                'ERA 1: PIONEIROS E COMPUTAÇÃO CLÁSSICA (1940s-1970s)': [
                    { id: 'Programando com Ada Lovelace', base: 'A Victorian-era daguerreotype style photo of the person discussing algorithms with Ada Lovelace over diagrams of Charles Babbage\'s Analytical Engine, in a study filled with books and mechanical schematics.' },
                    { id: 'Escrevendo o Primeiro Algoritmo', base: 'An artistic, painterly image styled like an 1840s oil painting, showing the person looking over Ada Lovelace\'s shoulder as she writes the world\'s first computer algorithm, with the intricate gears of the Analytical Engine in the background.' },
                    { id: 'Máquina Diferencial de Babbage', base: 'A steampunk-style photograph of the person with Charles Babbage, proudly standing next to his massive, brass-and-steel Difference Engine in his Victorian workshop.' },
                    { id: 'Decifrando Enigma com Turing', base: 'A 1940s black and white photograph of the person at Bletchley Park, helping a focused Alan Turing decipher the Enigma code on a complex electromechanical machine.' },
                    { id: 'O Teste de Turing', base: 'A vintage 1950s color photograph of the person participating in the Turing Test, having a conversation with an unseen entity through a teletype machine, with Alan Turing observing thoughtfully in the background.' },
                    { id: 'Com Alan Turing e o ACE', base: 'A grainy, post-war photograph of the person working alongside Alan Turing on the Automatic Computing Engine (ACE), a room-sized early British computer filled with wires and vacuum tubes.' },
                    { id: 'Encontrando o Primeiro "Bug"', base: 'A candid 1940s photograph of the person with Grace Hopper, peering into the relays of the Harvard Mark II computer and finding the famous moth—the first actual computer "bug".' },
                    { id: 'Com o ENIAC', base: 'A 1946 black and white photograph of the person at the University of Pennsylvania, inside a massive room filled with the ENIAC, the first general-purpose electronic computer, surrounded by vacuum tubes and cables.' },
                    { id: 'Com as Programadoras do ENIAC', base: 'A historical photo of the person working with the original female programmers of the ENIAC (like Kay McNulty and Betty Jennings), plugging cables into the giant machine.' },
                    { id: 'Programando o UNIVAC I com Grace Hopper', base: 'A 1950s black and white corporate photo of the person programming the UNIVAC I computer alongside Grace Hopper, with reels of magnetic tape spinning in the background.' },
                    { id: 'Desenvolvendo o COBOL', base: 'A late 1950s photo of the person in a meeting with Grace Hopper and her team, developing the COBOL programming language on a large chalkboard.' },
                    { id: 'Conferência de Dartmouth (1956)', base: 'A black and white photograph of the person attending the 1956 Dartmouth Conference, sitting with pioneers like John McCarthy and Marvin Minsky as they coin the term "Artificial Intelligence".' },
                    { id: 'Sala de Servidores IBM/360', base: 'A 1960s corporate photo of the person in a pristine data center, standing by a classic IBM System/360 mainframe computer with its distinctive blue panels.' },
                    { id: 'Com o Primeiro Minicomputador (PDP-8)', base: 'A 1965 photograph of the person with Ken Olsen at Digital Equipment Corporation (DEC), standing next to the PDP-8, the first commercially successful minicomputer.' },
                    { id: 'Usando Cartões Perfurados', base: 'A vintage photo of the person operating a keypunch machine, creating punched cards for an IBM mainframe in a 1960s data processing center.' },
                    { id: 'A Primeira Mensagem da ARPANET', base: 'A 1969 black and white photo from a university computer lab, showing the person with Leonard Kleinrock and his team as they send the first message ("LO") over the ARPANET before the system crashed.' },
                    { id: 'Criando TCP/IP com Vint Cerf & Bob Kahn', base: 'A 1970s academic-style photo of the person with Vint Cerf and Bob Kahn, drawing network diagrams on a large chalkboard, designing the fundamental TCP/IP protocols of the internet.' },
                ],
                'ERA 2: REVOLUÇÃO DO PC E GARAGENS (1970s-1980s)': [
                    { id: 'Vendo a Primeira GUI no Xerox PARC', base: 'A 1970s lab photo of the person at Xerox PARC, looking amazed at the Xerox Alto computer screen, which is displaying the world\'s first graphical user interface (GUI) with windows, icons, and a mouse.' },
                    { id: 'Garagem da Apple com Jobs & Woz', base: 'A grainy, 1976 photograph of the person in a cluttered garage in Los Altos, helping Steve Jobs and Steve Wozniak assemble the first Apple I computers.' },
                    { id: 'Lançamento do Macintosh 1984', base: 'A dynamic photo from 1984 of the person in the audience, watching as a young Steve Jobs unveils the first Macintosh computer to a cheering crowd.' },
                    { id: 'Escrevendo BASIC com Gates & Allen', base: 'A 1975 photograph of the person in an Albuquerque motel room with a young Bill Gates and Paul Allen, surrounded by printouts and computer terminals, writing the first version of BASIC for the Altair.' },
                    { id: 'Criando Pong com Nolan Bushnell', base: 'A 1972 photo of the person with Nolan Bushnell at Atari, looking at the first Pong arcade cabinet.' },
                    { id: 'Fliperama Anos 80', base: 'A vibrant, neon-lit photo of the person in a crowded 1980s arcade, surrounded by classic games like Pac-Man and Donkey Kong.' },
                    { id: 'Com Richard Stallman no MIT', base: 'An early 1980s photo of the person in an MIT lab with Richard Stallman, discussing the principles of free software and the GNU project.' },
                    { id: 'Desenhando Mario com Miyamoto', base: 'A photo styled like a Japanese office in the early 1980s, with the person looking over Shigeru Miyamoto\'s shoulder as he sketches the first designs for Mario on graph paper.' },
                ],
                'ERA 3: INTERNET E WORLD WIDE WEB (1990s)': [
                    { id: 'Lançamento do Windows 95', base: 'A 1995 photo of the person at the massive Windows 95 launch event, with Bill Gates dancing on stage to the Rolling Stones\' "Start Me Up".' },
                    { id: 'Com o Primeiro Servidor Web de Tim Berners-Lee', base: 'A 1990 photo of the person with Tim Berners-Lee at CERN, standing next to the NeXT computer that served as the world\'s first web server, with a famous sticker on it saying "This machine is a server. DO NOT POWER IT DOWN!!".' },
                    { id: 'Criando o Navegador Mosaic', base: 'A 1993 university lab photo of the person with Marc Andreessen and the NCSA team, creating the Mosaic web browser, the first to display images inline with text.' },
                    { id: 'Febre do Game Boy', base: 'A 1990s photo of the person deeply focused on playing a classic Nintendo Game Boy, with its monochrome green screen.' },
                    { id: 'Lançamento do PlayStation', base: 'A 1994 tech conference photo of the person with Ken Kutaragi on stage, presenting the original Sony PlayStation to the world.' },
                    { id: 'No trailer do Yahoo!', base: 'A 1994 photo of the person inside a cluttered Stanford University trailer with Jerry Yang and David Filo, surrounded by computers and servers, during the early days of Yahoo!.' },
                    { id: 'Garagem do Google com Page & Brin', base: 'A 1998 photo of the person in Susan Wojcicki\'s garage with Larry Page and Sergey Brin, surrounded by computers and the famous LEGO-built server racks of early Google.' },
                    { id: 'Empacotando livros com Jeff Bezos', base: 'A 1995 photo of the person in Jeff Bezos\' garage, packing the first book orders for Amazon.com, with a spray-painted "Amazon.com" sign on the wall.' },
                    { id: 'Criando PGP com Phil Zimmermann', base: 'A 1991 photo of the person with Phil Zimmermann, working on a computer to create Pretty Good Privacy (PGP), a pioneering email encryption software.' },
                    { id: 'Criando Linux com Linus Torvalds', base: 'A 1991 photo of the person in a student dorm room in Finland, looking over Linus Torvalds\' shoulder as he writes the first lines of the Linux kernel on his computer.' },
                    { id: 'Fundando a Buscapé', base: 'A 1999 photo of the person in a São Paulo office with Romero Rodrigues and the other co-founders, working on the early version of the Buscapé price comparison website.' },
                    { id: 'Deep Blue vs Kasparov', base: 'A dramatic 1997 photo of the person standing behind Garry Kasparov as he plays against the Deep Blue chess computer, capturing the moment he realizes the machine is a formidable opponent.' },
                ],
                'ERA 4: MOBILE E REDES SOCIAIS (2000s-2010s)': [
                    { id: 'Com o Primeiro BlackBerry', base: 'A 1999 photo of the person with Mike Lazaridis, holding the first BlackBerry device, a two-way pager.' },
                    { id: 'Apresentando o iPhone com Jobs', base: 'A photo from the 2007 Macworld keynote, showing the person on stage with Steve Jobs during the iconic presentation of the first iPhone.' },
                    { id: 'Lançamento do Primeiro Android', base: 'A 2008 photo of the person with Andy Rubin at the launch event for the T-Mobile G1 (HTC Dream), the very first Android smartphone.' },
                    { id: 'Lançamento do GitHub', base: 'A 2008 photo of the person with the GitHub co-founders in a small office, celebrating the launch of the platform that would revolutionize code collaboration.' },
                    { id: 'Hotel com Edward Snowden', base: 'A tense, documentary-style photo from 2013 of the person in a Hong Kong hotel room with Edward Snowden and journalists, as he reveals secrets about mass surveillance programs.' },
                    { id: 'Fundando a Nubank', base: 'A 2013 photo of the person in a small São Paulo house-turned-office with David Vélez, brainstorming the creation of Nubank and its iconic purple card.' },
                    { id: 'Watson na Jeopardy!', base: 'A 2011 photo of the person on the set of the TV show Jeopardy!, watching as the IBM Watson computer defeats human champions Ken Jennings and Brad Rutter.' },
                ],
                'ERA 5: IA E BLOCKCHAIN (2010s-2020s)': [
                    { id: 'Minerando o Bloco Gênesis do Bitcoin', base: 'A conceptual image of the person with a mysterious, silhouetted figure representing Satoshi Nakamoto, witnessing the mining of the Bitcoin Genesis Block in 2009. The scene is digital and abstract.' },
                    { id: 'Criando Ethereum com Vitalik Buterin', base: 'A modern photo of the person in a collaborative workspace with a young Vitalik Buterin, working on the Ethereum whitepaper and discussing smart contracts on a whiteboard.' },
                    { id: 'AlphaGo vs Lee Sedol', base: 'A 2016 photo of the person in Seoul, South Korea, watching the historic Go match between Lee Sedol and DeepMind\'s AlphaGo, capturing the tension and surprise of the human defeat.' },
                    { id: 'Apresentando o ChatGPT', base: 'A 2022 photo of the person with Sam Altman at OpenAI, watching as ChatGPT is presented to the world, marking a new era of generative AI.' },
                ]
            }
        }
    },
    headshots: {
        name: "Headshots Profissionais",
        description: "Fotos de perfil profissionais.",
        icon: '💼',
        isPolaroid: false,
        styles: [
            'Padrão', 'Chiaroscuro', 'Iluminação Rembrandt', 'Luz Suave'
        ],
        backgrounds: THEMATIC_BACKGROUNDS,
        prompts: [
            { id: 'Fato de Negócios', base: 'wearing a dark business suit with a crisp white shirt' },
            { id: 'Casual Elegante', base: 'wearing a smart-casual knit sweater over a collared shirt' },
            { id: 'Profissional Criativo', base: 'wearing a dark turtleneck' },
            { id: 'Look Corporativo', base: 'wearing a light blue button-down shirt' },
            { id: 'Moderno e Brilhante', base: 'wearing a colorful blazer' },
            { id: 'Descontraído', base: 'wearing a simple, high-quality t-shirt under a casual jacket' },
        ]
    },
};