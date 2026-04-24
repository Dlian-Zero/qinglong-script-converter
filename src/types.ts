export type ScriptType = 'python' | 'javascript' | 'shell' | 'typescript' | 'unknown';

export interface ConversionRule {
  name: string;
  description: string;
  pattern: RegExp;
  replacement: string | ((match: string, ...args: unknown[]) => string);
  applicableTo: ScriptType[];
}

export interface DetectionResult {
  type: ScriptType;
  confidence: number;
  reasons: string[];
}

export interface ConversionResult {
  success: boolean;
  originalContent: string;
  convertedContent: string;
  fileName: string;
  scriptType: ScriptType;
  appliedRules: string[];
  warnings: string[];
  errors: string[];
}

export interface ConversionOptions {
  fileName: string;
  content: string;
  targetPlatform?: 'qinglong' | 'linux' | 'windows';
  enableShebangFix?: boolean;
  enableNotifyFix?: boolean;
}

export interface ConvertScriptOptions {
  input: string;
  fileName?: string;
  targetPlatform?: 'qinglong' | 'linux' | 'windows';
  enableShebangFix?: boolean;
  enableNotifyFix?: boolean;
}

export interface ConvertScriptResult {
  success: boolean;
  output: string;
  scriptType: ScriptType;
  appliedRules: string[];
  warnings: string[];
  errors: string[];
}

export interface ConversionStats {
  lineEndingFixed: number;
  pathFixed: number;
  envVarFixed: number;
  shebangAdded: boolean;
  notifyAdapted: boolean;
}
