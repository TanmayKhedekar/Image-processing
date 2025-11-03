export type RuleTemplate = {
  width: number;
  height: number;
  min_kb: number;
  max_kb: number;
  format: 'jpg' | 'png';
  ruleText: string;
};

export const ruleTemplates: Record<string, RuleTemplate> = {
  photo: {width: 200, height: 230, min_kb: 20, max_kb: 50, format: 'jpg', ruleText: 'Dimensions 200x230px, Size 20–50KB, JPG format'},
  signature: {width: 140, height: 60, min_kb: 10, max_kb: 20, format: 'jpg', ruleText: 'Dimensions 140x60px, Size 10–20KB, JPG format'},
  thumb: {width: 140, height: 60, min_kb: 20, max_kb: 50, format: 'jpg', ruleText: 'Dimensions 140x60px, Size 20–50KB, JPG format'},
  declaration: {width: 800, height: 300, min_kb: 50, max_kb: 100, format: 'jpg', ruleText: 'Dimensions 800x300px, Size 50–100KB, JPG format'},
};

export const presetOptions = [
  {value: 'custom', label: 'Custom Rules'},
  {value: 'photo', label: 'Photograph'},
  {value: 'signature', label: 'Signature'},
  {value: 'thumb', label: 'Thumb Impression'},
  {value: 'declaration', label: 'Handwritten Declaration'},
];
