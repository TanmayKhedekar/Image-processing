'use client';

import {useEffect, useState, useTransition} from 'react';
import {useFormState} from 'react-dom';
import {useToast} from '@/hooks/use-toast';
import type {AiPoweredImageOptimizationOutput} from '@/ai/flows/ai-powered-image-optimization';
import {aiPoweredImageOptimization} from '@/ai/flows/ai-powered-image-optimization';
import {intelligentSpecParsing} from '@/ai/flows/intelligent-spec-parsing';
import {fileToBase64} from '@/lib/utils';
import {ruleTemplates} from '@/lib/rule-templates';
import {RulesInput} from './rules-input';
import {FileUploader} from './file-uploader';
import {ResultCard} from './result-card';
import {ImagePreview} from './image-preview';
import {Button} from '@/components/ui/button';
import {LoadingSpinner} from '@/components/icons';
import {Card, CardContent} from '@/components/ui/card';
import {ScanSearch} from 'lucide-react';

type FormState = {
  status: 'idle' | 'success' | 'error';
  result: AiPoweredImageOptimizationOutput | null;
  error: string | null;
  timestamp: number;
};

const initialState: FormState = {
  status: 'idle',
  result: null,
  error: null,
  timestamp: Date.now(),
};

export function SpecSnapApp() {
  const [file, setFile] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [formState, formAction] = useFormState(processImageAction, initialState);
  const {toast} = useToast();

  useEffect(() => {
    if (!file) {
      setOriginalImagePreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    setOriginalImagePreview(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  useEffect(() => {
    if (formState.status === 'error' && formState.error) {
      toast({
        variant: 'destructive',
        title: 'Processing Failed',
        description: formState.error,
      });
    }
  }, [formState, toast]);

  const handleFormSubmit = (formData: FormData) => {
    if (!file) {
      toast({
        variant: 'destructive',
        title: 'No file selected',
        description: 'Please upload an image file to process.',
      });
      return;
    }
    formData.append('imageFile', file);
    startTransition(() => {
      formAction(formData);
    });
  };

  const handleReset = () => {
    setFile(null);
    // This is a way to reset useFormState
    startTransition(() => formAction(new FormData()));
  };

  const isProcessing = isPending;
  const showResult = formState.status === 'success' && formState.result;

  return (
    <form action={handleFormSubmit} className="w-full">
      <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-6 rounded-lg border bg-card p-6 shadow-sm">
          <RulesInput isDisabled={isProcessing} />
          <FileUploader onFileChange={setFile} file={file} isDisabled={isProcessing} />
          <Button type="submit" size="lg" disabled={isProcessing || !file}>
            {isProcessing ? <LoadingSpinner className="mr-2 h-5 w-5" /> : <ScanSearch />}
            {isProcessing ? 'Processing...' : 'Process Image'}
          </Button>
        </div>

        <div className="flex items-center justify-center rounded-lg border bg-card p-6 shadow-sm transition-all duration-300">
          {isProcessing && (
            <div className="flex flex-col items-center gap-4 text-center">
              <LoadingSpinner className="h-12 w-12 text-primary" />
              <h3 className="font-headline text-2xl font-semibold">AI at Work...</h3>
              <p className="text-muted-foreground">Optimizing your image. This may take a moment.</p>
            </div>
          )}

          {!isProcessing && showResult && formState.result && (
            <div className="w-full space-y-6">
              <ImagePreview originalImage={originalImagePreview} processedImage={formState.result.image_base64} />
              <ResultCard result={formState.result} onReset={handleReset} />
            </div>
          )}

          {!isProcessing && !showResult && (
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="rounded-full border-8 border-dashed border-border p-8">
                <ScanSearch className="h-16 w-16 text-muted-foreground" />
              </div>
              <h3 className="font-headline text-2xl font-semibold">Awaiting Instructions</h3>
              <p className="text-muted-foreground">Your processed image will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}

async function processImageAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const imageFile = formData.get('imageFile') as File;
  const rulePreset = formData.get('rulePreset') as string;
  const ruleText = formData.get('ruleText') as string;

  if (!imageFile) {
    if (_prevState.status === 'idle') return initialState; // Initial render, do nothing
    // This case happens on reset
    return {...initialState, timestamp: Date.now()};
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowedTypes.includes(imageFile.type)) {
    return {
      status: 'error',
      error: `Unsupported file type: ${imageFile.type}. Please upload a JPG, PNG, or WEBP file. PDF is not yet supported.`,
      result: null,
      timestamp: Date.now(),
    };
  }

  try {
    const image_base64 = await fileToBase64(imageFile);

    let specs;
    if (rulePreset === 'custom') {
      if (!ruleText.trim()) {
        throw new Error('Custom rules are selected, but the rule text is empty.');
      }
      specs = await intelligentSpecParsing({ruleText});
    } else {
      const template = ruleTemplates[rulePreset];
      if (!template) {
        throw new Error(`Invalid preset selected: ${rulePreset}`);
      }
      specs = {
        width: template.width,
        height: template.height,
        minKb: template.min_kb,
        maxKb: template.max_kb,
        format: template.format,
      };
    }

    const result = await aiPoweredImageOptimization({
      image_base64,
      width: specs.width,
      height: specs.height,
      max_kb: specs.maxKb,
      format: specs.format,
    });

    if (result.file_size_kb > specs.maxKb) {
      return {
        status: 'error',
        error: `AI could not meet the size requirement. Final size is ${result.file_size_kb.toFixed(
          2
        )} KB, but max allowed is ${specs.maxKb} KB. Try relaxing the rules.`,
        result: null,
        timestamp: Date.now(),
      };
    }

    return {status: 'success', result, error: null, timestamp: Date.now()};
  } catch (e) {
    console.error(e);
    const error = e instanceof Error ? e.message : 'An unknown error occurred.';
    return {status: 'error', error, result: null, timestamp: Date.now()};
  }
}
