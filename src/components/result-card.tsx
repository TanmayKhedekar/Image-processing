'use client';

import type {AiPoweredImageOptimizationOutput} from '@/ai/flows/ai-powered-image-optimization';
import {Card, CardContent, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {CheckCircle2, Download, RefreshCw, AlertTriangle} from 'lucide-react';

type ResultCardProps = {
  result: AiPoweredImageOptimizationOutput;
  onReset: () => void;
};

export function ResultCard({result, onReset}: ResultCardProps) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = result.image_base64;
    link.download = `specsnap-processed.${result.format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const validationItems = [
    {label: 'Dimensions', value: `${result.width} x ${result.height} px`},
    {label: 'Size', value: `${result.file_size_kb.toFixed(2)} KB`},
    {label: 'Format', value: result.format.toUpperCase()},
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-lg flex items-center gap-2">
            <CheckCircle2 className="h-6 w-6 text-green-500" />
            Validation Successful
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            {validationItems.map((item) => (
              <li key={item.label} className="flex justify-between">
                <span className="text-muted-foreground">{item.label}:</span>
                <span className="font-medium">{item.value}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <div className="grid grid-cols-2 gap-4">
        <Button onClick={handleDownload} className="bg-accent text-accent-foreground hover:bg-accent/90">
          <Download className="mr-2" />
          Download
        </Button>
        <Button variant="outline" onClick={onReset}>
          <RefreshCw className="mr-2" />
          Try Another
        </Button>
      </div>
    </div>
  );
}
