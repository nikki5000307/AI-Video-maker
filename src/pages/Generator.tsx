import React, { useState } from "react";
import Title from "../components/Title";
import UploadZone from "../components/UploadZone";
import { RectangleVerticalIcon } from "lucide-react";

const Generator = () => {
  const [name, setName] = useState("");
  const [productImage, setProductImage] = useState<File | null>(null);
  const [modelImage, setModelImage] = useState<File | null>(null);
  const [productionDescription, setProductionDescription] = useState("");
  const [aspectRatio, setAspectRatio] = useState("9:16");
  const [isGenerating, setIsGenerating] = useState(false);
  const [userPrompt, setUserPrompt] = useState("");

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "product" | "model",
  ) => {
    if (!e.target.files?.[0]) {
      return;
    }

    if (type === "product") {
      setProductImage(e.target.files[0]);
      return;
    }

    setModelImage(e.target.files[0]);
  };

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen text-white p-6 md:p-12 mt-28">
      <form className="max-w-4xl mx-auto mb-40" onSubmit={handleGenerate}>
        <Title
          heading="Create In-Context Image"
          description="Upload your and product images to generate stunning UGC, short-form videos and social media posts"
        />
        <div className="flex gap-20 max-sm:flex-col items-start justify-between">
          {/* Left side with image upload and preview */}
          <div className="flex flex-col w-full sm:max-w-60 gap-8 mt-8 mb-12">
            <UploadZone
              label="Product Image"
              file={productImage}
              onClear={() => setProductImage(null)}
              onChange={(e) => handleFileChange(e, "product")}
            />

            <UploadZone
              label="Model Image"
              file={modelImage}
              onClear={() => setModelImage(null)}
              onChange={(e) => handleFileChange(e, "model")}
            />
          </div>
          {/* Right side with form inputs and submit button */}

          <div className="w-full">
            <div className="mb-4">
              <label htmlFor="productName" className="block text-sm mb-4">
                Project Name
              </label>
              <input
                type="text"
                id="productName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 rounded-lg border-2 bg-white/3 border-violet-200/10 focus:border-violet-500/50 outline-none transition-all"
                placeholder="Enter your project name"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="productName" className="block text-sm mb-4">
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-4 bg-white/3 rounded-lg text-sm border-2 border-violet-200/10 focus:border-violet-500/50 outline-none transition-all"
                placeholder="Enter your project name"
              />
            </div>
            <div className="mb-4 text-gray-300">
              <label
                htmlFor="productDescription"
                className="block text-sm mb-4"
              >
                Product Description
                <span className="text-xs text-violet-400">(optional)</span>
              </label>
              <textarea
                id="productDescription"
                rows={4}
                value={productionDescription}
                onChange={(e) => setProductionDescription(e.target.value)}
                className="w-full p-4 rounded-lg border-2 text-sm bg-white/3 border-violet-200/10 focus:border-violet-500/50 outline-none transition-all"
                placeholder="Enter your product description"
              />
            </div>
            <div className="mb-4 text-gray-300">
              <label className="block text-sm mb-4">Aspect Ratio</label>
              <div className="flex gap-3">
                <RectangleVerticalIcon
                  onClick={() => setAspectRatio("9:16")}
                  className={`p-2.5 size-13 bg-white/6 rounded transition-all ring-2 ring-transparent cursor-pointer ${aspectRatio === "9:16" ? "ring-violet-500/50 bg-white/10" : ""}`}
                />
                <RectangleVerticalIcon
                  onClick={() => setAspectRatio("16:9")}
                  className={`p-2.5 size-13 bg-white/6 rounded transition-all ring-2 ring-transparent cursor-pointer ${aspectRatio === "16:9" ? "ring-violet-500/50 bg-white/10" : ""}`}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Generator;
