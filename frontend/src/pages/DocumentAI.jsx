import React, { useState } from "react";
import axios from "axios";

export default function DocumentAI() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [preset, setPreset] = useState("pancard");
  const [customFields, setCustomFields] = useState(
    "Full Name, Document ID, Date of Birth, Issuing Authority, Address"
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [pythonDemo, setPythonDemo] = useState(null);
  const [activeTab, setActiveTab] = useState("workbench"); // 'workbench' | 'benchmark'

  // Presets mapping
  const presets = {
    pancard: {
      name: "Permanent Account Number (PAN Card)",
      icon: "🎴",
      fields: ["Document Type", "PAN Number", "Full Name", "Father Name", "Date of Birth"]
    },
    passport: {
      name: "International Passport",
      icon: "📘",
      fields: ["Passport Number", "Surname", "Given Names", "Nationality", "Date of Expiry", "Place of Issue"]
    },
    license: {
      name: "Driver's License",
      icon: "🪪",
      fields: ["License Number", "Holder Name", "Issue Date", "Validity Date", "Blood Group", "Address"]
    },
    invoice: {
      name: "Tax Invoice / Bill",
      icon: "📄",
      fields: ["Invoice Number", "Vendor Name", "Invoice Date", "Total Tax Amount", "Grand Total"]
    },
    custom: {
      name: "Custom Untemplated Document",
      icon: "⚙️",
      fields: []
    }
  };

  const handlePresetChange = (key) => {
    setPreset(key);
    if (key !== "custom") {
      setCustomFields(presets[key].fields.join(", "));
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
      setError(null);
    }
  };

  const handleExtract = async () => {
    if (!selectedFile) {
      setError("Please select or upload a document image first.");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("document", selectedFile);
    formData.append(
      "targetFields",
      JSON.stringify(
        customFields.split(",").map((f) => f.trim()).filter(Boolean)
      )
    );

    try {
      const res = await axios.post("/api/vlm/extract", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      if (res.data && res.data.success) {
        setResult(res.data.data);
      } else {
        setError(res.data.error || "Failed to extract fields from document.");
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || err.message || "Failed to connect to VLM service");
    } finally {
      setLoading(false);
    }
  };

  const fetchPythonBenchmark = async () => {
    try {
      const res = await axios.get("/api/vlm/python-demo");
      if (res.data && res.data.success) {
        setPythonDemo(res.data.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
              ✨ Vision-Language Model (VLM) Project #2
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Zero-Shot Document AI Extractor
            </h1>
            <p className="text-slate-400 text-sm mt-1">
              Extract structured fields from untemplated documents with confidence metrics using Multimodal VLM Transformers.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab("workbench")}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "workbench"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              📄 Live Extraction Workbench
            </button>
            <button
              onClick={() => {
                setActiveTab("benchmark");
                if (!pythonDemo) fetchPythonBenchmark();
              }}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "benchmark"
                  ? "bg-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              ⚡ PyTorch VLM Benchmark
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {activeTab === "workbench" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Upload & Schema Configuration */}
            <div className="lg:col-span-5 space-y-6">
              {/* Preset Selector */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                  1. Select Document Template Preset
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.keys(presets).map((key) => {
                    const item = presets[key];
                    const isSelected = preset === key;
                    return (
                      <button
                        key={key}
                        onClick={() => handlePresetChange(key)}
                        className={`flex items-center gap-2.5 p-3 rounded-xl text-left border text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-indigo-600/20 border-indigo-500 text-indigo-200 shadow-sm"
                            : "bg-slate-800/40 border-slate-800 text-slate-300 hover:bg-slate-800"
                        }`}
                      >
                        <span className="text-lg">{item.icon}</span>
                        <span className="truncate">{item.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Target Fields Config */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  2. Target Schema Fields (Comma-Separated)
                </h3>
                <textarea
                  rows={3}
                  value={customFields}
                  onChange={(e) => setCustomFields(e.target.value)}
                  placeholder="e.g. Document ID, Full Name, Expiry Date"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 font-mono resize-none"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Zero-Shot Extraction: The VLM will dynamically identify these fields without rigid template bounds.
                </p>
              </div>

              {/* File Uploader */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl">
                <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3">
                  3. Upload Document Image
                </h3>

                <div className="border-2 border-dashed border-slate-700 hover:border-indigo-500/50 rounded-xl p-6 text-center cursor-pointer transition-colors relative bg-slate-950/50">
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                  />
                  {previewUrl ? (
                    <div className="space-y-3">
                      <img
                        src={previewUrl}
                        alt="Document Preview"
                        className="max-h-48 mx-auto rounded-lg shadow-md border border-slate-800 object-contain"
                      />
                      <p className="text-xs text-emerald-400 font-medium truncate">
                        ✓ {selectedFile?.name} ({(selectedFile?.size / 1024).toFixed(1)} KB)
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="w-12 h-12 bg-indigo-600/10 text-indigo-400 rounded-xl flex items-center justify-center mx-auto text-2xl">
                        📁
                      </div>
                      <p className="text-sm font-medium text-slate-300">
                        Click or drag document image here
                      </p>
                      <p className="text-xs text-slate-400">
                        Supports JPG, PNG, WEBP identity cards or invoices
                      </p>
                    </div>
                  )}
                </div>

                {error && (
                  <div className="mt-4 p-3 rounded-xl bg-red-950/40 border border-red-800 text-red-300 text-xs">
                    ⚠️ {error}
                  </div>
                )}

                <button
                  onClick={handleExtract}
                  disabled={loading || !selectedFile}
                  className="w-full mt-5 py-3.5 px-4 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Running Zero-Shot VLM Inference...</span>
                    </>
                  ) : (
                    <>
                      <span>⚡ Run Zero-Shot Extraction</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column: Output Results Viewer */}
            <div className="lg:col-span-7 space-y-6">
              {result ? (
                <div className="space-y-6">
                  {/* Summary Card */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl">
                    <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                      <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                          Detected Document Category
                        </span>
                        <h2 className="text-xl font-bold text-indigo-400 mt-0.5">
                          {result.documentClassification?.type || "Unstructured Document"}
                        </h2>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                          Overall VLM Confidence
                        </span>
                        <span className="inline-flex items-center gap-1 text-lg font-extrabold text-emerald-400">
                          {Math.round((result.overallConfidence || 0.95) * 100)}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 text-xs">
                      <div>
                        <span className="text-slate-400 block">Model Engine:</span>
                        <span className="font-semibold text-slate-200">{result.modelUsed}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Inference Latency:</span>
                        <span className="font-semibold text-slate-200">{result.processingTimeMs || 120} ms</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block">Quality Rating:</span>
                        <span className="font-semibold text-emerald-400">
                          {Math.round((result.documentClassification?.qualityScore || 0.95) * 100)}% Clear
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Extracted Fields Table */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
                    <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider">
                      Extracted Structured Fields
                    </h3>

                    <div className="space-y-3">
                      {result.extractedFields?.map((field, idx) => {
                        const confidencePct = Math.round((field.confidence || 0.9) * 100);
                        return (
                          <div
                            key={idx}
                            className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 space-y-2 hover:border-slate-700 transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-indigo-300 uppercase tracking-wide">
                                {field.fieldName}
                              </span>
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-slate-400 font-mono">
                                  Confidence: {confidencePct}%
                                </span>
                                <div className="w-16 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                  <div
                                    className={`h-full rounded-full ${
                                      confidencePct > 90
                                        ? "bg-emerald-500"
                                        : confidencePct > 75
                                        ? "bg-amber-500"
                                        : "bg-red-500"
                                    }`}
                                    style={{ width: `${confidencePct}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="text-base font-bold text-white font-mono break-all">
                              {field.value || <span className="text-slate-400 italic">Not Found</span>}
                            </div>

                            {field.evidenceText && (
                              <div className="text-xs text-slate-400 bg-slate-900/50 p-2 rounded-lg border border-slate-800/50 font-mono">
                                <span className="text-slate-400">OCR Text Segment: </span>
                                <span className="text-slate-300">"{field.evidenceText}"</span>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Raw JSON Code Block */}
                  <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Raw Validated Output JSON
                      </h3>
                      <button
                        onClick={() => navigator.clipboard.writeText(JSON.stringify(result, null, 2))}
                        className="text-xs text-indigo-400 hover:text-indigo-300 font-medium"
                      >
                        📋 Copy JSON
                      </button>
                    </div>
                    <pre className="bg-slate-950 p-4 rounded-xl text-xs text-emerald-400 font-mono overflow-x-auto max-h-60 border border-slate-800">
                      {JSON.stringify(result, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-indigo-600/10 text-indigo-400 rounded-2xl flex items-center justify-center mx-auto text-3xl">
                    🤖
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    Ready for Zero-Shot Extraction
                  </h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Select a document template or custom target fields, upload any ID image or document invoice, and click **Run Zero-Shot Extraction**.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Benchmark Tab */
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6 max-w-4xl mx-auto">
            <div>
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                PyTorch & Hugging Face Local Model Evaluation
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                Local Open-Source VLM Engine Benchmark (Florence-2 / Qwen2-VL)
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Demonstrates local transformer model inference latency, memory footprints, and F1 accuracy scores for technical interviews.
              </p>
            </div>

            {pythonDemo ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400 block">Zero-Shot F1 Score</span>
                    <span className="text-2xl font-extrabold text-emerald-400">
                      {pythonDemo.benchmark_metrics?.zero_shot_f1_score * 100}%
                    </span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400 block">Inference Latency</span>
                    <span className="text-2xl font-extrabold text-indigo-400">
                      {pythonDemo.benchmark_metrics?.inference_latency_ms} ms
                    </span>
                  </div>
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
                    <span className="text-xs text-slate-400 block">GPU VRAM Memory</span>
                    <span className="text-2xl font-extrabold text-blue-400">
                      {pythonDemo.benchmark_metrics?.gpu_memory_mb} MB
                    </span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Model Architecture & Specifications
                  </h4>
                  <p className="text-sm text-slate-200 font-mono">
                    • Model Name: {pythonDemo.model_metadata?.name}
                  </p>
                  <p className="text-sm text-slate-200 font-mono">
                    • Total Parameters: {pythonDemo.model_metadata?.parameters}
                  </p>
                  <p className="text-sm text-slate-200 font-mono">
                    • Quantization: {pythonDemo.model_metadata?.quantization}
                  </p>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                  <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Python CLI Execution Script Path
                  </h4>
                  <pre className="text-xs text-emerald-400 font-mono overflow-x-auto">
                    python backend/scripts/vlm_extractor.py --image sample_id.jpg --prompt "&lt;OCR_WITH_REGION&gt;"
                  </pre>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center text-slate-400 text-sm">
                Loading Python VLM benchmark specs...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
