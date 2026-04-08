import type { LanguageCode } from '../types/ui'

type Dictionary = {
  tabs: {
    home: string
    moods: string
    stats: string
    settings: string
  }
  weekdays: string[]
  calendarTitle: string
  calendarMonth: string
  moodPalette: string
  openEntry: string
  moodsLabelMap: Record<string, string>
  settingsTitle: string
  settingsSub: string
  languageTitle: string
  preferencesTitle: string
  moodColorsTitle: string
  resetDefault: string
  addMoodPlaceholder: string
  addMoodButton: string
  removeMood: string
  statsTitle: string
  statsSub: string
  moodBreakdown: string
  loginTitle: string
  continueButton: string
}

export const translations: Record<LanguageCode, Dictionary> = {
  en: {
    tabs: {
      home: 'HOME',
      moods: 'MOODS',
      stats: 'STATS',
      settings: 'SETTINGS',
    },
    weekdays: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
    calendarTitle: 'Daily Diary',
    calendarMonth: 'April 2026',
    moodPalette: 'Mood Palette',
    openEntry: "Open Today's Entry",
    moodsLabelMap: {
      calm: 'Calm',
      energetic: 'Energetic',
      reflective: 'Reflective',
      clear: 'Clear',
    },
    settingsTitle: 'Settings',
    settingsSub: 'Manage your account',
    languageTitle: 'Language',
    preferencesTitle: 'Preferences',
    moodColorsTitle: 'Mood Colors',
    resetDefault: 'Reset Default',
    addMoodPlaceholder: 'new mood name',
    addMoodButton: 'Add mood',
    removeMood: 'Remove',
    statsTitle: 'Stats',
    statsSub: 'Your mood trends',
    moodBreakdown: 'Mood breakdown',
    loginTitle: 'Login',
    continueButton: 'Continue',
  },
  vi: {
    tabs: {
      home: 'TRANG CHỦ',
      moods: 'CẢM XÚC',
      stats: 'THỐNG KÊ',
      settings: 'CÀI ĐẶT',
    },
    weekdays: ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'],
    calendarTitle: 'Nhật ký hằng ngày',
    calendarMonth: 'Tháng 4 2026',
    moodPalette: 'Bảng màu tâm trạng',
    openEntry: 'Mở nhật ký hôm nay',
    moodsLabelMap: {
      calm: 'Bình yên',
      energetic: 'Năng lượng',
      reflective: 'Chiêm nghiệm',
      clear: 'Rõ ràng',
    },
    settingsTitle: 'Cài đặt',
    settingsSub: 'Quản lý tài khoản của bạn',
    languageTitle: 'Ngôn ngữ',
    preferencesTitle: 'Tuỳ chọn',
    moodColorsTitle: 'Màu tâm trạng',
    resetDefault: 'Khôi phục mặc định',
    addMoodPlaceholder: 'tên mood mới',
    addMoodButton: 'Thêm mood',
    removeMood: 'Xoá',
    statsTitle: 'Thống kê',
    statsSub: 'Xu hướng tâm trạng của bạn',
    moodBreakdown: 'Phân bố tâm trạng',
    loginTitle: 'Đăng nhập',
    continueButton: 'Tiếp tục',
  },
  ja: {
    tabs: {
      home: 'ホーム',
      moods: 'ムード',
      stats: '統計',
      settings: '設定',
    },
    weekdays: ['日', '月', '火', '水', '木', '金', '土'],
    calendarTitle: 'デイリーダイアリー',
    calendarMonth: '2026年4月',
    moodPalette: 'ムードパレット',
    openEntry: '今日の記録を開く',
    moodsLabelMap: {
      calm: '穏やか',
      energetic: '元気',
      reflective: '内省',
      clear: 'クリア',
    },
    settingsTitle: '設定',
    settingsSub: 'アカウント管理',
    languageTitle: '言語',
    preferencesTitle: '設定項目',
    moodColorsTitle: 'ムードカラー',
    resetDefault: '初期色に戻す',
    addMoodPlaceholder: '新しいムード名',
    addMoodButton: '追加',
    removeMood: '削除',
    statsTitle: '統計',
    statsSub: 'ムードの傾向',
    moodBreakdown: 'ムード内訳',
    loginTitle: 'ログイン',
    continueButton: '続ける',
  },
}
