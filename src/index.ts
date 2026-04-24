import { ScriptConverter } from './converter';
import { ConvertScriptOptions, ConvertScriptResult, ConversionOptions } from './types';
import { detectScriptType } from './detectors/scriptDetector';

export function convertScript(options: ConvertScriptOptions): ConvertScriptResult {
  const converter = new ScriptConverter();

  const conversionOptions: ConversionOptions = {
    fileName: options.fileName || 'script.py',
    content: options.input,
    targetPlatform: options.targetPlatform || 'qinglong',
    enableShebangFix: options.enableShebangFix !== false,
    enableNotifyFix: options.enableNotifyFix !== false
  };

  const result = converter.convert(conversionOptions);

  return {
    success: result.success,
    output: result.convertedContent,
    scriptType: result.scriptType,
    appliedRules: result.appliedRules,
    warnings: result.warnings,
    errors: result.errors
  };
}

export function detectType(content: string, fileName?: string): string {
  return detectScriptType(fileName || 'script.py', content);
}

export { ScriptConverter };
export * from './types';
