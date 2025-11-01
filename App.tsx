import React, { useState, useCallback } from 'react';
import { generateTryOnImages } from './services/geminiService';
import { Metadata, TryOnResult, AngleOption, PosePosition, ModelInput, Gender, Ethnicity, AgeRange, ThemeOption, ProductType, ProductSlot } from './types';
import { ANGLE_OPTIONS, GENDERS, ETHNICITIES, AGE_RANGES, THEME_OPTIONS } from './constants';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import AngleSelector from './components/AngleSelector';
import PoseSelector from './components/PoseSelector';
import Spinner from './components/Spinner';
import DownloadButton from './components/DownloadButton';
import ModelSourceToggle, { ModelSource } from './components/ModelSourceToggle';
import ModelGenerator from './components/ModelGenerator';
import ThemeSelector from './components/ThemeSelector';
import ImagePreviewModal from './components/ImagePreviewModal';
import ProductTypeSelector from './components/ProductTypeSelector';
import { SparklesIcon, UserIcon, CheckroomIcon, CameraIcon, PoseIcon, WandIcon, PaletteIcon, MaximizeIcon, HandRaisedIcon } from './components/Icons';

const App: React.FC = () => {
    // Model source state
    const [modelSource, setModelSource] = useState<ModelSource>('upload');
    
    // State for uploaded images
    const [modelImage, setModelImage] = useState<File | null>(null);
    const [productSlots, setProductSlots] = useState<ProductSlot[]>(() => 
        Array.from({ length: 3 }, () => ({ file: null, description: '' }))
    );

    // State for generated model
    const [gender, setGender] = useState<Gender>(GENDERS[0].value);
    const [ethnicity, setEthnicity] = useState<Ethnicity>(ETHNICITIES[0].value);
    const [ageRange, setAgeRange] = useState<AgeRange>(AGE_RANGES[3].value);

    // Common state
    const [productType, setProductType] = useState<ProductType>('fashion');
    const [selectedAngle, setSelectedAngle] = useState<AngleOption>(ANGLE_OPTIONS[0]);
    const [posePosition, setPosePosition] = useState<PosePosition>('both');
    const [selectedTheme, setSelectedTheme] = useState<ThemeOption>(THEME_OPTIONS[9]); // Default to 'Manual'
    const [manualTheme, setManualTheme] = useState<string>('');
    const [tryOnResult, setTryOnResult] = useState<TryOnResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    // Preview modal state
    const [previewImageIndex, setPreviewImageIndex] = useState<number | null>(null);

    const handleProductChange = (index: number, newSlotData: Partial<ProductSlot>) => {
        setProductSlots(currentSlots =>
            currentSlots.map((slot, i) =>
                i === index ? { ...slot, ...newSlotData } : slot
            )
        );
    };

    const handleThemeChange = (option: ThemeOption) => {
        setSelectedTheme(option);
        if (option.value !== 'Manual') {
            setManualTheme('');
        }
    };

    const handleGenerateTryOn = useCallback(async () => {
        let modelInput: ModelInput | null = null;
        let modelIdentifier: string;
        let generatedModelDetails: Metadata['generated_model_details'] | undefined = undefined;

        const activeProductSlots = productSlots.filter(slot => slot.file);
        if (activeProductSlots.length === 0) {
            setError("Silakan unggah setidaknya satu gambar produk.");
            return;
        }

        if (modelSource === 'upload') {
            if (!modelImage) {
                setError("Silakan unggah gambar model.");
                return;
            }
            modelInput = { type: 'file', file: modelImage };
            modelIdentifier = modelImage.name;
        } else { // 'generate'
            modelInput = { type: 'generate', gender, ethnicity, ageRange };
            modelIdentifier = "generated_model";
            generatedModelDetails = { gender, ethnicity, ageRange };
        }

        setIsLoading(true);
        setError(null);
        setTryOnResult(null);

        try {
            const result = await generateTryOnImages(modelInput, activeProductSlots, selectedAngle, posePosition, selectedTheme, manualTheme, productType);
            
            const metadata: Metadata = {
                created: new Date().toISOString(),
                model_image: modelIdentifier,
                product_images: activeProductSlots.map(slot => ({
                    filename: slot.file!.name,
                    description: slot.description
                })),
                angle_selected: selectedAngle.value,
                pose_position_selected: posePosition,
                theme_selected: selectedTheme.value,
                model_pipeline: "gemini-2.5-flash-image",
                prompt: result.prompt,
                output_files: result.imageUrls.map((_, i) => `try_on_result_${i + 1}.png`),
                ...(generatedModelDetails && { generated_model_details: generatedModelDetails })
            };
            
            setTryOnResult({
                imageUrls: result.imageUrls,
                metadata: metadata
            });

        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "Terjadi kesalahan yang tidak diketahui.";
            setError(`Gagal membuat gambar. ${errorMessage}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [modelSource, modelImage, productSlots, gender, ethnicity, ageRange, selectedAngle, posePosition, selectedTheme, manualTheme, productType]);
    
    const isButtonDisabled = 
        isLoading || 
        !productSlots[0].file || 
        (modelSource === 'upload' && !modelImage);
        
    const handleNextPreview = useCallback(() => {
        if (tryOnResult && previewImageIndex !== null) {
            let nextIndex = previewImageIndex;
            do {
                nextIndex = (nextIndex + 1) % tryOnResult.imageUrls.length;
            } while (tryOnResult.imageUrls[nextIndex] === null && nextIndex !== previewImageIndex);
            
            if (tryOnResult.imageUrls[nextIndex] !== null) {
                 setPreviewImageIndex(nextIndex);
            }
        }
    }, [tryOnResult, previewImageIndex]);
    
    const handlePreviousPreview = useCallback(() => {
         if (tryOnResult && previewImageIndex !== null) {
            let prevIndex = previewImageIndex;
            do {
                prevIndex = (prevIndex - 1 + tryOnResult.imageUrls.length) % tryOnResult.imageUrls.length;
            } while (tryOnResult.imageUrls[prevIndex] === null && prevIndex !== previewImageIndex);

            if (tryOnResult.imageUrls[prevIndex] !== null) {
                setPreviewImageIndex(prevIndex);
            }
        }
    }, [tryOnResult, previewImageIndex]);


    return (
        <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
                {/* Controls Panel */}
                <aside className="w-full md:w-[400px] flex-shrink-0">
                    <div className="bg-gray-800/50 rounded-2xl p-6 shadow-2xl border border-gray-700 backdrop-blur-sm md:sticky md:top-8">
                        <div className="space-y-6">
                            <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    {modelSource === 'upload' ? <UserIcon className="w-6 h-6 mr-2" /> : <WandIcon className="w-6 h-6 mr-2" />}
                                    1. Tentukan Model
                                </h2>
                                <ModelSourceToggle selected={modelSource} onChange={setModelSource} />
                                {modelSource === 'upload' ? (
                                    <FileUpload file={modelImage} onImageUpload={setModelImage} />
                                ) : (
                                    <ModelGenerator 
                                        gender={gender} onGenderChange={setGender}
                                        ethnicity={ethnicity} onEthnicityChange={setEthnicity}
                                        ageRange={ageRange} onAgeRangeChange={setAgeRange}
                                    />
                                )}
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    <CheckroomIcon className="w-6 h-6 mr-2" />
                                    2. Unggah Produk
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {productSlots.map((slot, index) => (
                                        <div key={index} className="space-y-2">
                                            <h3 className="text-md font-medium text-gray-300 text-center">
                                                Produk {index + 1} {index > 0 && <span className="text-gray-500 text-xs">(Opsional)</span>}
                                            </h3>
                                            <FileUpload 
                                                file={slot.file}
                                                onImageUpload={(file) => handleProductChange(index, { file })}
                                            />
                                            <textarea
                                                value={slot.description}
                                                onChange={(e) => handleProductChange(index, { description: e.target.value })}
                                                placeholder={`Deskripsi...`}
                                                className="w-full bg-gray-700/60 border border-gray-600 text-white text-sm rounded-lg focus:ring-cyan-500 focus:border-cyan-500 block p-2 h-20 resize-none transition-all duration-300"
                                                aria-label={`Deskripsi untuk produk ${index + 1}`}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    <HandRaisedIcon className="w-6 h-6 mr-2" />
                                    3. Tentukan Interaksi Produk
                                </h2>
                                <ProductTypeSelector selected={productType} onChange={setProductType} />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    <CameraIcon className="w-6 h-6 mr-2" />
                                    4. Pilih Sudut Kamera
                                </h2>
                                <AngleSelector
                                    options={ANGLE_OPTIONS}
                                    selected={selectedAngle}
                                    onChange={setSelectedAngle}
                                />
                            </div>
                             <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    <PoseIcon className="w-6 h-6 mr-2" />
                                    5. Pilih Tipe Pose
                                </h2>
                                <PoseSelector
                                    selected={posePosition}
                                    onChange={setPosePosition}
                                />
                            </div>
                             <div>
                                <h2 className="text-xl font-semibold text-cyan-400 mb-3 flex items-center">
                                    <PaletteIcon className="w-6 h-6 mr-2" />
                                    6. Pilih Tema
                                </h2>
                                <ThemeSelector
                                    options={THEME_OPTIONS}
                                    selected={selectedTheme}
                                    onChange={handleThemeChange}
                                    manualTheme={manualTheme}
                                    onManualThemeChange={setManualTheme}
                                />
                            </div>
                        </div>
                        <div className="mt-8 pt-6 border-t border-gray-700">
                             <button
                                onClick={handleGenerateTryOn}
                                disabled={isButtonDisabled}
                                className={`w-full flex items-center justify-center text-lg font-bold py-3 px-6 rounded-lg transition-all duration-300 ease-in-out
                                    ${isButtonDisabled 
                                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
                                        : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-lg hover:shadow-cyan-500/50 transform hover:-translate-y-1'
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <Spinner className="w-6 h-6 mr-3" />
                                        Membuat...
                                    </>
                                ) : (
                                    <>
                                       <SparklesIcon className="w-6 h-6 mr-3" />
                                       Buat 10 Pose
                                    </>
                                )}
                            </button>
                        </div>
                         {error && (
                            <div className="mt-4 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center">
                                <p className="font-semibold">Error</p>
                                <p className="text-sm">{error}</p>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Image Results */}
                <section className="flex-1">
                    <div className="bg-gray-800/50 rounded-2xl p-4 shadow-xl border border-gray-700 backdrop-blur-sm min-h-[300px] h-full flex flex-col">
                         <h3 className="text-xl font-bold text-center mb-4 text-cyan-400">Hasil</h3>
                         <div className="flex-grow flex items-center justify-center bg-gray-900/50 rounded-lg p-4">
                            {isLoading ? (
                                <div className="flex flex-col items-center text-gray-400">
                                    <Spinner className="w-12 h-12" />
                                    <p className="mt-4 text-lg">Membuat 10 gambar baru...</p>
                                    <p className="mt-2 text-sm text-gray-500">Proses ini mungkin memakan waktu beberapa saat.</p>
                                </div>
                            ) : tryOnResult && tryOnResult.imageUrls.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                                    {tryOnResult.imageUrls.map((url, index) => (
                                        <div key={index} className="relative group aspect-[9/16] bg-gray-800 rounded-md overflow-hidden">
                                            {url ? (
                                                <>
                                                    <img src={url} alt={`Hasil ${index + 1}`} className="object-cover w-full h-full" loading="lazy" />
                                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-y-2">
                                                        <button
                                                            onClick={() => {
                                                                setPreviewImageIndex(index);
                                                            }}
                                                            className="inline-flex items-center justify-center rounded-full p-2 transition-all duration-300 ease-in-out bg-gradient-to-r text-white shadow-lg transform from-blue-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-600"
                                                            aria-label="Pratinjau gambar"
                                                         >
                                                             <MaximizeIcon className="w-5 h-5" />
                                                         </button>
                                                         <DownloadButton 
                                                            imageUrl={url}
                                                            outputFilename={`hasil_produk_${index + 1}.png`}
                                                            isSmall={true}
                                                         />
                                                    </div>
                                                </>
                                            ) : (
                                                <div className="flex items-center justify-center h-full text-center text-red-400 text-xs p-2">
                                                    Gagal membuat gambar ini.
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                 <div className="text-center text-gray-500">
                                    <p>Gambar yang dihasilkan akan muncul di sini.</p>
                                </div>
                            )}
                         </div>
                    </div>
                </section>
            </main>
             {previewImageIndex !== null && tryOnResult && tryOnResult.imageUrls[previewImageIndex] && (
                <ImagePreviewModal
                    imageUrl={tryOnResult.imageUrls[previewImageIndex]!}
                    onClose={() => setPreviewImageIndex(null)}
                    onNext={handleNextPreview}
                    onPrevious={handlePreviousPreview}
                    hasNext={tryOnResult.imageUrls.filter(u => u).length > 1}
                    hasPrevious={tryOnResult.imageUrls.filter(u => u).length > 1}
                />
            )}
        </div>
    );
};

export default App;
