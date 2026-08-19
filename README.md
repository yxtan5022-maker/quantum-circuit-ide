# Quantum Circuit IDE

图形化量子线路编辑器 - VS Code 扩展插件

## 功能特性

- **可视化编辑** - 点击网格放置量子门，直观构建量子线路
- **实时代码生成** - 自动生成 Qiskit Python 代码
- **一键插入** - 将生成的代码直接插入到当前编辑器
- **键盘快捷键** - H/X/Y/Z/S/T 快速选择量子门
- **支持的量子门**:
  - 单量子比特: H, X, Y, Z, S, T, I
  - 多量子比特: CNOT, CZ, SWAP
  - 测量: Measure All

## 安装方法

1. 克隆仓库
2. 运行 `npm install`
3. 运行 `npm run compile`
4. 在 VS Code 中按 `F5` 启动调试
5. 或使用 `Ctrl+Shift+P` → `Developer: Install Extension from Location...` 选择项目文件夹

## 使用方法

1. 按 `Ctrl+Shift+Q` 打开量子线路编辑器
2. 从左侧选择量子门（或按 H/X/Y/Z/S/T 键）
3. 点击网格放置门
4. 点击 "Generate" 生成代码
5. 点击 "Insert" 将代码插入到编辑器

## 快捷键

| 快捷键 | 功能 |
|--------|------|
| `Ctrl+Shift+Q` | 打开编辑器 |
| `H/X/Y/Z/S/T/I` | 选择量子门 |
| `Esc` | 取消选择 |
| `Ctrl+Enter` | 插入代码 |
| `Delete/Backspace` | 删除最后放置的门 |

## 开发

```bash
npm install
npm run compile
npm run watch  # 开发模式
```

## 技术栈

- TypeScript
- VS Code Webview API
- Qiskit (代码生成)

## License

MIT
