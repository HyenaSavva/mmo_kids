import { useMemo } from "react";
import { supabase } from "@/shared/api/supabase";

interface UseSupabaseImageOptions {
  /** Bucket name în Supabase Storage */
  bucketName?: string;
  /** Imaginea default dacă nu există sau este null */
  fallbackImage?: string;
  /** Imaginea default în caz de eroare */
  errorFallback?: string;
}

/**
 * Hook universal pentru a obține URL-uri publice din Supabase Storage
 *
 * @param imagePath - Path-ul imaginii în bucket (poate fi null)
 * @param options - Opțiuni de configurare
 * @returns URL-ul public al imaginii sau fallback
 *
 * @example
 * ```tsx
 * const imageUrl = useSupabaseImage(family.cover_image);
 * const avatarUrl = useSupabaseImage(user.avatar_url, {
 *   bucketName: 'avatars',
 *   fallbackImage: '/img/default-avatar.png'
 * });
 * ```
 */
export const useSupabaseImage = (
  imagePath: string | null | undefined,
  options: UseSupabaseImageOptions = {}
): string => {
  const {
    bucketName = "img.bucket",
    fallbackImage = "/img/parents.png",
    errorFallback = "/img/family.png",
  } = options;

  return useMemo(() => {
    if (!imagePath || typeof imagePath !== "string") {
      return fallbackImage;
    }

    try {
      const {
        data: { publicUrl },
      } = supabase.storage.from(bucketName).getPublicUrl(imagePath);

      return publicUrl || fallbackImage;
    } catch (error) {
      console.error(
        `Error getting public URL from bucket ${bucketName}:`,
        error
      );
      return errorFallback;
    }
  }, [imagePath, bucketName, fallbackImage, errorFallback]);
};

export const useFamilyImage = (
  imagePath: string | null | undefined
): string => {
  return useSupabaseImage(imagePath, {
    bucketName: "img.bucket",
    fallbackImage: "/img/parents.png",
    errorFallback: "/img/family.png",
  });
};

export const useAvatarImage = (
  imagePath: string | null | undefined
): string => {
  return useSupabaseImage(imagePath, {
    bucketName: "avatars",
    fallbackImage: "/img/default-avatar.png",
    errorFallback: "/img/default-avatar.png",
  });
};

export const useQuestImage = (imagePath: string | null | undefined): string => {
  return useSupabaseImage(imagePath, {
    bucketName: "img.bucket",
    fallbackImage: "/img/default-quest.png",
    errorFallback: "/img/default-quest.png",
  });
};

type UseImageProps = (bucket: string, folder: string, image: string) => string;

export const useImage: UseImageProps = (bucket, folder, image) => {
  return useMemo(() => {
    try {
      const {
        data: { publicUrl },
      } = supabase.storage.from(bucket).getPublicUrl(`${folder}/${image}`);
      return publicUrl;
    } catch (error) {
      console.error(`Error getting image from bucket ${bucket}:`, error);
      return "/img/default-avatar.png";
    }
  }, [bucket, folder, image]);
};
