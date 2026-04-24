# Qinglong Script Converter

<div align="center">

[![GitHub stars](https://img.shields.io/github/stars/whyour/qinglong-script-converter?style=social)](https://github.com/whyour/qinglong)
[![License](https://img.shields.io/github/license/whyour/qinglong)](https://github.com/whyour/qinglong)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18.0.0-green.svg)](https://nodejs.org/)

**将 Windows/Linux 脚本一键转换为青龙平台兼容格式**

</div>

---

## 功能特性

| 功能 | 描述 |
|------|------|
| 换行符转换 | 自动将 Windows CRLF (`\r\n`) 转换为 Linux LF (`\n`) |
| 路径格式转换 | 将 Windows 反斜杠路径 (`C:\path`) 转换为 Linux 正斜杠路径 (`/c/path`) |
| 环境变量转换 | 将 Windows 格式 (`%VAR%`) 转换为 Linux 格式 (`$VAR`) |
| Shebang 规范化 | 根据脚本类型自动添加/修正 shebang 行 |
| 通知模块适配 | Python 脚本自动适配青龙通知模块 |
| 多语言支持 | 支持 Python、JavaScript、Shell、TypeScript |

---

## 支持的脚本类型

| 语言 | 扩展名 | Shebang |
|------|--------|---------|
| Python | `.py` | `#!/usr/bin/env python3` |
| JavaScript | `.js`, `.mjs` | `#!/usr/bin/env node` |
| Shell | `.sh` | `#!/bin/bash` |
| TypeScript | `.ts` | `#!/usr/bin/env node` |

---

## 快速开始

### 安装依赖

```bash
npm install
```

### 基本使用

```typescript
import { convertScript } from './src/index';

const result = convertScript({
  input: `import requests\r\npath = "C:\\data\\config.ini"`,
  fileName: 'script.py'
});

console.log(result.output);
```

### 输出示例

**输入 (Windows 格式):**

```python
# -*- coding:utf-8 -*-
import requests\r\n
import sendNotify\r\n
\r\n
TOKEN = "%TOKEN%"\r\n
path = "C:\\data\\config.ini"\r\n
```

**输出 (青龙兼容格式):**

```python
#!/usr/bin/env python3
# -*- coding:utf-8 -*-
import requests
import notify

TOKEN = "$TOKEN"
path = "/c/data/config.ini"
```

---

## API 参考

### `convertScript(options)`

将脚本转换为青龙兼容格式。

**参数：**

| 参数 | 类型 | 默认值 | 描述 |
|------|------|--------|------|
| `input` | `string` | 必需 | 要转换的脚本内容 |
| `fileName` | `string` | `'script.py'` | 文件名（用于检测脚本类型） |
| `targetPlatform` | `'qinglong' \| 'linux' \| 'windows'` | `'qinglong'` | 目标平台 |
| `enableShebangFix` | `boolean` | `true` | 是否修复 shebang |
| `enableNotifyFix` | `boolean` | `true` | 是否适配通知模块 |

**返回值：**

```typescript
interface ConvertScriptResult {
  success: boolean;           // 转换是否成功
  output: string;             // 转换后的内容
  scriptType: ScriptType;     // 检测到的脚本类型
  appliedRules: string[];     // 应用的所有规则
  warnings: string[];         // 警告信息
  errors: string[];          // 错误信息
}
```

### `detectType(content, fileName?)`

检测脚本类型。

```typescript
import { detectType } from './src/index';

const type = detectType('import os\nprint("hello")', 'script.py');
// 返回: 'python'
```

---

## 转换规则详解

### 1. 换行符转换

| 源格式 | 目标格式 |
|--------|----------|
| CRLF (`\r\n`) | LF (`\n`) |

### 2. 路径格式转换

| 源格式 | 目标格式 |
|--------|----------|
| `C:\path\to\file` | `/c/path/to/file` |
| `D:\Scripts\test.js` | `/d/scripts/test.js` |

### 3. 环境变量转换

| 源格式 | 目标格式 |
|--------|----------|
| `%TOKEN%` | `$TOKEN` |
| `%API_KEY%` | `$API_KEY` |

### 4. Python 通知模块适配

| 源格式 | 目标格式 |
|--------|----------|
| `from sendNotify import sendNotify` | `import notify` |
| `sendNotify.send("title", "msg")` | `notify.send("title", "msg")` |

---

## 项目结构

```
qinglong-script-converter/
├── package.json
├── README.md
├── script/
│   └── converter.skill.md      # Skill 定义文件
└── src/
    ├── index.ts                 # 入口文件
    ├── types.ts                 # TypeScript 类型定义
    ├── converter.ts             # 核心转换逻辑
    ├── detectors/
    │   └── scriptDetector.ts    # 脚本类型检测
    └── rules/
        └── index.ts             # 转换规则定义
```

---

## 贡献

欢迎提交 Issue 和 Pull Request！

---

## 许可证

[MIT License](./LICENSE)

---

<div align="center">

**如果对你有帮助，请给个 ⭐ Star**

</div>
