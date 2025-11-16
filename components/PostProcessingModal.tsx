
import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cropImage, triggerDownload } from '../utils/imageUtils';
import { upscaleImageWithAI } from '../services/geminiService';
import { IconClose, IconDownload, IconRatioLandscape, IconRatioPortrait, IconRatioSquare, IconSparkles } from './Icons';
import Button from './Button';
import ToggleSwitch from './ToggleSwitch';

interface PostProcessingModalProps {
  isOpen: boolean;
  imageUrl: string;
  era: string;
  onClose: () => void;
}

const aspectRatios = [
    { id: '9:16', label: 'Story', icon: <IconRatioPortrait /> },
    { id: '16:9', label: 'Paisagem', icon: <IconRatioLandscape /> },
    { id: '3:4', label: 'Retrato', icon: <IconRatioPortrait /> },
    { id: '4:3', label: 'Clássico', icon: <IconRatioLandscape /> },
    { id: '1:1', label: 'Quadrado', icon: <IconRatioSquare /> },
    { id: '21:9', label: 'Ultra-wide', icon: <IconRatioLandscape /> },
];

const PostProcessingModal: React.FC<PostProcessingModalProps> = ({ isOpen, imageUrl, era, onClose }) => {
    const [selectedRatio, setSelectedRatio] = useState('1:1');
    const [customW, setCustomW] = useState('');
    const [customH, setCustomH] = useState('');
    const [isCustom, setIsCustom] = useState(false);
    const [enableUpscale, setEnableUpscale] = useState(false);
    const [croppedPreviewUrl, setCroppedPreviewUrl] = useState<string | null>(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [processingStatus, setProcessingStatus] = useState('');
    const [error, setError] = useState<string | null>(null);

    const updatePreview = useCallback(async (ratio: string) => {
        if (!imageUrl || !ratio) return;
        try {
            const cropped = await cropImage(imageUrl, ratio);
            setCroppedPreviewUrl(cropped);
        } catch (err) {
            console.error("Failed to crop image for preview:", err);
            setError("Não foi possível gerar a pré-visualização do corte.");
        }
    }, [imageUrl]);

    useEffect(() => {
        if (isOpen) {
            setError(null);
            setIsProcessing(false);
            setProcessingStatus('');
            let currentRatio = '1:1';
            if(isCustom && customW && customH) {
                currentRatio = `${customW}:${customH}`;
            } else if (!isCustom) {
                currentRatio = selectedRatio;
            }
            updatePreview(currentRatio);
        }
    }, [isOpen, imageUrl, selectedRatio, customW, customH, isCustom, updatePreview]);

    const handleRatioChange = (ratio: string) => {
        setIsCustom(false);
        setSelectedRatio(ratio);
    };
    
    const handleCustomClick = () => {
        setIsCustom(true);
        setSelectedRatio('');
    }

    const handleSaveAndDownload = async () => {
        const ratio = isCustom && customW && customH ? `${customW}:${customH}` : selectedRatio;
        if (!ratio || !imageUrl) return;

        setIsProcessing(true);
        setError(null);
        try {
            setProcessingStatus('A cortar a imagem...');
            const croppedImage = await cropImage(imageUrl, ratio);

            let finalImage = croppedImage;
            if (enableUpscale) {
                setProcessingStatus('A melhorar a imagem (IA)...');
                finalImage = await upscaleImageWithAI(croppedImage);
            }
            
            setProcessingStatus('A preparar o download...');
            const fileName = `picture-me-${era.toLowerCase().replace(/\s+/g, '-')}-edited.png`;
            await triggerDownload(finalImage, fileName);
            onClose();

        } catch (err: any) {
            console.error("Failed during post-processing:", err);
            setError(err.message || "Ocorreu um erro. Por favor, tente novamente.");
        } finally {
            setIsProcessing(false);
            setProcessingStatus('');
        }
    };
    
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-gray-900 rounded-2xl p-6 border border-gray-700 shadow-2xl w-full max-w-5xl text-white relative"
            >
                <h3 className="text-2xl font-semibold mb-6 text-center">Editar e Melhorar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Preview Column */}
                    <div className="flex flex-col items-center justify-center bg-black/50 rounded-lg p-4">
                        <p className="text-sm text-gray-400 mb-2">Pré-visualização</p>
                        <div className="w-full h-96 flex items-center justify-center">
                            {croppedPreviewUrl ? (
                                <img src={croppedPreviewUrl} alt="Cropped preview" className="max-w-full max-h-full object-contain" />
                            ) : (
                                <div className="text-gray-500">A carregar pré-visualização...</div>
                            )}
                        </div>
                    </div>

                    {/* Controls Column */}
                    <div className="flex flex-col space-y-6">
                        <div>
                            <h4 className="font-semibold mb-3">1. Proporção da Imagem</h4>
                            <div className="grid grid-cols-3 gap-3">
                                {aspectRatios.map(ar => (
                                    <button
                                        key={ar.id}
                                        onClick={() => handleRatioChange(ar.id)}
                                        className={`p-3 rounded-lg border-2 transition-colors flex flex-col items-center justify-center gap-2 ${
                                            selectedRatio === ar.id && !isCustom
                                                ? 'bg-yellow-400/20 border-yellow-400 text-yellow-300'
                                                : 'bg-gray-800 border-gray-700 hover:border-gray-600 text-gray-300'
                                        }`}
                                    >
                                        {ar.icon}
                                        <span className="text-sm font-medium">{ar.label} ({ar.id})</span>
                                    </button>
                                ))}
                            </div>
                             <div className="mt-3">
                                <button
                                    onClick={handleCustomClick}
                                    className={`w-full p-3 rounded-lg border-2 transition-colors ${
                                        isCustom ? 'bg-yellow-400/20 border-yellow-400' : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                                    }`}
                                >
                                    <div className={`flex items-center gap-4 transition-all duration-300 ${isCustom ? 'flex-col' : 'flex-row justify-center'}`}>
                                        <p className="font-semibold text-gray-300">Personalizada</p>
                                        {isCustom && (
                                            <div className="flex items-center gap-3">
                                                <input type="number" value={customW} onChange={e => setCustomW(e.target.value)} placeholder="Largura" className="w-20 bg-gray-900 border border-gray-600 rounded-md px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                                                <span className="text-gray-500 font-bold">:</span>
                                                <input type="number" value={customH} onChange={e => setCustomH(e.target.value)} placeholder="Altura" className="w-20 bg-gray-900 border border-gray-600 rounded-md px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-yellow-400" />
                                            </div>
                                        )}
                                    </div>
                                </button>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-3">2. Melhorias IA</h4>
                            <ToggleSwitch
                                label="Melhorar Resolução (IA)"
                                enabled={enableUpscale}
                                onChange={setEnableUpscale}
                            />
                            <p className="text-xs text-gray-500 mt-2 px-4">Use o Gemini para aumentar a resolução e a nitidez da sua imagem.</p>
                        </div>
                        
                         {error && <p className="text-red-400 text-sm bg-red-900/30 p-3 rounded-md">{error}</p>}

                        <div className="flex-grow flex items-end">
                            <div className="w-full flex gap-4">
                                <Button onClick={onClose} disabled={isProcessing} className="w-full">Cancelar</Button>
                                <Button onClick={handleSaveAndDownload} primary disabled={isProcessing} className="w-full">
                                    {isProcessing ? (
                                        <div className="flex items-center justify-center gap-2">
                                            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-black"></div>
                                            <span>{processingStatus || 'A processar...'}</span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center gap-2"><IconDownload/><span>Salvar e Baixar</span></div>
                                    )}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                <button onClick={onClose} disabled={isProcessing} className="absolute top-4 right-4 p-2 rounded-full bg-gray-800/70 text-white hover:bg-gray-700 transition-colors disabled:opacity-50">
                    <IconClose />
                </button>
            </motion.div>
        </div>
    );
};

export default PostProcessingModal;
