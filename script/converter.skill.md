---
name: qinglong-script-converter
description: 将 Windows/Linux 脚本转换为青龙平台兼容格式
version: 1.0.0
---

# 青龙脚本转换器 (Qinglong Script Converter)

将 Windows 或 Linux 平台上的脚本转换为青龙(Qinglong)定时任务平台兼容的脚本。

## 使用方式

### 基本转换

直接在对话中粘贴脚本内容，说明需要转换：

```
请将以下脚本转换为青龙兼容格式：
[粘贴脚本内容]
```

### 指定文件类型

```
将以下 Python 脚本转换为青龙格式：
[粘贴内容]
```

## 转换规则

| 规则 | Windows/Linux | 转换后(青龙) |
|------|---------------|--------------|
| 换行符 | CRLF (\r\n) | LF (\n) |
| 路径分隔符 | \ | / |
| 环境变量 | %VAR% | $VAR |
| Shebang | 可选 | 根据类型规范化 |
| Python 通知 | sendNotify | notify |

## 支持的脚本类型

- Python (.py)
- JavaScript (.js, .mjs)
- Shell (.sh)
- TypeScript (.ts)

## 示例

**输入 (Windows 格式):**
```python
# -*- coding:utf-8 -*-
import requests\r\n
import sendNotify\r\n
\r\n
TOKEN = "%TOKEN%"\r\n
path = "C:\\data\\config.ini"\r\n
```

**输出 (青龙格式):**
```python
#!/usr/bin/env python3
# -*- coding:utf-8 -*-
import requests
import notify

TOKEN = "$TOKEN"
path = "/data/config.ini"
```

## 转换详情

转换完成后会显示：
- 检测到的脚本类型
- 应用的所有转换规则
- 转换后的完整代码
- 任何警告或注意事项

## 注意事项

1. 转换后会保留原始注释和代码逻辑
2. Windows 路径会转换为 Linux 格式，可能需要根据实际情况调整
3. 环境变量 %VAR% 转换为 $VAR 格式
4. Python 脚本会自动添加 `import notify`（如果缺失）
5. Shebang 行会根据脚本类型自动规范化
