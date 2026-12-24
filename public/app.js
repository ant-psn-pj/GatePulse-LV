'use strict';

const I18N = {
  zh: {
    appName: '门门乐',
    appDesc: 'CHUNITHM Linked VERSE\n解禁条件与通关进度记录工具',
    pageTitle: '门门乐 - GatePulse LV',
    langLabel: '日本語',
    guideTitle: '使用说明',
    backTop: '回到顶部',
    syncBtn: '同步 NET',
    syncBtnRunning: '同步中...',
    syncConnecting: '连接中...',
    syncSynced: '实时已同步',
    syncSaving: '保存中...',
    syncReconnecting: '重连中...',
    syncOffline: '离线',
    syncFailed: '同步失败',
    statGateClear: 'Gate Clear',
    statCondProgress: '解禁条件进度',
    clearedAllDone: '全 10 个 Gate 已 Clear！隐藏要素已解锁',
    clearedRemaining: (n) => `还差 ${n} 个 Gate 解锁全制霸`,
    readyGates: (done, total) => `${done} / ${total} 个 Gate 解禁条件已齐`,
    searchPlaceholder: '搜索 Gate、曲名、作曲者（如 怒槌 / Kai / 定番）...',
    filterAll: '全部',
    filterUncleared: '未通关',
    filterIncomplete: '条件未齐',
    filterCleared: '已通关',
    hideDone: '隐藏已完成条件',
    expandAll: '全部展开',
    collapseAll: '全部收起',
    badgeCleared: '已通关',
    badgeReady: '条件已齐 · 可挑战',
    badgePending: (d, t) => `条件 ${d}/${t}`,
    bossPrefix: '课题曲：',
    condShort: (d, t) => `条件 ${d}/${t}`,
    btnClearedShort: '✓ 已通关',
    btnMarkClearShort: '未通关',
    btnClearedFull: '✓ Gate 已通关',
    btnMarkClearFull: '设为 Gate 已通关',
    spawnLabel: '出现条件：',
    origPrefix: '原：',
    sectionConds: (d, t) => `解禁条件 (${d}/${t})`,
    batchUncheck: '取消全选',
    batchCheck: '全部勾选',
    spawnTag: '出现条件',
    noPendingConds: '当前筛选下无未完成条件',
    bossKicker: 'GATE 課題曲',
    emptyList: '没有匹配的 Gate 或条件',
    offlineMsg: '无法连接本地服务，请确认服务正在运行',
    exportBackup: '导出备份',
    importBackup: '导入备份',
    resetAll: '重置全部',
    sourcePrefix: '数据来源：',
    sourceSuffix: ' · Mate 稼动时点全部 Gate Linked LEVEL 已缓和至 I',
    toastSaveFailed: '保存失败，请检查网络连接',
    toastExported: '已导出进度备份',
    toastImported: '已导入进度备份',
    toastImportFailed: '导入失败：文件格式无效',
    toastResetDone: '已重置全部进度',
    toastResetFailed: '重置失败',
    confirmReset: '确定要清空所有 Gate 和解禁条件的进度吗？此操作不可撤销。',
    toastSyncAdded: (c, g) => `同步完成：+${c} 条件，+${g} Gate`,
    toastSyncNoChange: (n) => `同步完成：已扫描 ${n} 条游玩记录，无新增项`,
    toastSyncFailed: 'CHUNITHM-NET 同步失败',
    srcManual: '手动',
    srcAuto: '自动',
    copyrightNotice: '版权声明：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 及相关名称与商标的权利归 ©SEGA 所有。',
    disclaimerNotice: '免责声明：本工具为个人非官方本地进度管理工具，与株式会社セガ（SEGA）无任何关联。仅供个人本地使用，因使用本工具或外部服务规格变更产生的一切后果由使用者自行承担。',
    checkWiki: '同步 Wiki',
    checkingWiki: '同步 Wiki 中...',
    toastWikiDone: (r, n) => `Wiki 已检查：${r} 个 Gate 已无条件缓和${n ? `，发现 ${n} 个新 Gate` : ''}`,
    toastWikiFailed: 'Wiki 检查失败',
    wikiNewGatesNotice: (names) => `Wiki 检测到新增 Gate：${names}`,
    wikiOpenLink: '前往 Wiki 查看 →',
    unsavedChanges: (n) => `有 ${n} 项未保存更改`,
    saveChanges: '保存',
    savingChanges: '保存中...',
    discardChanges: '放弃',
    toastSaved: '已保存更改',
    toastDiscarded: '已放弃未保存更改',
    welcomeTitle: '使用说明 · 首次使用提示',
    welcomeItems: [
      '点击 Gate 卡片展开条件列表，勾选条件或课题曲区通关状态后，点击底部悬浮条的「保存」才会正式写入本地。',
      '自动同步（同步 NET）能取得的信息有限：受 CHUNITHM-NET 限制，仅能读取最近 50 曲游玩记录（需 Standard Course）与称号，无法可靠识别段位「帯」（AIR）、选曲文件夹（AMAZON / VERSE）、全国対戦（SUN）、Team Course、Avatar 或地图完走进度，因此仅作为辅助工具，未覆盖项需手动勾选。',
      '同步严格采用只增不删原则，绝不会覆盖你已有的手动勾选或历史自动勾选；画面上以「手动 / 自动」标签区分来源。',
      '切勿将本地密钥文件或个人进度上传到公开网络；可随时点右上角「?」查看完整说明。',
    ],
    welcomeWarn: '提示：各 Gate 的曲目游玩条件仅从对应 Gate 实装日之后开始计入，更早版本打过的曲子不算。',
    welcomeFullGuide: '查看完整说明',
    welcomeOk: '知道了，开始使用',
    spoilerKicker: 'SPOILER WARNING',
    spoilerHiddenDesc: 'ORIGIN ～ VERSE 全 10 个 Gate 通关后的隐藏内容（含剧透）',
    spoilerShownDesc: '当前正在显示 11~13 号隐藏 Gate（含剧透）',
    spoilerRevealBtn: (n) => `展开隐藏 Gate (${n})`,
    spoilerHideBtn: '收起隐藏 Gate',
    clearedAllDone: '全部 Gate 已通关！',
  },
  'zh-TW': {
    appName: '門門樂',
    appDesc: 'CHUNITHM Linked VERSE\n解禁條件與通關進度紀錄工具',
    pageTitle: '門門樂 - GatePulse LV',
    guideTitle: '使用說明',
    backTop: '回到頂部',
    syncBtn: '同步 NET',
    syncBtnRunning: '同步中...',
    syncConnecting: '連線中...',
    syncSynced: '即時已同步',
    syncSaving: '儲存中...',
    syncReconnecting: '重新連線中...',
    syncOffline: '離線',
    syncFailed: '同步失敗',
    statGateClear: 'Gate Clear',
    statCondProgress: '解禁條件進度',
    clearedAllDone: '全 10 個 Gate 已 Clear！隱藏要素已解鎖',
    clearedRemaining: (n) => `還差 ${n} 個 Gate 達成全制霸`,
    readyGates: (done, total) => `${done} / ${total} 個 Gate 條件已齊全`,
    searchPlaceholder: '搜尋 Gate、曲名、作曲者（如 怒槌 / Kai / 定番）...',
    filterAll: '全部',
    filterUncleared: '未通關',
    filterIncomplete: '條件未齊',
    filterCleared: '已通關',
    hideDone: '隱藏已完成條件',
    expandAll: '全部展開',
    collapseAll: '全部收合',
    badgeCleared: '已通關',
    badgeReady: '條件已齊 · 可挑戰',
    badgePending: (d, t) => `條件 ${d}/${t}`,
    bossPrefix: '課題曲：',
    condShort: (d, t) => `條件 ${d}/${t}`,
    btnClearedShort: '✓ 已通關',
    btnMarkClearShort: '未通關',
    btnClearedFull: '✓ Gate 已通關',
    btnMarkClearFull: '設為 Gate 已通關',
    spawnLabel: '出現條件：',
    origPrefix: '原：',
    sectionConds: (d, t) => `解禁條件 (${d}/${t})`,
    batchUncheck: '取消全選',
    batchCheck: '全部勾選',
    spawnTag: '出現條件',
    noPendingConds: '目前篩選下無未完成條件',
    bossKicker: 'GATE 課題曲',
    emptyList: '找不到符合的 Gate 或條件',
    offlineMsg: '無法連線至本機服務，請確認服務正在執行',
    exportBackup: '匯出備份',
    importBackup: '匯入備份',
    resetAll: '全部重設',
    sourcePrefix: '資料來源：',
    sourceSuffix: ' · Mate 稼動時點全部 Gate Linked LEVEL 已緩和至 I',
    toastSaveFailed: '儲存失敗，請檢查網路連線',
    toastExported: '已匯出進度備份',
    toastImported: '已匯入進度備份',
    toastImportFailed: '匯入失敗：檔案格式無效',
    toastResetDone: '已重設全部進度',
    toastResetFailed: '重設失敗',
    confirmReset: '確定要清空所有 Gate 與解禁條件的進度嗎？此操作無法復原。',
    toastSyncAdded: (c, g) => `同步完成：+${c} 條件，+${g} Gate`,
    toastSyncNoChange: (n) => `同步完成：已掃描 ${n} 筆遊玩紀錄，無新增項目`,
    toastSyncFailed: 'CHUNITHM-NET 同步失敗',
    srcManual: '手動',
    srcAuto: '自動',
    copyrightNotice: '版權聲明：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 及相關名稱與商標之權利歸 ©SEGA 所有。',
    disclaimerNotice: '免責聲明：本工具為個人非官方本機進度管理工具，與株式會社 SEGA 無任何關聯。僅供個人本機使用，因使用本工具或外部服務規格變更產生之一切後果由使用者自行承擔。',
    checkWiki: '同步 Wiki',
    checkingWiki: '同步 Wiki 中...',
    toastWikiDone: (r, n) => `Wiki 已檢查：${r} 個 Gate 已無條件緩和${n ? `，發現 ${n} 個新 Gate` : ''}`,
    toastWikiFailed: 'Wiki 檢查失敗',
    wikiNewGatesNotice: (names) => `Wiki 偵測到新增 Gate：${names}`,
    wikiOpenLink: '前往 Wiki 查看 →',
    unsavedChanges: (n) => `有 ${n} 項未儲存變更`,
    saveChanges: '儲存',
    savingChanges: '儲存中...',
    discardChanges: '放棄',
    toastSaved: '已儲存變更',
    toastDiscarded: '已放棄未儲存變更',
    welcomeTitle: '使用說明 · 首次使用提示',
    welcomeItems: [
      '點擊 Gate 卡片展開條件清單，勾選條件或課題曲區通關狀態後，點擊底部懸浮列的「儲存」才會正式寫入本機。',
      '自動同步（同步 NET）能取得的資訊有限：受 CHUNITHM-NET 限制，僅能讀取最近 50 首遊玩紀錄（須 Standard Course）與稱號，無法可靠辨識段位「帶」（AIR）、選曲資料夾（AMAZON／VERSE）、全國對戰（SUN）、Team Course、虛擬形象或地圖完走進度，因此僅作輔助，其餘項目請手動勾選。',
      '同步嚴格採用只增不減原則，絕不覆蓋既有的手動勾選或歷史自動勾選；畫面上以「手動／自動」標籤區分來源。',
      '切勿將本機登入設定檔或個人進度上傳至公開網路；隨時可點右上角「?」查看完整說明。',
    ],
    welcomeWarn: '提示：各 Gate 的指定樂曲條件僅從對應 Gate 實裝日之後開始計算，實裝前的舊紀錄不計入。',
    welcomeFullGuide: '查看完整說明',
    welcomeOk: '知道了，開始使用',
    spoilerKicker: 'SPOILER WARNING',
    spoilerHiddenDesc: 'ORIGIN ～ VERSE 全 10 個 Gate 通關後的隱藏內容（含劇透）',
    spoilerShownDesc: '目前正在顯示 11~13 號隱藏 Gate（含劇透）',
    spoilerRevealBtn: (n) => `展開隱藏 Gate (${n})`,
    spoilerHideBtn: '收合隱藏 Gate',
    clearedAllDone: '全部 Gate 已通關！',
  },
  en: {
    appName: 'GatePulse LV',
    appDesc: 'CHUNITHM Linked VERSE\nLocal gate progress tracker',
    pageTitle: 'GatePulse LV',
    guideTitle: 'User Guide',
    backTop: 'Back to top',
    syncBtn: 'Sync NET',
    syncBtnRunning: 'Syncing...',
    syncConnecting: 'Connecting...',
    syncSynced: 'Live Synced',
    syncSaving: 'Saving...',
    syncReconnecting: 'Reconnecting...',
    syncOffline: 'Offline',
    syncFailed: 'Sync Failed',
    statGateClear: 'Gates Cleared',
    statCondProgress: 'Unlock Conditions',
    clearedAllDone: 'All 10 Gates Cleared! Final secret unlocked',
    clearedRemaining: (n) => `${n} Gate${n === 1 ? '' : 's'} remaining`,
    readyGates: (done, total) => `${done} / ${total} Gates ready to challenge`,
    searchPlaceholder: 'Search gate, song, or composer...',
    filterAll: 'All',
    filterUncleared: 'Uncleared',
    filterIncomplete: 'Incomplete',
    filterCleared: 'Cleared',
    hideDone: 'Hide completed',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    badgeCleared: 'GATE CLEAR',
    badgeReady: 'Ready',
    badgePending: (d, t) => `${d}/${t} done`,
    bossPrefix: 'Boss: ',
    condShort: (d, t) => `${d}/${t} done`,
    btnClearedShort: '✓ Passed',
    btnMarkClearShort: 'Not Cleared',
    btnClearedFull: '✓ Gate Passed',
    btnMarkClearFull: 'Mark Gate Passed',
    spawnLabel: 'Spawn: ',
    origPrefix: 'Was: ',
    sectionConds: (d, t) => `Unlock Conditions (${d}/${t})`,
    batchUncheck: 'Uncheck all',
    batchCheck: 'Check all',
    spawnTag: 'Spawn',
    noPendingConds: 'No remaining conditions under this filter',
    bossKicker: 'GATE BOSS SONG',
    emptyList: 'No matching gates or conditions',
    offlineMsg: 'Cannot connect to local server',
    exportBackup: 'Export JSON',
    importBackup: 'Import JSON',
    resetAll: 'Reset all',
    sourcePrefix: 'Source: ',
    sourceSuffix: ' · All gates relaxed to Linked LEVEL I as of Mate',
    toastSaveFailed: 'Save failed — check connection',
    toastExported: 'Backup exported',
    toastImported: 'Backup imported',
    toastImportFailed: 'Import failed: invalid JSON file',
    toastResetDone: 'All progress reset',
    toastResetFailed: 'Reset failed',
    confirmReset: 'Reset all gate and condition progress? This cannot be undone.',
    toastSyncAdded: (c, g) => `Sync complete: +${c} condition(s), +${g} gate(s)`,
    toastSyncNoChange: (n) => `Sync complete: scanned ${n} playlog entries (no new items)`,
    toastSyncFailed: 'CHUNITHM-NET sync failed',
    srcManual: 'Manual',
    srcAuto: 'Auto',
    copyrightNotice: 'Copyright: CHUNITHM, CHUNITHM-NET, Aime, SEGA ID and related names/trademarks are ©SEGA.',
    disclaimerNotice: 'Disclaimer: Unofficial personal local tracker, not affiliated with SEGA Corporation. Provided as-is for personal use; no liability for service changes or usage.',
    checkWiki: 'Sync Wiki',
    checkingWiki: 'Syncing Wiki...',
    toastWikiDone: (r, n) => `Wiki checked: ${r} gate(s) relaxed${n ? `, ${n} new gate(s) found` : ''}`,
    toastWikiFailed: 'Wiki check failed',
    wikiNewGatesNotice: (names) => `New gate(s) detected on Wiki: ${names}`,
    wikiOpenLink: 'Open Wiki →',
    unsavedChanges: (n) => `${n} unsaved change${n === 1 ? '' : 's'}`,
    saveChanges: 'Save',
    savingChanges: 'Saving...',
    discardChanges: 'Discard',
    toastSaved: 'Changes saved',
    toastDiscarded: 'Unsaved changes discarded',
    welcomeTitle: 'Welcome to GatePulse LV',
    welcomeItems: [
      'Tap any Gate card to view and check off conditions. Changes stay as a draft until you tap "Save" on the bottom bar.',
      'Auto-sync ("Sync NET") has limited coverage: CHUNITHM-NET only exposes the latest 50 playlog entries (Standard Course required) and Titles. It cannot reliably detect Class Band completion date (AIR), Favorites/Recommended folder picks (AMAZON / VERSE), National Battle (SUN), Team Course, Avatar parts, or Map clears — treat it as an assistant and check remaining items manually.',
      'Auto-sync is strictly additive and will never overwrite manual checks or earlier auto checks. Items are tagged as "Manual" or "Auto".',
      'Never upload your local credential file or progress file publicly. Tap "?" in the top-right anytime for the full guide.',
    ],
    welcomeWarn: 'Note: Song-play conditions only count plays made on or after each Gate\'s release date.',
    welcomeFullGuide: 'Full Guide',
    welcomeOk: 'Got it',
    spoilerKicker: 'SPOILER WARNING',
    spoilerHiddenDesc: 'Hidden Gates unlocked after clearing ORIGIN–VERSE (contains spoilers)',
    spoilerShownDesc: 'Showing hidden Gates 11–13 (spoilers visible)',
    spoilerRevealBtn: (n) => `Reveal Hidden Gates (${n})`,
    spoilerHideBtn: 'Hide Spoilers',
    clearedAllDone: 'All Gates Cleared!',
  },
  ja: {
    appName: 'GatePulse LV',
    appDesc: 'CHUNITHM Linked VERSE\nゲート解禁条件・進捗管理ツール',
    pageTitle: 'GatePulse LV',
    langLabel: '中文',
    guideTitle: '使い方',
    backTop: '先頭へ戻る',
    syncBtn: 'NET同期',
    syncBtnRunning: '同期中...',
    syncConnecting: '接続中...',
    syncSynced: 'リアルタイム同期中',
    syncSaving: '保存中...',
    syncReconnecting: '再接続中...',
    syncOffline: 'オフライン',
    syncFailed: '同期失敗',
    statGateClear: 'ゲートクリア',
    statCondProgress: '解禁条件の進捗',
    clearedAllDone: '全10ゲートクリア達成！隠し要素が解放されます',
    clearedRemaining: (n) => `全制覇まであと ${n} ゲート`,
    readyGates: (done, total) => `${done} / ${total} ゲートの条件を達成済み`,
    searchPlaceholder: 'ゲート・曲名・作曲者で検索（例: 怒槌 / Kai / 定番）...',
    filterAll: 'すべて',
    filterUncleared: '未クリア',
    filterIncomplete: '条件未達成',
    filterCleared: 'クリア済み',
    hideDone: '達成済みの条件を隠す',
    expandAll: 'すべて開く',
    collapseAll: 'すべて閉じる',
    badgeCleared: 'GATE CLEAR',
    badgeReady: '条件達成・挑戦可',
    badgePending: (d, t) => `条件 ${d}/${t}`,
    bossPrefix: '課題曲：',
    condShort: (d, t) => `条件 ${d}/${t}`,
    btnClearedShort: '✓ クリア済み',
    btnMarkClearShort: '未クリア',
    btnClearedFull: '✓ クリア済み',
    btnMarkClearFull: 'クリア済みにする',
    spawnLabel: '出現条件：',
    origPrefix: '旧：',
    sectionConds: (d, t) => `解禁条件 (${d}/${t})`,
    batchUncheck: 'すべて解除',
    batchCheck: 'すべてチェック',
    spawnTag: '出現条件',
    noPendingConds: '未達成の条件はありません',
    bossKicker: 'GATE 課題曲',
    emptyList: '一致するゲート・条件がありません',
    offlineMsg: 'ローカルサーバーに接続できません',
    exportBackup: 'エクスポート',
    importBackup: 'インポート',
    resetAll: 'すべてリセット',
    sourcePrefix: '情報元：',
    sourceSuffix: ' · Mate稼働時点で全ゲートLinked LEVEL「I」緩和済み',
    toastSaveFailed: '保存に失敗しました（接続を確認してください）',
    toastExported: 'バックアップをエクスポートしました',
    toastImported: 'バックアップをインポートしました',
    toastImportFailed: 'インポート失敗：JSON形式が不正です',
    toastResetDone: 'すべての進捗をリセットしました',
    toastResetFailed: 'リセットに失敗しました',
    confirmReset: 'すべてのゲートと条件の進捗をリセットしますか？この操作は取り消せません。',
    toastSyncAdded: (c, g) => `同期完了：条件 +${c}、ゲート +${g}`,
    toastSyncNoChange: (n) => `同期完了：プレイ履歴 ${n} 件を確認（新規追加なし）`,
    toastSyncFailed: 'CHUNITHM-NET 同期に失敗しました',
    srcManual: '手動',
    srcAuto: '自動',
    copyrightNotice: '著作権表記：CHUNITHM、CHUNITHM-NET、Aime、SEGA ID 等の名称・商標の権利は ©SEGA に帰属します。',
    disclaimerNotice: '免責事項：本ツールは個人制作の非公式ローカル進捗管理ツールであり、株式会社セガとは一切関係ありません。本ツールの利用や外部サービスの仕様変更等により生じた損害について一切の責任を負いません。',
    checkWiki: 'Wiki同期',
    checkingWiki: 'Wiki同期中...',
    toastWikiDone: (r, n) => `Wikiを確認しました：${r} ゲート出現緩和済み${n ? `、新規ゲート ${n} 件検出` : ''}`,
    toastWikiFailed: 'Wikiの確認に失敗しました',
    wikiNewGatesNotice: (names) => `Wikiで新しいゲートを検出しました：${names}`,
    wikiOpenLink: 'Wikiを開く →',
    unsavedChanges: (n) => `未保存の変更が ${n} 件あります`,
    saveChanges: '保存',
    savingChanges: '保存中...',
    discardChanges: '破棄',
    toastSaved: '変更を保存しました',
    toastDiscarded: '未保存の変更を破棄しました',
    welcomeTitle: '使い方ガイド（初回表示）',
    welcomeItems: [
      'ゲートを開いて条件やクリア状態を切り替えた後、画面下部のバーで「保存」を押すと確定します。',
      'NET自動同期で取得できる情報には制限があります：CHUNITHM-NETの仕様上、直近50曲のプレイ履歴（スタンダードコース必要）・称号のみ判定可能で、クラス認定の帯（AIR）・選曲フォルダ（AMAZON／VERSE）、全国対戦（SUN）、チームコース、アバター、マップ完走は自動判定できません。補助機能として使い、対象外は手動でチェックしてください。',
      '同期は追記専用のため、既存の手動チェックや過去の自動チェックを上書き・解除することはありません（手動／自動タグで区別）。',
      'ローカル認証ファイルや進捗ファイルを公開環境へアップロードしないでください。右上の「?」からいつでも詳細を確認できます。',
    ],
    welcomeWarn: '注意：楽曲プレイ系の条件は、各ゲートの実装日以降のプレイのみ集計対象です。',
    welcomeFullGuide: '詳しい使い方を見る',
    welcomeOk: '確認して始める',
    spoilerKicker: 'SPOILER WARNING',
    spoilerHiddenDesc: 'ORIGIN〜VERSE 全10ゲートクリア後の隠し要素（ネタバレ注意）',
    spoilerShownDesc: '隠しゲート（11〜13）を表示中',
    spoilerRevealBtn: (n) => `隠しゲートを表示 (${n})`,
    spoilerHideBtn: '隠しゲートを隠す',
    clearedAllDone: '全ゲートクリア達成！',
  },
};

const SUPPORTED_LANGS = ['zh', 'zh-TW', 'ja', 'en'];

function detectInitialLang() {
  const saved = localStorage.getItem('lv_lang');
  if (SUPPORTED_LANGS.includes(saved)) return saved;
  const nav = (navigator.language || '').toLowerCase();
  if (nav.startsWith('ja')) return 'ja';
  if (nav.includes('tw') || nav.includes('hk') || nav.includes('hant')) return 'zh-TW';
  if (nav.startsWith('en')) return 'en';
  return 'zh';
}

const state = {
  lang: detectInitialLang(),
  gates: [],
  savedProgress: { conditions: {}, gatesCleared: {}, notes: {} },
  progress: { conditions: {}, gatesCleared: {}, notes: {} },
  saving: false,
  sync: { configured: false, running: false, lastSyncAt: null, lastError: null },
  wiki: { checking: false, checkedAt: null, relaxedCount: 0, newGates: [] },
  syncPillMode: '',
  syncPillKey: 'syncConnecting',
  filter: 'all',
  search: '',
  hideDone: false,
  showSpoilers: localStorage.getItem('lv_show_spoilers') === '1',
  openGates: new Set(['origin']),
};

const els = {
  gateList: document.getElementById('gateList'),
  clearedCount: document.getElementById('clearedCount'),
  clearedBar: document.getElementById('clearedBar'),
  clearedSub: document.getElementById('clearedSub'),
  condCount: document.getElementById('condCount'),
  condBar: document.getElementById('condBar'),
  readySub: document.getElementById('readySub'),
  syncStatus: document.getElementById('syncStatus'),
  chuniSyncBtn: document.getElementById('chuniSyncBtn'),
  guideBtn: document.getElementById('guideBtn'),
  langSelect: document.getElementById('langSelect'),
  searchInput: document.getElementById('searchInput'),
  clearSearch: document.getElementById('clearSearch'),
  hideDoneToggle: document.getElementById('hideDoneToggle'),
  expandAllBtn: document.getElementById('expandAllBtn'),
  collapseAllBtn: document.getElementById('collapseAllBtn'),
  exportBtn: document.getElementById('exportBtn'),
  wikiRefreshBtn: document.getElementById('wikiRefreshBtn'),
  wikiNotice: document.getElementById('wikiNotice'),
  importBtn: document.getElementById('importBtn'),
  importFile: document.getElementById('importFile'),
  resetBtn: document.getElementById('resetBtn'),
  saveBar: document.getElementById('saveBar'),
  saveBarText: document.getElementById('saveBarText'),
  saveBtn: document.getElementById('saveBtn'),
  discardBtn: document.getElementById('discardBtn'),
  backTopBtn: document.getElementById('backTopBtn'),
  welcomeModal: document.getElementById('welcomeModal'),
  welcomeTitle: document.getElementById('welcomeTitle'),
  welcomeBody: document.getElementById('welcomeBody'),
  welcomeGuideLink: document.getElementById('welcomeGuideLink'),
  welcomeOkBtn: document.getElementById('welcomeOkBtn'),
  toast: document.getElementById('toast'),
};

function t(key, ...args) {
  const dict = I18N[state.lang] || I18N.zh;
  const val = dict[key] ?? I18N.zh[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}

function pick(obj, field) {
  if (!obj) return '';
  const suffixMap = { 'zh-TW': 'Tw', ja: 'Ja', en: 'En' };
  const suffix = suffixMap[state.lang];
  if (suffix && obj[`${field}${suffix}`] !== undefined) {
    return obj[`${field}${suffix}`];
  }
  return obj[field] ?? '';
}

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
}

function setSyncState(mode, key) {
  state.syncPillMode = mode;
  state.syncPillKey = key;
  if (!els.syncStatus) return;
  els.syncStatus.className = `sync-pill ${mode}`;
  els.syncStatus.querySelector('.sync-text').textContent = t(key);
}

function applyStaticI18n() {
  const htmlLangMap = { zh: 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja', en: 'en' };
  document.documentElement.lang = htmlLangMap[state.lang] || 'zh-CN';
  document.title = t('pageTitle');
  if (els.langSelect) els.langSelect.value = state.lang;
  if (els.guideBtn) {
    els.guideBtn.title = t('guideTitle');
    els.guideBtn.setAttribute('aria-label', t('guideTitle'));
  }
  if (els.saveBtn) {
  els.saveBtn.addEventListener('click', commitProgress);
}

if (els.discardBtn) {
  els.discardBtn.addEventListener('click', () => {
    state.progress = cloneProgress(state.savedProgress);
    render();
    showToast(t('toastDiscarded'));
  });
}

window.addEventListener('beforeunload', (e) => {
  if (countUnsavedChanges() > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});

if (els.backTopBtn) {
    els.backTopBtn.title = t('backTop');
    els.backTopBtn.setAttribute('aria-label', t('backTop'));
  }
  els.searchInput.placeholder = t('searchPlaceholder');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  setSyncState(state.syncPillMode, state.syncPillKey);
  updateSyncBtn();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderLevelBadges(str) {
  if (!str) return '';
  const parts = String(str).split('/').map((s) => s.trim());
  const matches = parts.map((p) => p.match(/^([BAEMU]):(.+)$/));
  if (!matches.every(Boolean)) return '';
  return `<div class="lv-row">${matches
    .map((m) => {
      const code = m[1];
      const val = m[2].trim();
      return `<span class="lv-pill lv-${code.toLowerCase()}">${code} ${escapeHtml(val)}</span>`;
    })
    .join('')}</div>`;
}

function renderSourceTag(mark) {
  if (!mark) return '';
  const isAuto = mark === 'auto';
  const label = isAuto ? t('srcAuto') : t('srcManual');
  return `<span class="src-tag ${isAuto ? 'auto' : 'manual'}">${escapeHtml(label)}</span>`;
}

function getGateProgress(gate) {
  const total = gate.conditions.length;
  const done = gate.conditions.filter((c) => Boolean(state.progress.conditions[c.id])).length;
  const clearMark = state.progress.gatesCleared[gate.id] || null;
  const cleared = Boolean(clearMark);
  const ready = done === total;
  return { total, done, cleared, clearMark, ready };
}

function getActiveGates() {
  return state.showSpoilers ? state.gates : state.gates.filter((g) => !g.spoiler);
}

function updateDashboard() {
  const activeGates = getActiveGates();
  const totalGates = activeGates.length;
  let clearedGates = 0;
  let readyGates = 0;
  let totalConds = 0;
  let doneConds = 0;

  for (const g of activeGates) {
    const p = getGateProgress(g);
    if (p.cleared) clearedGates += 1;
    if (p.ready) readyGates += 1;
    totalConds += p.total;
    doneConds += p.done;
  }

  els.clearedCount.textContent = `${clearedGates} / ${totalGates}`;
  els.clearedBar.style.width = totalGates ? `${(clearedGates / totalGates) * 100}%` : '0%';
  els.clearedSub.textContent =
    clearedGates === totalGates && totalGates > 0
      ? t('clearedAllDone')
      : t('clearedRemaining', totalGates - clearedGates);

  els.condCount.textContent = `${doneConds} / ${totalConds}`;
  els.condBar.style.width = totalConds ? `${(doneConds / totalConds) * 100}%` : '0%';
  els.readySub.textContent = t('readyGates', readyGates, totalGates);
}

function matchesSearch(gate, query) {
  if (!query) return { gateMatch: true, matchedCondIds: null };
  const q = query.toLowerCase();
  const headerHit =
    gate.name.toLowerCase().includes(q) ||
    gate.shortName.toLowerCase().includes(q) ||
    gate.accessCardSummary.toLowerCase().includes(q) ||
    (gate.accessCardSummaryTw && gate.accessCardSummaryTw.toLowerCase().includes(q)) ||
    (gate.accessCardSummaryJa && gate.accessCardSummaryJa.toLowerCase().includes(q)) ||
    (gate.accessCardSummaryEn && gate.accessCardSummaryEn.toLowerCase().includes(q)) ||
    gate.bossSong.title.toLowerCase().includes(q) ||
    gate.bossSong.artist.toLowerCase().includes(q);

  const matchedCondIds = new Set();
  for (const c of gate.conditions) {
    if (
      c.label.toLowerCase().includes(q) ||
      (c.labelTw && c.labelTw.toLowerCase().includes(q)) ||
      (c.labelJa && c.labelJa.toLowerCase().includes(q)) ||
      (c.labelEn && c.labelEn.toLowerCase().includes(q)) ||
      (c.meta && c.meta.toLowerCase().includes(q)) ||
      (c.metaTw && c.metaTw.toLowerCase().includes(q)) ||
      (c.metaJa && c.metaJa.toLowerCase().includes(q)) ||
      (c.metaEn && c.metaEn.toLowerCase().includes(q))
    ) {
      matchedCondIds.add(c.id);
    }
  }

  return {
    gateMatch: headerHit || matchedCondIds.size > 0,
    matchedCondIds: headerHit ? null : matchedCondIds,
  };
}

function updateWikiNotice() {
  if (!els.wikiNotice) return;
  const list = (state.wiki && state.wiki.newGates) || [];
  if (!list.length) {
    els.wikiNotice.hidden = true;
    els.wikiNotice.innerHTML = '';
    return;
  }
  const names = list.map((g) => g.title || g.id).join(' / ');
  els.wikiNotice.hidden = false;
  els.wikiNotice.innerHTML = `${escapeHtml(t('wikiNewGatesNotice', names))}<a href="https://wikiwiki.jp/chunithmwiki/Linked%20VERSE#unlock_origin" target="_blank" rel="noreferrer">${escapeHtml(t('wikiOpenLink'))}</a>`;
}

function cloneProgress(p) {
  return {
    version: (p && p.version) || 1,
    updatedAt: (p && p.updatedAt) || null,
    conditions: { ...((p && p.conditions) || {}) },
    gatesCleared: { ...((p && p.gatesCleared) || {}) },
    notes: { ...((p && p.notes) || {}) },
  };
}

function countUnsavedChanges() {
  let diff = 0;
  const aCond = state.savedProgress.conditions || {};
  const bCond = state.progress.conditions || {};
  const condKeys = new Set([...Object.keys(aCond), ...Object.keys(bCond)]);
  for (const k of condKeys) {
    if ((aCond[k] || null) !== (bCond[k] || null)) diff += 1;
  }
  const aGate = state.savedProgress.gatesCleared || {};
  const bGate = state.progress.gatesCleared || {};
  const gateKeys = new Set([...Object.keys(aGate), ...Object.keys(bGate)]);
  for (const k of gateKeys) {
    if ((aGate[k] || null) !== (bGate[k] || null)) diff += 1;
  }
  return diff;
}

function updateSaveBar() {
  if (!els.saveBar) return;
  const n = countUnsavedChanges();
  const hasUnsaved = n > 0;
  els.saveBar.hidden = !hasUnsaved;
  document.body.classList.toggle('has-unsaved', hasUnsaved);
  if (hasUnsaved && els.saveBarText) {
    els.saveBarText.textContent = t('unsavedChanges', n);
  }
  if (els.saveBtn) {
    els.saveBtn.disabled = state.saving;
    els.saveBtn.textContent = state.saving ? t('savingChanges') : t('saveChanges');
  }
}

function render() {
  updateDashboard();
  updateWikiNotice();
  updateSaveBar();

  const query = state.search.trim();
  const mainCards = [];
  const spoilerCards = [];
  const spoilerCount = state.gates.filter((g) => g.spoiler).length;

  for (const gate of state.gates) {
    if (gate.spoiler && !state.showSpoilers) continue;
    const p = getGateProgress(gate);

    if (state.filter === 'uncleared' && p.cleared) continue;
    if (state.filter === 'cleared' && !p.cleared) continue;
    if (state.filter === 'incomplete' && p.ready) continue;

    const { gateMatch, matchedCondIds } = matchesSearch(gate, query);
    if (!gateMatch) continue;

    const isOpen = query ? true : state.openGates.has(gate.id);

    let statusBadge = `<span class="status-badge pending">${escapeHtml(t('badgePending', p.done, p.total))}</span>`;
    if (p.cleared) {
      statusBadge = `<span class="status-badge cleared">${escapeHtml(t('badgeCleared'))}</span>${renderSourceTag(p.clearMark)}`;
    } else if (p.ready) {
      statusBadge = `<span class="status-badge ready">${escapeHtml(t('badgeReady'))}</span>`;
    }

    const visibleConditions = gate.conditions.filter((c) => {
      if (matchedCondIds && !matchedCondIds.has(c.id)) return false;
      if (state.hideDone && state.progress.conditions[c.id]) return false;
      return true;
    });

    const spawnStrip = gate.spawnCondition.relaxed
      ? `<div class="spawn-strip">
           <span><strong>${escapeHtml(t('spawnLabel'))}</strong>${escapeHtml(pick(gate.spawnCondition, 'text'))}</span>
           <span class="orig">${escapeHtml(t('origPrefix'))}${escapeHtml(gate.spawnCondition.original)}</span>
         </div>`
      : '';

    const condHtml = visibleConditions.length
      ? visibleConditions
          .map((c) => {
            const mark = state.progress.conditions[c.id] || null;
            const done = Boolean(mark);
            const tag = c.type === 'spawn' ? `<span class="cond-tag">${escapeHtml(t('spawnTag'))}</span>` : '';
            const srcTag = renderSourceTag(mark);
            const label = pick(c, 'label');
            const meta = pick(c, 'meta');
            const levelHtml = renderLevelBadges(meta);
            return `
              <div class="cond-item ${done ? 'done' : ''}" data-action="toggle-cond" data-cond-id="${c.id}">
                <span class="cond-check" aria-hidden="true">${done ? '✓' : ''}</span>
                <div class="cond-content">
                  <div class="cond-label-row"><span class="cond-label">${tag}${escapeHtml(label)}</span>${srcTag}</div>
                  ${levelHtml || (meta ? `<div class="cond-meta">${escapeHtml(meta)}</div>` : '')}
                </div>
              </div>
            `;
          })
          .join('')
      : `<div class="cond-meta" style="padding: 8px 4px;">${escapeHtml(t('noPendingConds'))}</div>`;

    const notesList = pick(gate, 'accessCardNotes') || [];
    const notesHtml = notesList.length
      ? `<ul class="notes-box">${notesList.map((n) => `<li>${escapeHtml(n)}</li>`).join('')}</ul>`
      : '';

    const cardHtml = `
      <article class="gate-card ${isOpen ? 'open' : ''} ${p.cleared ? 'is-cleared' : ''}" style="--gate-accent: ${gate.accent}" data-gate-id="${gate.id}">
        <div class="gate-header" data-action="toggle-open" data-gate-id="${gate.id}">
          <div class="gate-header-main">
            <div class="gate-title-row">
              <span class="gate-num">#${gate.number}</span>
              <span class="gate-name">${escapeHtml(gate.name)}</span>
              ${statusBadge}
            </div>
            <div class="gate-meta-row">
              <span>${escapeHtml(t('bossPrefix'))}${escapeHtml(gate.bossSong.title)}</span>
              <span>${escapeHtml(t('condShort', p.done, p.total))}</span>
            </div>
          </div>
          <div class="gate-header-actions">
            <span class="status-pill-clear ${p.cleared ? 'active' : ''}">${escapeHtml(p.cleared ? t('btnClearedShort') : t('btnMarkClearShort'))}</span>
            <span class="chevron">▼</span>
          </div>
        </div>

        <div class="gate-body">
          ${spawnStrip}

          <div class="section-bar">
            <span class="section-title">${escapeHtml(t('sectionConds', p.done, p.total))}</span>
            <button
              type="button"
              class="batch-btn"
              data-action="batch-gate"
              data-gate-id="${gate.id}"
              data-target="${p.ready ? 'false' : 'true'}"
            >${escapeHtml(p.ready ? t('batchUncheck') : t('batchCheck'))}</button>
          </div>
          <p class="summary-line">${escapeHtml(pick(gate, 'accessCardSummary'))}</p>

          <div class="cond-list">${condHtml}</div>

          ${notesHtml}

          <div class="boss-card">
            <div>
              <div class="boss-kicker">${escapeHtml(t('bossKicker'))} · ${escapeHtml(gate.addedDate)}</div>
              <div class="boss-title">${escapeHtml(gate.bossSong.title)}</div>
              <div class="boss-artist">${escapeHtml(gate.bossSong.artist)}</div>
              ${renderLevelBadges(gate.bossSong.levels)}
              <div class="boss-detail">${escapeHtml(pick(gate.bossSong, 'detail'))}</div>
            </div>
            <button
              type="button"
              class="clear-btn ${p.cleared ? 'active' : ''}"
              data-action="toggle-gate"
              data-gate-id="${gate.id}"
            >${escapeHtml(p.cleared ? t('btnClearedFull') : t('btnMarkClearFull'))}</button>
          </div>
        </div>
      </article>
    `;
    if (gate.spoiler) spoilerCards.push(cardHtml);
    else mainCards.push(cardHtml);
  }

  const curtainHtml = spoilerCount
    ? `<div class="spoiler-curtain">
         <div class="spoiler-curtain-text">
           <span class="spoiler-kicker">${escapeHtml(t('spoilerKicker'))}</span>
           <span class="spoiler-desc">${escapeHtml(state.showSpoilers ? t('spoilerShownDesc') : t('spoilerHiddenDesc'))}</span>
         </div>
         <button type="button" class="spoiler-toggle-btn ${state.showSpoilers ? 'is-open' : ''}" data-action="toggle-spoilers">
           ${escapeHtml(state.showSpoilers ? t('spoilerHideBtn') : t('spoilerRevealBtn', spoilerCount))}
         </button>
       </div>`
    : '';

  const combined = [...mainCards];
  if (curtainHtml && (!query || state.showSpoilers)) {
    combined.push(curtainHtml);
  }
  combined.push(...spoilerCards);

  els.gateList.innerHTML =
    mainCards.length || spoilerCards.length
      ? combined.join('')
      : `<div class="empty-state">${escapeHtml(t('emptyList'))}</div>`;
}

async function commitProgress() {
  if (state.saving) return;
  state.saving = true;
  updateSaveBar();
  try {
    const res = await fetch('/api/progress', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state.progress),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.savedProgress = cloneProgress(data.progress);
    state.progress = cloneProgress(data.progress);
    showToast(t('toastSaved'));
  } catch (err) {
    showToast(t('toastSaveFailed'));
    console.error(err);
  } finally {
    state.saving = false;
    render();
  }
}

function updateSyncBtn() {
  if (!els.chuniSyncBtn) return;
  const labelEl = els.chuniSyncBtn.querySelector('.net-sync-label');
  if (state.sync.running) {
    els.chuniSyncBtn.disabled = true;
    if (labelEl) labelEl.textContent = t('syncBtnRunning');
  } else {
    els.chuniSyncBtn.disabled = false;
    if (labelEl) labelEl.textContent = t('syncBtn');
  }
}

async function loadState() {
  setSyncState('', 'syncConnecting');
  try {
    const res = await fetch('/api/state', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const hadUnsaved = countUnsavedChanges() > 0;
    state.gates = data.gates;
    state.savedProgress = cloneProgress(data.progress);
    if (!hadUnsaved) {
      state.progress = cloneProgress(data.progress);
    }
    if (data.sync) state.sync = data.sync;
    if (data.wiki) state.wiki = data.wiki;
    updateSyncBtn();
    setSyncState('ok', 'syncSynced');
    render();
  } catch (err) {
    setSyncState('err', 'syncOffline');
    els.gateList.innerHTML = `<div class="empty-state">${escapeHtml(t('offlineMsg'))}</div>`;
    console.error(err);
  }
}

function connectSSE() {
  if (typeof EventSource === 'undefined') return;
  const es = new EventSource('/api/events');
  es.addEventListener('open', () => {
    setSyncState('ok', 'syncSynced');
  });
  es.addEventListener('state', (ev) => {
    try {
      const data = JSON.parse(ev.data);
      const hadUnsaved = countUnsavedChanges() > 0;
      if (data.gates) state.gates = data.gates;
      if (data.progress) {
        state.savedProgress = cloneProgress(data.progress);
        if (!hadUnsaved) {
          state.progress = cloneProgress(data.progress);
        }
      }
      if (data.sync) state.sync = data.sync;
      if (data.wiki) state.wiki = data.wiki;
      updateSyncBtn();
      render();
    } catch {
      // ignore
    }
  });
  es.addEventListener('error', () => {
    setSyncState('', 'syncReconnecting');
  });
}

els.langSelect.addEventListener('change', () => {
  state.lang = els.langSelect.value;
  localStorage.setItem('lv_lang', state.lang);
  if (els.saveBtn) {
  els.saveBtn.addEventListener('click', commitProgress);
}

if (els.discardBtn) {
  els.discardBtn.addEventListener('click', () => {
    state.progress = cloneProgress(state.savedProgress);
    render();
    showToast(t('toastDiscarded'));
  });
}

window.addEventListener('beforeunload', (e) => {
  if (countUnsavedChanges() > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});

if (els.backTopBtn) {
  const syncBackTop = () => {
    els.backTopBtn.hidden = window.scrollY < 180;
  };
  window.addEventListener('scroll', syncBackTop, { passive: true });
  els.backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  syncBackTop();
}

function renderWelcomeModal() {
  if (!els.welcomeModal) return;
  if (els.welcomeTitle) els.welcomeTitle.textContent = t('welcomeTitle');
  if (els.welcomeGuideLink) els.welcomeGuideLink.textContent = t('welcomeFullGuide');
  if (els.welcomeOkBtn) els.welcomeOkBtn.textContent = t('welcomeOk');
  if (els.welcomeBody) {
    const items = t('welcomeItems') || [];
    els.welcomeBody.innerHTML = `
      <ul>${items.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      <div class="modal-warn">${escapeHtml(t('welcomeWarn'))}</div>
    `;
  }
}

function maybeShowWelcomeModal() {
  if (!els.welcomeModal) return;
  if (!localStorage.getItem('lv_guide_seen')) {
    renderWelcomeModal();
    els.welcomeModal.hidden = false;
  }
}

function closeWelcomeModal() {
  localStorage.setItem('lv_guide_seen', '1');
  if (els.welcomeModal) els.welcomeModal.hidden = true;
}

if (els.welcomeOkBtn) {
  els.welcomeOkBtn.addEventListener('click', closeWelcomeModal);
}
if (els.welcomeGuideLink) {
  els.welcomeGuideLink.addEventListener('click', () => {
    localStorage.setItem('lv_guide_seen', '1');
  });
}
if (els.welcomeModal) {
  els.welcomeModal.addEventListener('click', (e) => {
    if (e.target === els.welcomeModal) closeWelcomeModal();
  });
}

applyStaticI18n();
maybeShowWelcomeModal();
  render();
});

els.chuniSyncBtn.addEventListener('click', async () => {
  state.sync.running = true;
  updateSyncBtn();
  try {
    const res = await fetch('/api/sync', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || `HTTP ${res.status}`);
    }
    state.savedProgress = cloneProgress(data.progress);
    state.progress = cloneProgress(data.progress);
    if (data.sync) state.sync = data.sync;
    render();
    const r = data.result;
    if (r.addedConditions.length || r.addedGates.length) {
      showToast(t('toastSyncAdded', r.addedConditions.length, r.addedGates.length));
    } else {
      showToast(t('toastSyncNoChange', r.playlogCount));
    }
  } catch (err) {
    showToast(err.message || t('toastSyncFailed'));
  } finally {
    state.sync.running = false;
    updateSyncBtn();
  }
});

els.gateList.addEventListener('click', (e) => {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  if (action === 'toggle-spoilers') {
    state.showSpoilers = !state.showSpoilers;
    localStorage.setItem('lv_show_spoilers', state.showSpoilers ? '1' : '0');
    render();
    return;
  }

  if (action === 'toggle-gate') {
    e.stopPropagation();
    const gateId = target.dataset.gateId;
    const next = !state.progress.gatesCleared[gateId];
    if (next) state.progress.gatesCleared[gateId] = 'manual';
    else delete state.progress.gatesCleared[gateId];
    render();
    return;
  }

  if (action === 'toggle-cond') {
    const condId = target.dataset.condId;
    const next = !state.progress.conditions[condId];
    if (next) state.progress.conditions[condId] = 'manual';
    else delete state.progress.conditions[condId];
    render();
    return;
  }

  if (action === 'batch-gate') {
    e.stopPropagation();
    const gateId = target.dataset.gateId;
    const done = target.dataset.target === 'true';
    const gate = state.gates.find((g) => g.id === gateId);
    if (!gate) return;
    const conditionIds = gate.conditions.map((c) => c.id);
    for (const cid of conditionIds) {
      if (done) {
        if (!state.progress.conditions[cid]) state.progress.conditions[cid] = 'manual';
      } else {
        delete state.progress.conditions[cid];
      }
    }
    render();
    return;
  }

  if (action === 'toggle-open') {
    const gateId = target.dataset.gateId;
    if (state.openGates.has(gateId)) state.openGates.delete(gateId);
    else state.openGates.add(gateId);
    render();
  }
});

document.querySelectorAll('.pill[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pill[data-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.filter = btn.dataset.filter;
    render();
  });
});

els.searchInput.addEventListener('input', () => {
  state.search = els.searchInput.value;
  els.clearSearch.hidden = !state.search;
  render();
});

els.clearSearch.addEventListener('click', () => {
  state.search = '';
  els.searchInput.value = '';
  els.clearSearch.hidden = true;
  render();
});

els.hideDoneToggle.addEventListener('change', () => {
  state.hideDone = els.hideDoneToggle.checked;
  render();
});

els.expandAllBtn.addEventListener('click', () => {
  state.gates.forEach((g) => state.openGates.add(g.id));
  render();
});

els.collapseAllBtn.addEventListener('click', () => {
  state.openGates.clear();
  render();
});

els.wikiRefreshBtn.addEventListener('click', async () => {
  const labelEl = els.wikiRefreshBtn.querySelector('.wiki-sync-label');
  els.wikiRefreshBtn.disabled = true;
  if (labelEl) labelEl.textContent = t('checkingWiki');
  try {
    const res = await fetch('/api/wiki/refresh', { method: 'POST' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    if (data.gates) state.gates = data.gates;
    if (data.wiki) state.wiki = data.wiki;
    render();
    showToast(t('toastWikiDone', state.wiki.relaxedCount, state.wiki.newGates.length));
  } catch (err) {
    showToast(err.message || t('toastWikiFailed'));
  } finally {
    els.wikiRefreshBtn.disabled = false;
    if (labelEl) labelEl.textContent = t('checkWiki');
  }
});

els.exportBtn.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state.progress, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `gatepulse-lv-progress-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast(t('toastExported'));
});

els.importBtn.addEventListener('click', () => {
  els.importFile.click();
});

els.importFile.addEventListener('change', async () => {
  const file = els.importFile.files[0];
  els.importFile.value = '';
  if (!file) return;
  try {
    const text = await file.text();
    const json = JSON.parse(text);
    const res = await fetch('/api/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(json),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.savedProgress = cloneProgress(data.progress);
    state.progress = cloneProgress(data.progress);
    render();
    showToast(t('toastImported'));
  } catch (err) {
    showToast(t('toastImportFailed'));
    console.error(err);
  }
});

els.resetBtn.addEventListener('click', async () => {
  if (!window.confirm(t('confirmReset'))) {
    return;
  }
  try {
    const res = await fetch('/api/reset', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.savedProgress = cloneProgress(data.progress);
    state.progress = cloneProgress(data.progress);
    render();
    showToast(t('toastResetDone'));
  } catch (err) {
    showToast(t('toastResetFailed'));
    console.error(err);
  }
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    loadState();
  }
});

if (els.saveBtn) {
  els.saveBtn.addEventListener('click', commitProgress);
}

if (els.discardBtn) {
  els.discardBtn.addEventListener('click', () => {
    state.progress = cloneProgress(state.savedProgress);
    render();
    showToast(t('toastDiscarded'));
  });
}

window.addEventListener('beforeunload', (e) => {
  if (countUnsavedChanges() > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});

if (els.backTopBtn) {
  const syncBackTop = () => {
    els.backTopBtn.hidden = window.scrollY < 180;
  };
  window.addEventListener('scroll', syncBackTop, { passive: true });
  els.backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  syncBackTop();
}

function renderWelcomeModal() {
  if (!els.welcomeModal) return;
  if (els.welcomeTitle) els.welcomeTitle.textContent = t('welcomeTitle');
  if (els.welcomeGuideLink) els.welcomeGuideLink.textContent = t('welcomeFullGuide');
  if (els.welcomeOkBtn) els.welcomeOkBtn.textContent = t('welcomeOk');
  if (els.welcomeBody) {
    const items = t('welcomeItems') || [];
    els.welcomeBody.innerHTML = `
      <ul>${items.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
      <div class="modal-warn">${escapeHtml(t('welcomeWarn'))}</div>
    `;
  }
}

function maybeShowWelcomeModal() {
  if (!els.welcomeModal) return;
  if (!localStorage.getItem('lv_guide_seen')) {
    renderWelcomeModal();
    els.welcomeModal.hidden = false;
  }
}

function closeWelcomeModal() {
  localStorage.setItem('lv_guide_seen', '1');
  if (els.welcomeModal) els.welcomeModal.hidden = true;
}

if (els.welcomeOkBtn) {
  els.welcomeOkBtn.addEventListener('click', closeWelcomeModal);
}
if (els.welcomeGuideLink) {
  els.welcomeGuideLink.addEventListener('click', () => {
    localStorage.setItem('lv_guide_seen', '1');
  });
}
if (els.welcomeModal) {
  els.welcomeModal.addEventListener('click', (e) => {
    if (e.target === els.welcomeModal) closeWelcomeModal();
  });
}

applyStaticI18n();
maybeShowWelcomeModal();
loadState();
connectSSE();
