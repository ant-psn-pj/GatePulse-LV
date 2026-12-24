# GatePulse LV

[English](#english) | [中文](#中文) | [日本語](#日本語)

---

## English

A lightweight, zero-dependency local web app for tracking **CHUNITHM Linked VERSE** gate unlock conditions and clear progress. Supports mobile remote access (LAN / Tailscale / any private tunnel), 4-language UI (`English` / `简体中文` / `繁體中文` / `日本語`), additive-only CHUNITHM-NET sync, and local Wiki relaxation checks.

### Features

- **Zero External Dependencies**: Runs on Node.js (`>= 18.14`) out of the box — no `npm install` required.
- **Cross-Platform**: Works natively on **macOS / Linux / Windows**.
- **Mobile-First + PWA**: Add to Home Screen on iPhone / Android for an app-like experience at the arcade.
- **Draft Editing + Live Multi-Device Sync (SSE)**: Changes stay as a draft with a floating **Save / Discard** bar to prevent accidental taps while scrolling, and sync live across open devices once saved.
- **Optional CHUNITHM-NET Manual Sync**:
  - Runs only when you click **Sync NET** or run `npm run sync` (no background polling).
  - **Limited Coverage Notice**: Due to CHUNITHM-NET limits, auto-sync can only read the latest 50 Play Log entries (Standard Course required) and Titles. It cannot reliably detect Class Band completion date (AIR), Favorites/Recommended folder picks (AMAZON / VERSE), National Battle (SUN), Team Course, Avatar parts, or Map clears — treat it as an assistant and check remaining items manually.
  - **Strictly Additive**: Never overwrites existing manual checks or earlier auto checks. Items are tagged as **`Manual`** or **`Auto`**, and filtered by each Gate's release date.
- **Local Wiki Sync**: Pure local Node.js fetcher to check for newly relaxed Gate spawn conditions or new Gates (manual **Sync Wiki** button + optional 7-day check, with domain/size/timeout guards and HTML escaping).
- **JSON Backup**: Saved locally to `data/progress.json`, with one-click JSON export and import.

### Requirements

- **Node.js `>= 18.14.0`** (LTS 20 / 22 recommended)

### Local Setup

#### 1. Clone the repository

```bash
git clone https://github.com/ant-psn-pj/GatePulse-LV.git
cd GatePulse-LV
```

#### 2. Configure CHUNITHM-NET credentials (Optional)

Skip this step if you only track progress manually. To enable **Sync NET**, copy `secret.example.json` in the project root, remove `.example` from the filename, and fill in your SEGA ID and password:

- **macOS / Linux**:
  ```bash
  cp secret.example.json <filename without .example>
  chmod 600 <local credential file>
  ```
- **Windows (PowerShell)**:
  ```powershell
  Copy-Item secret.example.json <filename without .example>
  ```

See `secret.example.json` for the expected format (the local credential file is ignored by `.gitignore` and never committed):

```json
{
  "segaId": "YOUR_SEGA_ID",
  "password": "YOUR_PASSWORD"
}
```

> If you have multiple Aime cards registered, add `"aimeIdx": 1` (0-indexed; defaults to `0`).

#### 3. Start the server

- **macOS / Linux**:
  ```bash
  npm start
  # Custom port:
  PORT=8080 npm start
  ```
- **Windows (PowerShell)**:
  ```powershell
  npm start
  # Custom port:
  $env:PORT=8080; npm start
  ```
- **Windows (CMD)**:
  ```cmd
  set PORT=8080 && npm start
  ```

The server listens on `0.0.0.0:3456` by default:
- Localhost: `http://localhost:3456`
- Same LAN (phone): `http://<your-LAN-IP>:3456`

#### 4. Mobile Remote Access (Optional — Tailscale Example)

> Tailscale is just one recommended option and is not required. Feel free to use WireGuard, ZeroTier, a home VPN, SSH tunneling, or LAN-only access.

1. Install and sign in to [Tailscale](https://tailscale.com/) on both your computer and phone.
2. Open `http://<your-Tailscale-IP-or-MagicDNS>:3456` on your phone browser.
3. If using userspace networking or `tailscale serve`:
   ```bash
   tailscale serve --bg --http=3456 http://127.0.0.1:3456
   ```
   *(On Windows, allow inbound TCP port `3456` on Private networks in Windows Firewall if needed.)*

### Commands & Environment Variables

| Command / Env Var | Description |
|---|---|
| `npm start` | Start the local web server (default port `3456`) |
| `npm run sync` | Run a one-shot additive CHUNITHM-NET sync via CLI |
| `npm run check-wiki` | Run a one-shot Wiki relaxation check via CLI |
| `PORT` | Listening port (default: `3456`) |
| `HOST` | Bind address (default: `0.0.0.0`) |
| `WIKI_AUTO_CHECK` | Set to `0` to disable the 7-day automatic Wiki check |

### Privacy & Security Notice

- **Never upload private files**: Do not upload your local credential file (copied from `secret.example.json`) or personal progress file (`data/progress.json`) to GitHub or any public site.
- **Ignored by default**: This repository ignores the local credential file, `data/progress.json`, and `data/wiki-cache.json` in `.gitignore`.
- **Private networks only**: Intended for localhost, LAN, or private VPN/Tailscale networks. Do not expose the port directly to the public internet.
- **No liability**: The author takes no responsibility for any credential or privacy leaks caused by manually editing `.gitignore`, force-committing (`git add -f`), or modifying the project.

### License

Licensed under the **[PolyForm Noncommercial License 1.0.0](./LICENSE)**. Free for personal noncommercial local use and modification; **commercial use is prohibited**.

### Copyright & Disclaimer

- `CHUNITHM`, `CHUNITHM-NET`, `Aime`, `SEGA ID`, and related names and trademarks are **©SEGA**.
- This is an unofficial personal local tracker and is not affiliated with SEGA Corporation. Provided as-is for personal use; the author assumes no liability for any consequences arising from usage or external service changes.

---

## 中文

**门门乐（GatePulse LV）** 是一个轻量、零依赖的本地 Web 工具，用于记录 **CHUNITHM** 各 Gate 的解禁条件与 Clear 进度。支持手机端远程访问（局域网 / Tailscale 等）、四语言切换（`English` / `简体中文` / `繁體中文` / `日本語`）、CHUNITHM-NET 增量同步以及 Wiki 缓和状态检测。

### 主要功能

- **零外部依赖**：仅需 Node.js（`>= 18.14`），无需 `npm install`，开箱即用。
- **跨平台支持**：原生支持 **macOS / Linux / Windows**。
- **移动端优先 + PWA**：支持 iPhone / Android「添加到主屏幕」，在机厅外远程打卡。
- **草稿保存 + 实时多端同步（SSE）**：勾选后通过底部「保存 / 放弃」悬浮条确认写入，防止滑动误触；保存后自动实时同步至其他已打开的设备。
- **CHUNITHM-NET 手动增量同步**：
  - 仅在点击页面「同步 NET」或运行 `npm run sync` 时登录抓取，无后台高频轮询。
  - **能力边界说明**：受 CHUNITHM-NET 限制，自动同步仅能获取最近 50 曲 Play History（需 Standard Course）与称号，无法可靠识别段位「帯」（AIR）、选曲文件夹（AMAZON / VERSE）、全国対戦（SUN）、Team Course、Avatar 与地图完走进度，仅作为辅助工具，其余条件需手动勾选。
  - **严格增量写入**：绝不覆盖已有的手动勾选或历史自动勾选（规避 CHUNITHM-NET Play History 50 曲上限导致的记录丢失）。
  - 画面自动以 **`手动` / `自动`** 标签区分来源，并按各 Gate 实装日期过滤有效游玩记录。
- **Wiki 最新情报检查**：纯本地代码拉取 Wiki，自动检测 Gate 出现条件缓和公告与新增 Gate（支持手动点击「同步 Wiki」或每 7 天检查一次）。
- **数据备份**：本地保存至 `data/progress.json`，支持一键导出 / 导入 JSON 备份。

### 环境要求

- **Node.js `>= 18.14.0`**（推荐 LTS 20 / 22）

### 本地部署步骤

#### 1. 获取代码

```bash
git clone https://github.com/ant-psn-pj/GatePulse-LV.git
cd GatePulse-LV
```

#### 2. 配置 CHUNITHM-NET 同步账号（可选）

如果只做手动勾选，可以跳过此步。如需使用「同步 NET」功能，请复制根目录的 `secret.example.json` 并去掉 `.example` 后缀，填入你的 SEGA ID 与密码：

- **macOS / Linux**：
  ```bash
  cp secret.example.json <去掉 .example 后的文件名>
  chmod 600 <本地密钥文件>
  ```
- **Windows (PowerShell)**：
  ```powershell
  Copy-Item secret.example.json <去掉 .example 后的文件名>
  ```

配置文件格式参见 `secret.example.json`（该本地密钥文件已加入 `.gitignore`，仅保存在本地，不会被提交）：

```json
{
  "segaId": "YOUR_SEGA_ID",
  "password": "YOUR_PASSWORD"
}
```

> 多张 Aime 卡用户可额外添加 `"aimeIdx": 1`（从 `0` 开始，默认为第 1 张卡 `0`）。

#### 3. 启动服务

- **macOS / Linux**：
  ```bash
  npm start
  # 自定义端口：
  PORT=8080 npm start
  ```
- **Windows (PowerShell)**：
  ```powershell
  npm start
  # 自定义端口：
  $env:PORT=8080; npm start
  ```
- **Windows (CMD)**：
  ```cmd
  set PORT=8080 && npm start
  ```

启动后默认监听 `0.0.0.0:3456`，浏览器打开：
- 本机：`http://localhost:3456`
- 局域网手机：`http://<本机局域网IP>:3456`

#### 4. 手机远程访问（可选，以 Tailscale 为例）

> Tailscale 只是推荐的方案之一，你完全可以使用自己习惯的任何私有组网或内网穿透方式（如 WireGuard、ZeroTier、家用 VPN、SSH 隧道，或仅在局域网内使用）。

1. 在电脑与手机上均安装并登录 [Tailscale](https://tailscale.com/)。
2. 手机浏览器直接访问 `http://<电脑的Tailscale-IP或MagicDNS>:3456`。
3. 如使用 userspace 模式或希望反代发布，可执行：
   ```bash
   tailscale serve --bg --http=3456 http://127.0.0.1:3456
   ```
   *(Windows 用户如无法从手机访问，请在 Windows 防火墙中放行 TCP `3456` 端口的专用网络入站流量。)*

### 常用命令与环境变量

| 命令 / 变量 | 说明 |
|---|---|
| `npm start` | 启动本地 Web 服务（默认端口 `3456`） |
| `npm run sync` | 命令行手动执行一次 CHUNITHM-NET 增量同步 |
| `npm run check-wiki` | 命令行手动检查一次 Wiki 缓和与新 Gate 信息 |
| `PORT` | 监听端口，默认 `3456` |
| `HOST` | 监听地址，默认 `0.0.0.0` |
| `WIKI_AUTO_CHECK` | 设为 `0` 可关闭每 7 天一次的 Wiki 自动检查 |

### 隐私与安全注意事项

- **严禁上传个人隐私文件**：切勿将包含 SEGA ID / 密码的本地登录配置文件（由 `secret.example.json` 复制生成）以及个人进度文件（`data/progress.json`）上传至 GitHub 等公开仓库、网盘或分享给他人。
- **默认忽略保护**：本项目已在 `.gitignore` 中默认禁止跟踪本地登录配置文件、`data/progress.json` 与 `data/wiki-cache.json`。
- **切勿直接暴露至公网**：本工具仅设计用于本机、局域网或 Tailscale 等私有网络访问，请勿直接向公网开放端口。
- **免责说明**：若因使用者自行修改 `.gitignore`、强制提交（如 `git add -f`）、修改代码或不当暴露网络环境而导致账号、密码或个人数据泄露，本项目及作者不承担任何责任。

### 许可证

本项目采用 **[PolyForm Noncommercial License 1.0.0](./LICENSE)** 协议发布：允许个人免费非商业本地使用、学习与修改，**禁止任何商业用途**。

### 版权声明与免责声明

- `CHUNITHM`、`CHUNITHM-NET`、`Aime`、`SEGA ID` 及相关名称、商标的权利均归 **©SEGA** 所有。
- 本项目为个人非官方本地进度管理工具，与株式会社セガ（SEGA）无任何关联。仅供个人本地使用，因使用本工具或外部服务规格变更产生的一切后果由使用者自行承担。

---

## 日本語

**CHUNITHM** の各ゲート解禁条件およびクリア進捗をローカルで管理するための、軽量・ゼロ依存 Web ツールです。スマホからのリモートアクセス（LAN / Tailscale 等）、4 言語切替（`English` / `简体中文` / `繁體中文` / `日本語`）、CHUNITHM-NET 差分同期、Wiki 緩和状況チェックに対応しています。

### 主な機能

- **外部パッケージ依存なし**：Node.js（`>= 18.14`）のみで動作し、`npm install` 不要です。
- **マルチプラットフォーム対応**：**macOS / Linux / Windows** でそのまま動作します。
- **モバイル最適化・PWA 対応**：iPhone / Android の「ホーム画面に追加」に対応。外出先からも快適に記録できます。
- **保存バーによる誤操作防止・リアルタイム同期（SSE）**：変更時は下部に「保存／破棄」バーが表示され、保存すると他デバイスへ即座に反映されます。
- **CHUNITHM-NET 手動差分同期**：
  - 画面の「NET同期」ボタンまたは `npm run sync` 実行時のみアクセスします（定期ポーリングなし）。
  - **取得範囲の制限**：CHUNITHM-NET の仕様上、自動同期で取得できるのは直近 50 曲のプレイ履歴（スタンダードコース必須）と称号のみです。クラス認定の帯（AIR）・選曲フォルダ（AMAZON／VERSE）・全国対戦（SUN）・チームコース・アバター・マップ完走は判定できないため、補助機能としてご利用ください。
  - **追記専用ルール**：既存の手動チェックや過去の自動チェックを上書き・解除しません（直近 50 曲のプレイ履歴上限対策）。
  - 画面上で **`手動` / `自動`** タグを明確に表示し、各ゲート実装日以降のプレイのみ判定します。
- **Wiki 最新情報チェック**：ローカルの Node.js コードのみで Wiki を確認し、出現条件の緩和や新規ゲート追加を検知します（手動「Wiki同期」ボタンまたは 7 日ごとの軽量チェック）。
- **バックアップ機能**：進捗はローカルの `data/progress.json` に保存され、JSON 形式でのエクスポート／インポートが可能です。

### 動作要件

- **Node.js `>= 18.14.0`**（LTS 20 / 22 推奨）

### ローカル構築手順

#### 1. リポジトリを取得

```bash
git clone https://github.com/ant-psn-pj/GatePulse-LV.git
cd GatePulse-LV
```

#### 2. CHUNITHM-NET 同期設定（任意）

手動チェックのみ使う場合は不要です。「NET同期」を使う場合はルート直下の `secret.example.json` をコピーし、ファイル名から `.example` を除いたファイルに SEGA ID とパスワードを設定してください。

- **macOS / Linux**：
  ```bash
  cp secret.example.json <.example を除いたファイル名>
  chmod 600 <ローカル認証ファイル>
  ```
- **Windows (PowerShell)**：
  ```powershell
  Copy-Item secret.example.json <.example を除いたファイル名>
  ```

設定形式は `secret.example.json` を参照してください（該当ファイルは `.gitignore` 指定済みのため、ローカルにのみ保存されます）：

```json
{
  "segaId": "YOUR_SEGA_ID",
  "password": "YOUR_PASSWORD"
}
```

> Aime カードを複数登録している場合は `"aimeIdx": 1`（0 始まり、既定値 `0`）を追加してください。

#### 3. サーバー起動

- **macOS / Linux**：
  ```bash
  npm start
  # ポートを変更する場合：
  PORT=8080 npm start
  ```
- **Windows (PowerShell)**：
  ```powershell
  npm start
  # ポートを変更する場合：
  $env:PORT=8080; npm start
  ```
- **Windows (CMD)**：
  ```cmd
  set PORT=8080 && npm start
  ```

起動後は `0.0.0.0:3456` で待ち受けます：
- ローカル：`http://localhost:3456`
- 同一 LAN のスマホ：`http://<PCのLAN-IP>:3456`

#### 4. 外出先からスマホでアクセス（任意・Tailscale の例）

> Tailscale は推奨手段の一例であり必須ではありません。WireGuard・ZeroTier・自宅 VPN・SSH トンネルなど、お好みのプライベート接続手段や LAN 内のみでの利用も問題ありません。

1. PC とスマホ双方に [Tailscale](https://tailscale.com/) を導入してサインインします。
2. スマホブラウザから `http://<PCのTailscale-IP または MagicDNS>:3456` にアクセスします。
3. `tailscale serve` で公開する場合：
   ```bash
   tailscale serve --bg --http=3456 http://127.0.0.1:3456
   ```
   *(Windows 環境でスマホから接続できない場合は、Windows ファイアウォールで TCP `3456` の受信を許可してください。)*

### コマンド・環境変数

| コマンド / 環境変数 | 説明 |
|---|---|
| `npm start` | ローカルサーバーを起動（既定ポート `3456`） |
| `npm run sync` | CLI から CHUNITHM-NET 差分同期を実行 |
| `npm run check-wiki` | CLI から Wiki の緩和・新規ゲート状況を確認 |
| `PORT` | 待ち受けポート（既定：`3456`） |
| `HOST` | バインドアドレス（既定：`0.0.0.0`） |
| `WIKI_AUTO_CHECK` | `0` に設定すると 7 日ごとの Wiki 自動確認を無効化 |

### プライバシー・セキュリティ上の注意

- **個人情報の公開禁止**：SEGA ID やパスワードを記載したローカル認証ファイル（`secret.example.json` をコピーして作成したもの）や進捗ファイル（`data/progress.json`）を、GitHub 等の公開リポジトリやインターネット上に絶対にアップロードしないでください。
- **`.gitignore` による既定の除外**：本プロジェクトでは `.gitignore` により、ローカル認証ファイル・`data/progress.json`・`data/wiki-cache.json` が既定で Git 追跡対象から除外されています。
- **パブリック公開非推奨**：本ツールはローカル・LAN・Tailscale などのプライベート環境での利用を前提としています。ポートを直接インターネットへ公開しないでください。
- **免責事項**：利用者が `.gitignore` を手動で変更した場合や、`git add -f` 等による強制コミット・設定変更によって生じたアカウント情報やプライバシーの漏洩について、制作者は一切の責任を負いません。

### ライセンス

本プロジェクトは **[PolyForm Noncommercial License 1.0.0](./LICENSE)** の下で公開されています。個人の非商用利用・改変・ローカル運用は自由ですが、**商用利用は禁止**されています。

### 著作権表記・免責事項

- `CHUNITHM`、`CHUNITHM-NET`、`Aime`、`SEGA ID` 等の名称・商標および関連コンテンツの権利は **©SEGA** に帰属します。
- 本ツールは個人制作の非公式ローカル進捗管理ツールであり、株式会社セガとは一切関係ありません。本ツールの利用や外部サービスの仕様変更等により生じた損害について一切の責任を負いません。
