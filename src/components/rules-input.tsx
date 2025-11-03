'use client';

import {useState, useEffect} from 'react';
import {Label} from '@/components/ui/label';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Textarea} from '@/components/ui/textarea';
import {ruleTemplates, presetOptions} from '@/lib/rule-templates';

type RulesInputProps = {
  isDisabled?: boolean;
};

export function RulesInput({isDisabled}: RulesInputProps) {
  const [preset, setPreset] = useState('custom');
  const [ruleText, setRuleText] = useState('');

  useEffect(() => {
    if (preset === 'custom') {
      setRuleText('');
    } else if (ruleTemplates[preset]) {
      setRuleText(ruleTemplates[preset].ruleText);
    }
  }, [preset]);

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="rule-preset">1. Choose a Preset or Enter Custom Rules</Label>
        <Select name="rulePreset" value={preset} onValueChange={setPreset} disabled={isDisabled}>
          <SelectTrigger id="rule-preset">
            <SelectValue placeholder="Select a preset" />
          </SelectTrigger>
          <SelectContent>
            {presetOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Textarea
          name="ruleText"
          id="rule-text"
          placeholder="e.g., Dimensions 200x230px, Size 20–50KB, JPG format"
          className="min-h-[100px] font-mono text-sm"
          value={ruleText}
          onChange={(e) => setRuleText(e.target.value)}
          readOnly={preset !== 'custom'}
          disabled={isDisabled}
        />
      </div>
    </div>
  );
}
