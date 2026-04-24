import { ScriptType, DetectionResult } from '../types';

const EXTENSION_MAP: Record<string, ScriptType> = {
  'py': 'python',
  'js': 'javascript',
  'mjs': 'javascript',
  'sh': 'shell',
  'ts': 'typescript'
};

const SHEBANG_PATTERNS: Record<string, ScriptType> = {
  'python': 'python',
  'python3': 'python',
  'node': 'javascript',
  'bash': 'shell',
  'sh': 'shell'
};

export function detectScriptType(fileName: string, content: string): ScriptType {
  const result = detect(fileName, content);
  return result.type;
}

export function detect(fileName: string, content: string): DetectionResult {
  const reasons: string[] = [];
  let confidence = 0;

  const ext = fileName.split('.').pop()?.toLowerCase() || '';
  const firstLine = content.split('\n')[0] || '';

  if (ext && EXTENSION_MAP[ext]) {
    confidence += 0.6;
    reasons.push(`File extension: .${ext}`);
  }

  if (firstLine.startsWith('#!')) {
    const shebangMatch = firstLine.match(/#!\/.*?\/(\w+)/);
    if (shebangMatch) {
      const interpreter = shebangMatch[1].toLowerCase();
      if (SHEBANG_PATTERNS[interpreter]) {
        confidence += 0.3;
        reasons.push(`Shebang indicates ${SHEBANG_PATTERNS[interpreter]}`);
      }
    }

    if (firstLine.includes('python')) {
      confidence += 0.2;
      reasons.push('Shebang contains python');
    } else if (firstLine.includes('node')) {
      confidence += 0.2;
      reasons.push('Shebang contains node');
    } else if (firstLine.includes('bash')) {
      confidence += 0.2;
      reasons.push('Shebang contains bash');
    }
  }

  if (content.includes('def ') && ext === 'py') {
    confidence += 0.1;
    reasons.push('Contains Python function definitions');
  }

  if (content.includes('import ') && ['js', 'ts'].includes(ext)) {
    confidence += 0.1;
    reasons.push('Contains ES6 import statements');
  }

  if (content.includes('const ') || content.includes('let ') || content.includes('function ')) {
    if (!['js', 'ts'].includes(ext)) {
      confidence += 0.1;
      reasons.push('Contains JavaScript keywords');
    }
  }

  let type: ScriptType = 'unknown';
  if (ext && EXTENSION_MAP[ext]) {
    type = EXTENSION_MAP[ext];
  } else if (confidence > 0.5) {
    if (reasons.some(r => r.toLowerCase().includes('python'))) {
      type = 'python';
    } else if (reasons.some(r => r.toLowerCase().includes('node'))) {
      type = 'javascript';
    } else if (reasons.some(r => r.toLowerCase().includes('bash'))) {
      type = 'shell';
    }
  }

  return { type, confidence, reasons };
}
