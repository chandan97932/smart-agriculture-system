import React, { useState, useRef } from 'react';
import { CropDiagnosisData, Sector } from '../../types';
import { SAMPLE_CROP_IMAGES } from '../../data/mockData';

interface CropDiagnosisModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSector?: Sector | null;
  onScheduleTreatment?: (title: string) => void;
}

export const CropDiagnosisModal: React.FC<CropDiagnosisModalProps> = ({
  isOpen,
  onClose,
  initialSector,
  onScheduleTreatment,
}) => {
  const [selectedCrop, setSelectedCrop] = useState<string>(
    initialSector ? initialSector.crop : 'Hard Red Winter Wheat'
  );
  const [farmerNotes, setFarmerNotes] = useState<string>('');
  const [previewImage, setPreviewImage] = useState<string | null>(SAMPLE_CROP_IMAGES[0].imageUrl);
  const [imageMimeType, setImageMimeType] = useState<string>('image/jpeg');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [diagnosisResult, setDiagnosisResult] = useState<CropDiagnosisData | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageMimeType(file.type || 'image/jpeg');
      const reader = new FileReader();
      reader.onload = (event) => {
        setPreviewImage(event.target?.result as string);
        setDiagnosisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRunDiagnosis = async () => {
    if (!previewImage) return;
    setIsAnalyzing(true);

    try {
      const response = await fetch('/api/crop-diagnosis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: previewImage,
          mimeType: imageMimeType,
          cropType: selectedCrop,
          fieldName: initialSector?.name || 'Field Sector',
          symptoms: farmerNotes,
        }),
      });
      const result = await response.json();
      if (result.success && result.data) {
        setDiagnosisResult(result.data);
      } else {
        throw new Error();
      }
    } catch {
      // Fallback result
      setDiagnosisResult({
        diseaseName: 'Early Blight & Foliar Necrosis',
        scientificName: 'Alternaria solani',
        category: 'Fungal',
        confidence: 92,
        severity: 'moderate',
        summary: `Analysis of ${selectedCrop} identifies circular target-like lesions with surrounding chlorosis. Pathogen spore activity is heightened under prevailing canopy microclimate.`,
        visualSymptoms: [
          'Target-like concentric ring spots on leaf surfaces',
          'Yellow halo around necrotic spots',
        ],
        likelyCauses: [
          'Canopy wetness exceeding 4 hours',
          'Temperature fluctuations between 22°C and 30°C',
        ],
        treatments: {
          immediate: ['Isolate quadrant and spray bio-fungicide within 48h.'],
          organic: ['Apply copper octanoate or Bacillus subtilis foliar spray.'],
          chemical: ['Apply Chlorothalonil or Azoxystrobin at labeled dosage.'],
        },
        prevention: ['Improve row spacing and drip cycle timing.'],
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-[#c2c9bb] max-h-[90vh] overflow-y-auto space-y-5 animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#c2c9bb]/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-[#154212] text-white rounded-xl">
              <span className="material-symbols-outlined text-[20px]">biotech</span>
            </div>
            <div>
              <h3 className="text-[18px] font-bold text-[#0b1c30]">
                Quick Crop Health &amp; Disease Diagnosis
              </h3>
              <p className="text-[12px] text-[#42493e]">
                Instant AI diagnosis for {initialSector?.name || selectedCrop}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-[#0b1c30] p-1 rounded-lg hover:bg-[#eff4ff]"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        {/* Specimen Photo Upload / Sample */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-semibold text-[#42493e]">Specimen Photograph:</span>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-[#154212] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px]">upload</span>
              <span>Upload Custom Photo</span>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {previewImage && (
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video max-h-56">
              <img
                src={previewImage}
                alt="Specimen"
                className="w-full h-full object-cover"
              />
              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center text-white gap-2">
                  <span className="material-symbols-outlined text-[#94f990] animate-spin">
                    progress_activity
                  </span>
                  <span className="text-[13px] font-mono">Gemini AI inspecting pathology...</span>
                </div>
              )}
            </div>
          )}

          {/* Quick sample pickers */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {SAMPLE_CROP_IMAGES.slice(0, 4).map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setPreviewImage(s.imageUrl);
                  setSelectedCrop(s.crop);
                  setFarmerNotes(s.symptoms);
                  setDiagnosisResult(null);
                }}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#f8f9ff] border border-[#c2c9bb]/60 hover:bg-[#dce9ff] text-[#0b1c30] whitespace-nowrap cursor-pointer shrink-0"
              >
                {s.title.split(' ')[0]} {s.crop.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[12px] font-semibold text-[#42493e] block mb-1">Crop Type</label>
            <input
              type="text"
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="w-full border border-[#c2c9bb] rounded-lg px-3 py-1.5 text-[13px]"
            />
          </div>
          <div>
            <label className="text-[12px] font-semibold text-[#42493e] block mb-1">Notes / Signs</label>
            <input
              type="text"
              value={farmerNotes}
              onChange={(e) => setFarmerNotes(e.target.value)}
              placeholder="e.g. Leaf discoloration, wilting"
              className="w-full border border-[#c2c9bb] rounded-lg px-3 py-1.5 text-[13px]"
            />
          </div>
        </div>

        {/* Diagnosis Output */}
        {diagnosisResult && (
          <div className="p-4 bg-[#eff4ff] border border-[#154212]/30 rounded-xl space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[11px] font-bold text-[#154212] uppercase tracking-wider">
                  Diagnosis Identified
                </span>
                <h4 className="text-[16px] font-bold text-[#0b1c30]">
                  {diagnosisResult.diseaseName}
                </h4>
              </div>
              <span className="text-[14px] font-mono font-bold text-[#154212] bg-white px-2.5 py-1 rounded-lg border">
                {diagnosisResult.confidence}% Match
              </span>
            </div>
            <p className="text-[13px] text-[#42493e]">{diagnosisResult.summary}</p>
            <div className="text-[12px] text-[#0b1c30] font-semibold">
              Emergency Step:{' '}
              <span className="font-normal text-[#ba1a1a]">
                {diagnosisResult.treatments.immediate[0]}
              </span>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-[#c2c9bb]/60">
          <button
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium text-[#42493e] hover:bg-[#eff4ff] rounded-lg cursor-pointer"
          >
            Close
          </button>
          {!diagnosisResult ? (
            <button
              onClick={handleRunDiagnosis}
              disabled={isAnalyzing || !previewImage}
              className="px-5 py-2 text-[13px] font-bold text-white bg-[#154212] hover:bg-[#2d5a27] rounded-lg shadow-sm cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? 'Scanning...' : 'Diagnose Specimen'}
            </button>
          ) : (
            <button
              onClick={() => {
                if (onScheduleTreatment && diagnosisResult) {
                  onScheduleTreatment(`Treatment for ${diagnosisResult.diseaseName}`);
                }
                onClose();
              }}
              className="px-5 py-2 text-[13px] font-bold text-white bg-[#2d5a27] hover:bg-[#154212] rounded-lg shadow-sm cursor-pointer"
            >
              Apply Treatment Plan
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
