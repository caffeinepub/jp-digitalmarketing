import { useQuery } from '@tanstack/react-query';

/**
 * Hook to check if a static asset is available at the given URL.
 * 
 * @param assetPath - The path to the static asset (e.g., '/downloads/file.pdf')
 * @returns Object with isAvailable boolean and isChecking loading state
 */
export function useStaticAssetAvailable(assetPath: string) {
  const { data: isAvailable = false, isLoading: isChecking } = useQuery({
    queryKey: ['static-asset-check', assetPath],
    queryFn: async () => {
      try {
        const response = await fetch(assetPath, { method: 'HEAD' });
        return response.ok;
      } catch {
        return false;
      }
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    retry: false,
  });

  return {
    isAvailable,
    isChecking,
  };
}
