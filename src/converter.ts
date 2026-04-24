import { ConversionRule, ConversionOptions, ConversionResult, ScriptType } from './types';
import { detectScriptType } from './detectors/scriptDetector';
import { conversionRules, createShebangRule, pythonNotifyImport } from './rules';

export class ScriptConverter {
  private rules: ConversionRule[];

  constructor(customRules?: ConversionRule[]) {
    this.rules = customRules || conversionRules;
  }

  convert(options: ConversionOptions): ConversionResult {
    const result: ConversionResult = {
      success: false,
      originalContent: options.content,
      convertedContent: '',
      fileName: options.fileName,
      scriptType: 'unknown',
      appliedRules: [],
      warnings: [],
      errors: []
    };

    try {
      result.scriptType = detectScriptType(options.fileName, options.content);

      const applicableRules = this.getApplicableRules(result.scriptType);

      let convertedContent = options.content;

      for (const rule of applicableRules) {
        try {
          const beforeContent = convertedContent;
          convertedContent = this.applyRule(rule, convertedContent, result.scriptType);

          if (beforeContent !== convertedContent && !result.appliedRules.includes(rule.name)) {
            result.appliedRules.push(rule.name);
          }
        } catch (error) {
          result.warnings.push(`Rule ${rule.name} failed: ${error}`);
        }
      }

      if (options.enableShebangFix !== false) {
        convertedContent = this.fixShebang(convertedContent, result.scriptType);
      }

      if (options.enableNotifyFix !== false && result.scriptType === 'python') {
        convertedContent = this.ensureNotifyImport(convertedContent);
      }

      convertedContent = this.postProcess(convertedContent, result.scriptType);

      result.convertedContent = convertedContent;
      result.success = true;

    } catch (error) {
      result.errors.push(`Conversion failed: ${error}`);
    }

    return result;
  }

  private getApplicableRules(scriptType: ScriptType): ConversionRule[] {
    return this.rules.filter(rule => rule.applicableTo.includes(scriptType));
  }

  private applyRule(rule: ConversionRule, content: string, scriptType: ScriptType): string {
    if (typeof rule.replacement === 'function') {
      return content.replace(rule.pattern, (match, ...args) =>
        (rule.replacement as (match: string, ...args: unknown[]) => string)(match, scriptType, ...args)
      );
    }
    return content.replace(rule.pattern, rule.replacement);
  }

  private fixShebang(content: string, scriptType: ScriptType): string {
    const SHEBANGS: Record<ScriptType, string> = {
      python: '#!/usr/bin/env python3',
      javascript: '#!/usr/bin/env node',
      shell: '#!/bin/bash',
      typescript: '#!/usr/bin/env node',
      unknown: ''
    };

    const lines = content.split('\n');
    const targetShebang = SHEBANGS[scriptType];

    if (!targetShebang) {
      return content;
    }

    if (lines[0].startsWith('#!')) {
      if (lines[0] !== targetShebang) {
        lines[0] = targetShebang;
        if (!this.containsRule('shebang')) {
          this.rules.push(createShebangRule());
        }
        return lines.join('\n');
      }
    } else {
      lines.unshift(targetShebang);
      if (!this.containsRule('shebang')) {
        this.rules.push(createShebangRule());
      }
      return lines.join('\n');
    }

    return content;
  }

  private containsRule(ruleName: string): boolean {
    return this.rules.some(r => r.name === ruleName);
  }

  private ensureNotifyImport(content: string): string {
    if (!content.includes('import notify') && !content.includes('from notify')) {
      const lines = content.split('\n');
      let importAdded = false;

      for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();
        if (line.startsWith('import ') && !line.startsWith('import notify')) {
          lines.splice(i + 1, 0, 'import notify');
          importAdded = true;
          break;
        }
        if (line.startsWith('from ')) {
          continue;
        }
      }

      if (!importAdded) {
        lines.splice(0, 0, 'import notify');
      }

      return lines.join('\n');
    }
    return content;
  }

  private postProcess(content: string, scriptType: ScriptType): string {
    let result = content;

    if (!result.endsWith('\n')) {
      result += '\n';
    }

    if (scriptType === 'python') {
      result = result.replace(/^#\s*\*_\s*coding.*?\*_\s*$/m, '# -*- coding:utf-8 -*-');
    }

    return result;
  }
}

export function convertScript(options: ConversionOptions): ConversionResult {
  const converter = new ScriptConverter();
  return converter.convert(options);
}
