'use strict';

const GUIDE_DATA = {
  zh: {
    appName: '门门乐',
    pageTitle: '门门乐 - 使用说明',
    guideTitle: '使用说明',
    backHome: '返回',
    langLabel: '日本語',
    copyrightNotice:
      '版权声明：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 及相关名称与商标的权利归 ©SEGA 所有。',
    disclaimerNotice:
      '免责声明：本工具为个人非官方本地进度管理工具，与株式会社セガ（SEGA）无任何关联。仅供个人本地使用，因使用本工具或外部服务规格变更产生的一切后果由使用者自行承担。',
    sections: [
      {
        badge: '01',
        title: '基本操作与进度统计',
        items: [
          '点击任意 Gate 卡片标题栏即可展开或收起该 Gate 的解禁条件、注意事项与课题曲信息。',
          '点击每条条件或展开后课题曲区的通关按钮后，页面底部会出现「保存 / 放弃」悬浮条，点击「保存」才会正式写入本地文件（防止上下滑动时误触）。',
          '顶部搜索框支持按 Gate 名、曲名或作曲者实时过滤；勾选「隐藏已完成条件」后，ORIGIN 30 曲等长列表会只显示剩余未打曲目。',
          '手机与电脑同时打开页面时，勾选操作会通过实时推送（SSE）自动同步，无需手动刷新。',
        ],
      },
      {
        badge: '02',
        title: '手动 / 自动标签与不覆盖规则',
        items: [
          '手动勾选的项目会带有「手动」标签；通过「同步 NET」自动识别的项目会带有「自动」标签。',
          '由于 CHUNITHM-NET 的プレイ履歴仅保留最近 50 曲，自动同步严格采用只增不删策略：绝不会覆盖你已有的手动勾选，也不会取消之前已经自动勾选过的历史记录。',
          '如需修正误勾，可随时在页面中手动点击取消。',
        ],
      },
      {
        badge: '03',
        title: 'CHUNITHM-NET 同步范围说明',
        items: [
          '「同步 NET」仅在你手动点击按钮时触发，不会在后台定时轮询。',
          '请注意：自动同步能够取得的信息非常有限——CHUNITHM-NET 仅保留最近 50 曲游玩记录（需 Standard Course）且不记录选曲路径与对战模式，因此「同步 NET」仅作辅助工具，不能替代全部手动记录。',
          '可自动识别：ORIGIN 30 曲（2025/7/16 后游玩）、PARADISE 5 位作曲者曲目（2025/11/27 后游玩）、各 Gate 课题曲 Clear、STAR 银称号「ポートレイトマフィア」。',
          '无法自动识别（必须手动勾选）：AIR（2025/8/7 后段位认定完走任意 Class 全 Course）、AMAZON（需从「お気に入り」选曲）、VERSE（需从「定番のヒット曲」选曲）、SUN（需在全国対戦游玩）、CRYSTAL（Team Course 第 3 曲结算角色）、NEW / LUMINOUS 地图与 Avatar 条件，以及已滑出最近 50 曲的历史游玩记录。',
        ],
      },
      {
        badge: '04',
        title: '解禁条件时间与共通注意点',
        items: [
          '所有「游玩指定乐曲」类条件均从对应 Gate 实装日之后开始计入，更早版本或实装前的游玩记录不计入。',
          '只要在 Gate 实装日之后游玩，即使当时尚未解锁 Linked VERSE 标签或尚未出现该 Gate，也会在后台计入。',
          '难度与分数不限，Track Skip 或技能强制结束也计入；但 WORLD\'S END 谱面不计入。',
        ],
      },
      {
        badge: '05',
        title: 'Wiki 更新检测、备份与远程访问',
        items: [
          '点击页脚「检查 Wiki 更新」可实时拉取最新缓和公告（例如 7~10 号 Gate 后续开放无条件出现时会自动更新状态）；服务也会每 7 天自动检查一次。',
          '使用页脚「导出备份 / 导入备份」可随时以 JSON 文件保存或迁移本地进度。',
          '如需外出时用手机访问，推荐使用 Tailscale 等私有组网工具（仅为推荐方案，也可自由改用 WireGuard、ZeroTier、家用 VPN、SSH 隧道或仅在局域网内使用），并在手机浏览器选择「添加到主屏幕」作为独立应用。',
        ],
      },
      {
        badge: '06',
        title: '隐私与安全注意事项',
        items: [
          '切勿将包含 SEGA ID / 密码的本地登录配置文件（由 secret.example.json 复制生成）或个人进度文件（data/progress.json）上传至 GitHub 等公开网络或分享给他人。',
          '本项目已在 .gitignore 中默认屏蔽本地登录配置文件、个人进度与本地缓存，正常 Git 操作不会被提交。',
          '请仅在本地、局域网或 Tailscale 等私有网络中使用，不要直接将端口暴露到公网。',
          '如因自行修改 .gitignore、强制提交（git add -f）或其他手动改动造成账号或隐私泄露，本项目及作者概不负责。',
        ],
      },
    ],
  },
  'zh-TW': {
    appName: '門門樂',
    pageTitle: '門門樂 - 使用說明',
    guideTitle: '使用說明',
    backHome: '返回',
    copyrightNotice:
      '版權聲明：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 及相關名稱與商標之權利歸 ©SEGA 所有。',
    disclaimerNotice:
      '免責聲明：本工具為個人非官方本機進度管理工具，與株式會社 SEGA 無任何關聯。僅供個人本機使用，因使用本工具或外部服務規格變更產生之一切後果由使用者自行承擔。',
    sections: [
      {
        badge: '01',
        title: '基本操作與進度統計',
        items: [
          '點擊任一 Gate 卡片標題列即可展開或收合該 Gate 的解禁條件、注意事項與課題曲資訊。',
          '點擊每條條件或展開後課題曲區的通關按鈕後，畫面底部會出現「儲存／放棄」懸浮列，點擊「儲存」才會正式寫入本機檔案（防止滑動時誤觸）。',
          '頂部搜尋欄支援依 Gate 名稱、曲名或作曲者即時篩選；勾選「隱藏已完成條件」後，ORIGIN 30 曲等長清單只會顯示尚未遊玩的曲目。',
          '手機與電腦同時開啟頁面時，勾選操作會透過即時推播（SSE）自動同步，不需手動重新整理。',
        ],
      },
      {
        badge: '02',
        title: '手動／自動標籤與不覆蓋規則',
        items: [
          '手動勾選的項目會標記「手動」標籤；透過「同步 NET」自動辨識的項目會標記「自動」標籤。',
          '因 CHUNITHM-NET 的遊玩紀錄僅保留最近 50 首，自動同步嚴格採用只增不減原則：絕不覆蓋既有的手動勾選，也不會取消先前已自動勾選的歷史項目。',
          '若需修正誤勾，隨時可在畫面中手動點擊取消。',
        ],
      },
      {
        badge: '03',
        title: 'CHUNITHM-NET 同步範圍說明',
        items: [
          '「同步 NET」僅在手動點擊按鈕時執行，不會在背景定時輪詢。',
          '請注意：自動同步能取得的資訊相當有限——CHUNITHM-NET 僅保留最近 50 首遊玩紀錄（須 Standard Course）且不記錄選曲資料夾與對戰模式，因此「同步 NET」僅作輔助，無法取代全部手動勾選。',
          '可自動辨識：ORIGIN 30 曲（2025/7/16 後遊玩）、PARADISE 5 位作曲者曲目（2025/11/27 後遊玩）、各 Gate 課題曲 Clear、STAR 銀稱號「ポートレイトマフィア」。',
          '須手動勾選：AIR（2025/8/7 後段位認定完走任一 Class 全組曲）、AMAZON（須從「お気に入り」資料夾選曲）、VERSE（須從「定番のヒット曲」資料夾選曲）、SUN（全國對戰遊玩）、CRYSTAL（Team Course 最終曲角色）、NEW／LUMINOUS 地圖與虛擬形象條件，以及已超出最近 50 首的舊紀錄。',
        ],
      },
      {
        badge: '04',
        title: '解禁條件時間與共通注意事項',
        items: [
          '所有「遊玩指定樂曲」類條件皆從對應 Gate 實裝日之後才開始計算，實裝前的舊紀錄不計入。',
          '只要在 Gate 實裝日之後遊玩，即使當時尚未解鎖 Linked VERSE 分頁或尚未出現該 Gate，後台仍會記錄條件。',
          '難度與分數不限，Track Skip 或技能強制結束皆會計入；但 WORLD\'S END 譜面不計入。',
        ],
      },
      {
        badge: '05',
        title: 'Wiki 更新檢查、備份與遠端連線',
        items: [
          '點擊頁尾「檢查 Wiki 更新」可即時抓取最新緩和公告（例如 7~10 號 Gate 日後改為無條件出現時會自動更新）；服務亦會每 7 天自動檢查一次。',
          '使用頁尾「匯出備份／匯入備份」可隨時以 JSON 檔案保存或移轉本機進度。',
          '如需外出時用手機連線，推薦使用 Tailscale 等私人組網工具（僅為推薦方式，亦可自由改用 WireGuard、ZeroTier、家用 VPN、SSH 通道或僅於區網使用），並在手機瀏覽器「加入主畫面」當作獨立 App。',
        ],
      },
      {
        badge: '06',
        title: '隱私與安全注意事項',
        items: [
          '切勿將包含 SEGA ID／密碼的本機登入設定檔（由 secret.example.json 複製產生）或個人進度檔（data/progress.json）上傳至 GitHub 等公開網路或分享給他人。',
          '本專案已在 .gitignore 中預設排除本機登入設定檔、個人進度與本機快取，一般 Git 操作不會誤傳。',
          '請僅於本機、區網或 Tailscale 等私人網路中使用，切勿直接將連接埠暴露至公開網際網路。',
          '若因自行修改 .gitignore、強制提交（git add -f）或其他手動更動造成帳號或隱私外洩，本專案及作者概不負責。',
        ],
      },
    ],
  },
  en: {
    appName: 'GatePulse LV',
    pageTitle: 'GatePulse LV - User Guide',
    guideTitle: 'User Guide',
    backHome: 'Back',
    copyrightNotice:
      'Copyright: CHUNITHM, CHUNITHM-NET, Aime, SEGA ID and related names/trademarks are ©SEGA.',
    disclaimerNotice:
      'Disclaimer: Unofficial personal local tracker, not affiliated with SEGA Corporation. Provided as-is for personal use; no liability for service changes or usage.',
    sections: [
      {
        badge: '01',
        title: 'Basic Usage & Tracking',
        items: [
          'Tap any Gate header to expand or collapse its unlock conditions, notes, and boss song details.',
          'After toggling conditions or the Gate clear button inside the Boss Song card, a floating Save / Discard bar appears at the bottom — tap Save to persist changes (prevents accidental taps while scrolling).',
          'Use the search bar to filter by gate, song title, or composer, and toggle "Hide completed" to see only remaining songs (especially useful for ORIGIN\'s 30-song list).',
          'When open on both phone and desktop, updates sync live via Server-Sent Events (SSE) with no manual reload needed.',
        ],
      },
      {
        badge: '02',
        title: 'Manual / Auto Tags & Non-Overwrite Rule',
        items: [
          'Items checked manually display a "Manual" tag; items detected via "Sync NET" display an "Auto" tag.',
          'Because CHUNITHM-NET Play Log only keeps the latest 50 plays, syncing is strictly additive: it never overwrites manual checks and never removes earlier auto checks.',
          'You can always tap any item manually to uncheck it.',
        ],
      },
      {
        badge: '03',
        title: 'What CHUNITHM-NET Sync Covers',
        items: [
          '"Sync NET" runs only when you click the button (no background polling).',
          'Important: Information available via auto-sync is limited — CHUNITHM-NET only retains the latest 50 plays (Standard Course required) and does not expose folder selection or battle mode. Treat auto-sync as a helper only.',
          'Auto-detected: ORIGIN 30 songs (played on/after 2025/7/16), PARADISE 5 composers (on/after 2025/11/27), Gate boss clears, and STAR title "ポートレイトマフィア".',
          'Manual check required: AIR (Class Certification full class clear on/after 2025/8/7), AMAZON (Favorites folder), VERSE ("定番のヒット曲" folder), SUN (National Battle), CRYSTAL (Team Course final track character), NEW / LUMINOUS map & avatar conditions, and any plays older than the latest 50.',
        ],
      },
      {
        badge: '04',
        title: 'Date Cutoff & General Rules',
        items: [
          'Song-play conditions only count plays made on or after each Gate\'s release date.',
          'Plays after a Gate\'s release date still count even if you have not unlocked the Linked VERSE tab or spawned that Gate yet.',
          'Any difficulty/score counts, including Track Skip or forced fail; WORLD\'S END charts are excluded.',
        ],
      },
      {
        badge: '05',
        title: 'Wiki Check, Backups & Remote Access',
        items: [
          'Use "Check Wiki" in the footer to fetch the latest gate spawn relaxations or newly added gates (also checked automatically once every 7 days).',
          'Use "Export JSON / Import JSON" in the footer to back up or migrate your local progress anytime.',
          'For mobile access away from home, Tailscale is one recommended option — feel free to use any private access method you prefer (WireGuard, ZeroTier, home VPN, SSH tunnel, or LAN-only), and use "Add to Home Screen" for an app-like experience.',
        ],
      },
      {
        badge: '06',
        title: 'Privacy & Security Notice',
        items: [
          'Never upload your local credential file (copied from secret.example.json) or personal progress file (data/progress.json) to GitHub or any public site.',
          'This repository ignores the local credential file, data/progress.json, and local caches in .gitignore by default.',
          'Use only on localhost, LAN, or a private network such as Tailscale — do not expose the port directly to the public internet.',
          'The author takes no responsibility for any credential or privacy leaks caused by manually editing .gitignore, force-committing (git add -f), or modifying the project.',
        ],
      },
    ],
  },
  ja: {
    appName: 'GatePulse LV',
    pageTitle: 'GatePulse LV - 使い方',
    guideTitle: '使い方',
    backHome: '戻る',
    langLabel: '中文',
    copyrightNotice:
      '著作権表記：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 等の名称・商標の権利は ©SEGA に帰属します。',
    disclaimerNotice:
      '免責事項：本ツールは個人制作の非公式ローカル進捗管理ツールであり、株式会社セガとは一切関係ありません。本ツールの利用や外部サービスの仕様変更等により生じた損害について一切の責任を負いません。',
    sections: [
      {
        badge: '01',
        title: '基本操作と進捗管理',
        items: [
          '各ゲートの見出しをタップすると、解禁条件・補足・課題曲の詳細を開閉できます。',
          '条件や課題曲エリアのクリアボタンを切り替えると、画面下部に「保存／破棄」バーが表示されます。「保存」を押すと確定・反映されます（スクロール時の誤操作防止）。',
          '検索欄でゲート名・曲名・作曲者を絞り込めます。「達成済み条件を隠す」をオンにすると、ORIGIN 30曲などの残り未プレイ曲だけを確認できます。',
          'スマホとPCで同時に開いている場合、SSEによるリアルタイム同期で即座に反映されます。',
        ],
      },
      {
        badge: '02',
        title: '手動・自動タグと上書き防止ルール',
        items: [
          '手動でチェックした項目には「手動」タグ、NET同期で追加された項目には「自動」タグが付きます。',
          'CHUNITHM-NETのプレイ履歴は直近50曲のみ保持されるため、NET同期は追記専用です。既存の手動チェックや過去の自動チェックを上書き・解除することはありません。',
          '誤ってチェックした場合は、画面上からいつでも手動で解除できます。',
        ],
      },
      {
        badge: '03',
        title: 'CHUNITHM-NET 同期の対応範囲',
        items: [
          '「NET同期」はボタンを押した時のみ実行されます（バックグラウンドでの定期取得はありません）。',
          '注意：自動同期で取得できる情報には制限があります。CHUNITHM-NETのプレイ履歴は直近50曲のみ（スタンダードコース必須）で、選曲フォルダや対戦モードは記録されないため、補助機能としてご利用ください。',
          '自動同期の対象：ORIGIN 30曲（2025/7/16以降）、PARADISE 5作曲者（2025/11/27以降）、各ゲート課題曲クリア、STAR（称号「ポートレイトマフィア」）。',
          '手動チェックが必要な項目：AIR（2025/8/7以降のクラス認定・同CLASS全コース完走）、AMAZON（「お気に入り」フォルダからの選曲）、VERSE（「定番のヒット曲」フォルダからの選曲）、SUN（全国対戦）、CRYSTAL（チームコース最終曲のキャラ）、NEW / LUMINOUS のマップ・アバター条件、および直近50曲から押し出された過去のプレイ。',
        ],
      },
      {
        badge: '04',
        title: '集計期間と共通ルール',
        items: [
          '楽曲プレイ系の条件は各ゲートの実装日以降のプレイのみ集計対象です（実装以前のプレイは対象外）。',
          'ゲート実装後のプレイであれば、Linked VERSEタブ解放前やゲート未出現時でも条件フラグは記録されます。',
          '難易度・スコア不問、トラックスキップやスキル強制終了も対象ですが、WORLD\'S END譜面は対象外です。',
        ],
      },
      {
        badge: '05',
        title: 'Wiki確認・バックアップ・リモート利用',
        items: [
          'フッターの「Wikiを確認」から出現条件の緩和や新規ゲート追加を確認できます（7日ごとの自動確認にも対応）。',
          'フッターの「エクスポート／インポート」から進捗をJSON形式で保存・復元できます。',
          '外出先からスマホで利用する場合は Tailscale がおすすめですが必須ではありません。WireGuard・ZeroTier・自宅VPN・SSHトンネルやLAN内のみでの利用など、お好みの手段をお使いください（「ホーム画面に追加」対応）。',
        ],
      },
      {
        badge: '06',
        title: 'プライバシー・セキュリティ上の注意',
        items: [
          'SEGA ID やパスワードを記載したローカル認証ファイル（secret.example.json をコピーして作成したもの）や進捗ファイル（data/progress.json）を、GitHub 等の公開環境へ絶対にアップロードしないでください。',
          '本プロジェクトでは .gitignore により、ローカル認証ファイル・data/progress.json・ローカルキャッシュを既定で除外しています。',
          'ローカル・LAN・Tailscale などのプライベート環境でのみ利用し、ポートを直接インターネットへ公開しないでください。',
          '.gitignore の手動変更や強制コミット（git add -f）、その他の改変により生じた情報漏洩について、制作者は一切の責任を負いません。',
        ],
      },
    ],
  },
};

const SUPPORTED_LANGS = ['zh', 'zh-TW', 'ja', 'en'];

function detectLang() {
  const saved = localStorage.getItem('lv_lang');
  if (SUPPORTED_LANGS.includes(saved)) return saved;
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('ja')) return 'ja';
  if (nav.includes('tw') || nav.includes('hk') || nav.includes('hant')) return 'zh-TW';
  if (nav.startsWith('en')) return 'en';
  return 'zh';
}

let lang = detectLang();

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderGuide() {
  const d = GUIDE_DATA[lang] || GUIDE_DATA.zh;
  const htmlLangMap = { zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja', en: 'en' };
  document.documentElement.lang = htmlLangMap[lang] || 'zh-CN';
  document.title = d.pageTitle;
  const sel = document.getElementById('langSelect');
  if (sel) sel.value = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (d[key]) el.textContent = d[key];
  });

  const container = document.getElementById('guideContent');
  container.innerHTML = d.sections
    .map(
      (sec) => `
      <section class="guide-card">
        <div class="guide-card-head">
          <span class="gate-num">${escapeHtml(sec.badge)}</span>
          <h2>${escapeHtml(sec.title)}</h2>
        </div>
        <ul class="guide-list">
          ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </section>
    `
    )
    .join('');
}

document.getElementById('langSelect').addEventListener('change', (e) => {
  lang = e.target.value;
  localStorage.setItem('lv_lang', lang);
  renderGuide();
});

const backTopBtn = document.getElementById('backTopBtn');
if (backTopBtn) {
  const syncBackTop = () => {
    backTopBtn.hidden = window.scrollY < 180;
  };
  window.addEventListener('scroll', syncBackTop, { passive: true });
  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  syncBackTop();
}

renderGuide();
