# magpie-plugins

面向 [Magpie](https://github.com/yetone/magpie) 的独立插件与工具集（零依赖 Node.js 22+ workspace，各子包独立维护版本与安装入口）。

## 包含工具包

| 包 | 版本 | 用途 | 安装/运行方式 |
| --- | --- | --- | --- |
| [`new-api`](packages/new-api/README.md) | `0.2.0` | 单插件管理多站点 New API 实例，提供独立账号池、固定组模型别名与发送校验 | 通过 `manage.mjs install` 安装后用 `add/list/set/remove` 管理实例 |
| [`quota-collector`](packages/quota-collector/README.md) | `0.1.0` | 本地采集脱敏额度与 token 使用证据（不自动上传、不设自启） | 独立 CLI，按需运行 |

> 接口尚处于 `0.x` 阶段；本仓库未发布 npm，仓库根目录本身不是自动安装入口。

## 快速开始与测试

```bash
git clone https://github.com/klarkxy/magpie-plugins.git
cd magpie-plugins
npm run check
npm test
```

未设置真实宿主环境变量（`MAGPIE_EXE` / `MAGPIE_HOST` / `MAGPIE_BUN`）时，三个 native 测试会显式跳过；完整宿主演练说明见 [`docs/verification.md`](docs/verification.md)。

## 安全与仓库约定

- 严禁提交真实站点配置、账号凭证、API Key 或导出的采集状态；所有示例仅使用保留域名与虚构占位值。
- 临时生成产物统一输出至已忽略的 `generated/` 目录。
- 实现依据与限制见 [`docs/source-review.md`](docs/source-review.md)，采集字段依据见 [`docs/quota-evidence.md`](docs/quota-evidence.md)。

## License

[MIT](LICENSE) · [NOTICE.md](NOTICE.md)
