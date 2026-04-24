import { ConversionRule, ScriptType } from '../types';

const ALL_TYPES: ScriptType[] = ['python', 'javascript', 'shell', 'typescript'];

export const lineEndingRule: ConversionRule = {
  name: 'lineEnding',
  description: 'Convert Windows CRLF to Linux LF',
  pattern: /\r\n/g,
  replacement: '\n',
  applicableTo: ALL_TYPES
};

export const pathSeparatorRule: ConversionRule = {
  name: 'pathSeparator',
  description: 'Convert Windows path separators to Linux',
  pattern: /([a-zA-Z]):[/\\](?:[\w\-. ]*[/\\]*)+/g,
  replacement: (match: string) => {
    const driveLetter = match[0].toLowerCase();
    const pathPart = match.slice(2).replace(/\\/g, '/').replace(/\/+/g, '/');
    return '/' + driveLetter + pathPart;
  },
  applicableTo: ALL_TYPES
};

export const envVarRule: ConversionRule = {
  name: 'envVar',
  description: 'Convert Windows environment variables to Linux format',
  pattern: /%([^%]+)%/g,
  replacement: (match: string) => '$' + match.slice(1, -1),
  applicableTo: ALL_TYPES
};

export function createShebangRule(): ConversionRule {
  const SHEBANGS: Record<ScriptType, string> = {
    python: '#!/usr/bin/env python3',
    javascript: '#!/usr/bin/env node',
    shell: '#!/bin/bash',
    typescript: '#!/usr/bin/env node',
    unknown: ''
  };

  return {
    name: 'shebang',
    description: 'Standardize shebang for different script types',
    pattern: /^#!.*$/m,
    replacement: (match: string, scriptType: ScriptType) => {
      return SHEBANGS[scriptType] || match;
    },
    applicableTo: ALL_TYPES
  };
}

export const pythonNotifyRule: ConversionRule = {
  name: 'pythonNotify',
  description: 'Convert Python notification module imports',
  pattern: /from\s+sendNotify\s+import\s+sendNotify/gi,
  replacement: 'import notify',
  applicableTo: ['python']
};

export const pythonNotifySendRule: ConversionRule = {
  name: 'pythonNotifySend',
  description: 'Convert sendNotify.send to notify.send',
  pattern: /sendNotify\.send\s*\(/gi,
  replacement: 'notify.send(',
  applicableTo: ['python']
};

export const pythonNotifyImport: ConversionRule = {
  name: 'pythonNotifyImport',
  description: 'Add import notify if not present',
  pattern: /(import\s+(?!notify)(?:\w+,?\s*)+)/gi,
  replacement: (match: string) => {
    if (!match.toLowerCase().includes('notify')) {
      return `${match}\nimport notify`;
    }
    return match;
  },
  applicableTo: ['python']
};

export const conversionRules: ConversionRule[] = [
  lineEndingRule,
  pathSeparatorRule,
  envVarRule,
  pythonNotifyRule,
  pythonNotifySendRule
];
