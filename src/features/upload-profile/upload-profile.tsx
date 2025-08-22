import { Button, ProgressBar } from "@/shared/ui";
import { supabase } from "@/shared/api";
import { useState, useCallback } from "react";
import { useAuth } from "@/entities/auth";

const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ALLOWED_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "gif"];

interface UploadState {
  file: File | null;
  isUploading: boolean;
  progress: number;
  error: string | null;
  success: boolean;
}

const getFileExtension = (file: File): string => {
  return file.name.split(".").pop()?.toLowerCase() || "";
};

const validateFile = (file: File): string | null => {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return `Tip fișier neacceptat. Folosește: ${ALLOWED_EXTENSIONS.join(", ")}`;
  }

  const extension = getFileExtension(file);
  if (!ALLOWED_EXTENSIONS.includes(extension)) {
    return `Extensie neacceptată: .${extension}`;
  }

  if (file.size > MAX_FILE_SIZE) {
    return `Fișierul este prea mare. Limita: ${
      MAX_FILE_SIZE / (1024 * 1024)
    }MB`;
  }

  return null;
};

export const UploadProfile = () => {
  const { user, isAuthenticated } = useAuth();

  const [uploadState, setUploadState] = useState<UploadState>({
    file: null,
    isUploading: false,
    progress: 0,
    error: null,
    success: false,
  });

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];

      if (!file) {
        setUploadState((prev) => ({ ...prev, file: null, error: null }));
        return;
      }

      // Validează fișierul
      const validationError = validateFile(file);
      if (validationError) {
        setUploadState((prev) => ({
          ...prev,
          file: null,
          error: validationError,
          success: false,
        }));
        return;
      }

      // Fișier valid
      setUploadState((prev) => ({
        ...prev,
        file,
        error: null,
        success: false,
      }));
    },
    []
  );

  const handleUpload = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      if (!uploadState.file || !user?.id || !isAuthenticated) {
        setUploadState((prev) => ({
          ...prev,
          error: "Fișier sau utilizator lipsă",
        }));
        return;
      }

      setUploadState((prev) => ({
        ...prev,
        isUploading: true,
        progress: 0,
        error: null,
      }));

      try {
        const fileExt = getFileExtension(uploadState.file);
        const fileName = `${user.id}.${fileExt}`;
        const filePath = `avatars/${fileName}`;

        const { error } = await supabase.storage
          .from("images")
          .upload(filePath, uploadState.file, {
            cacheControl: "3600",
            upsert: false,
          });

        if (error) {
          throw new Error(error.message);
        }

        for (let i = 0; i <= 100; i += 10) {
          setUploadState((prev) => ({ ...prev, progress: i }));
          await new Promise((resolve) => setTimeout(resolve, 50));
        }

        // Success
        setUploadState((prev) => ({
          ...prev,
          isUploading: false,
          progress: 100,
          success: true,
          file: null, // Reset file după upload
        }));

        // Reset success message după 3 secunde
        setTimeout(() => {
          setUploadState((prev) => ({ ...prev, success: false, progress: 0 }));
        }, 3000);
      } catch (error) {
        console.error("Upload error:", error);
        setUploadState((prev) => ({
          ...prev,
          isUploading: false,
          progress: 0,
          error: error instanceof Error ? error.message : "Eroare necunoscută",
        }));
      }
    },
    [uploadState.file, user?.id, isAuthenticated]
  );

  if (!isAuthenticated) {
    return (
      <div className="flex flex-col gap-2 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <p className="text-yellow-800">
          Trebuie să fii autentificat pentru a încărca imagini.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleUpload} className="flex flex-col gap-3">
      {/* Progress Bar - doar dacă uploadează */}
      {uploadState.isUploading && (
        <div className="space-y-2">
          <ProgressBar progress={uploadState.progress} className="h-2" />
          <p className="text-sm text-gray-600 text-center">
            Încărcare... {uploadState.progress}%
          </p>
        </div>
      )}

      {/* File Input */}
      <div className="space-y-2">
        <input
          type="file"
          accept={ALLOWED_FILE_TYPES.join(",")}
          onChange={handleFileChange}
          disabled={uploadState.isUploading}
          className={`
            w-full p-2 rounded border text-sm
            ${
              uploadState.isUploading
                ? "bg-gray-100 cursor-not-allowed"
                : "bg-blue-500 text-white hover:bg-blue-600 cursor-pointer"
            }
          `}
        />
        <p className="text-xs text-gray-500">
          Tipuri acceptate: {ALLOWED_EXTENSIONS.join(", ")} • Max:{" "}
          {MAX_FILE_SIZE / (1024 * 1024)}MB
        </p>
      </div>

      {/* Error Message */}
      {uploadState.error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">❌ {uploadState.error}</p>
        </div>
      )}

      {/* Success Message */}
      {uploadState.success && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-700 text-sm">
            ✅ Avatar încărcat cu succes!
          </p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        disabled={!uploadState.file || uploadState.isUploading}
        className={`
          ${
            !uploadState.file || uploadState.isUploading
              ? "opacity-50 cursor-not-allowed"
              : "hover:bg-blue-600"
          }
        `}
      >
        {uploadState.isUploading ? "⏳ Încărcare..." : "💾 Salvează Avatar"}
      </Button>
    </form>
  );
};
