import { useStaticAssetAvailable } from '@/hooks/useStaticAssetAvailable';
import { User } from 'lucide-react';

interface FounderPhotoProps {
  className?: string;
  alt?: string;
}

export default function FounderPhoto({ 
  className = '', 
  alt = 'Jigyasa Panwar - Founder of Jp Digitalmarketing' 
}: FounderPhotoProps) {
  const photoPath = '/assets/generated/founder-photo.dim_800x800.png';
  const { isAvailable, isChecking } = useStaticAssetAvailable(photoPath);

  if (isChecking) {
    return (
      <div className={`flex items-center justify-center bg-muted rounded-lg ${className}`}>
        <div className="animate-pulse flex flex-col items-center gap-2 p-8">
          <User className="h-16 w-16 text-muted-foreground/50" />
          <span className="text-sm text-muted-foreground">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAvailable) {
    return (
      <div className={`flex items-center justify-center bg-muted rounded-lg border-2 border-dashed border-border ${className}`}>
        <div className="flex flex-col items-center gap-2 p-8 text-center">
          <User className="h-16 w-16 text-muted-foreground/50" />
          <span className="text-sm text-muted-foreground">Founder Photo</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={photoPath}
      alt={alt}
      className={`img-smooth ${className}`}
    />
  );
}
