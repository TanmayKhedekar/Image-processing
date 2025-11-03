import Image from 'next/image';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';

type ImagePreviewProps = {
  originalImage: string | null;
  processedImage: string | null;
};

export function ImagePreview({originalImage, processedImage}: ImagePreviewProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <h3 className="text-center font-semibold text-muted-foreground">Original</h3>
        <div className="aspect-square w-full overflow-hidden rounded-md border bg-muted/20">
          {originalImage && (
            <Image
              src={originalImage}
              alt="Original image preview"
              width={300}
              height={300}
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-center font-semibold text-muted-foreground">Processed</h3>
        <div className="aspect-square w-full overflow-hidden rounded-md border border-primary/50 bg-muted/20">
          {processedImage && (
            <Image
              src={processedImage}
              alt="Processed image preview"
              width={300}
              height={300}
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>
    </div>
  );
}
