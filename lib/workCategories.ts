// 施工内容のカテゴリ定義
export interface WorkCategory {
  id: string
  name: string
  nameEn: string
  hasBeforeAfter: boolean
}

// 施工内容のマスターデータ
export const workCategories: WorkCategory[] = [
  // 屋根関連
  { id: 'roof-high-pressure', name: '屋根高圧洗浄', nameEn: 'yanekouatusenjou', hasBeforeAfter: true },
  { id: 'roof-primer', name: '屋根下塗り', nameEn: 'yanesitadori', hasBeforeAfter: true },
  { id: 'roof-middle', name: '屋根中塗り', nameEn: 'yanenakadori', hasBeforeAfter: true },
  { id: 'roof-top', name: '屋根上塗り', nameEn: 'yanewadadori', hasBeforeAfter: true },
  
  // 外壁関連
  { id: 'wall-high-pressure', name: '外壁高圧洗浄', nameEn: 'gaibekouatusenjou', hasBeforeAfter: true },
  { id: 'wall-primer', name: '外壁下塗り', nameEn: 'gaibesitadori', hasBeforeAfter: true },
  { id: 'wall-middle', name: '外壁中塗り', nameEn: 'gaibenakadori', hasBeforeAfter: true },
  { id: 'wall-top', name: '外壁上塗り', nameEn: 'gaibewadadori', hasBeforeAfter: true },
  
  // 雨どい関連
  { id: 'gutter-primer', name: '雨どい下塗り', nameEn: 'amadoisitadori', hasBeforeAfter: true },
  { id: 'gutter-top', name: '雨どい上塗り', nameEn: 'amadoiwadadori', hasBeforeAfter: true },
  
  // 雨戸関連
  { id: 'shutter-primer', name: '雨戸下塗り', nameEn: 'amadositadori', hasBeforeAfter: true },
  { id: 'shutter-middle', name: '雨戸中塗り', nameEn: 'amadonakadori', hasBeforeAfter: true },
  { id: 'shutter-top', name: '雨戸上塗り', nameEn: 'amadowadadori', hasBeforeAfter: true },
  
  // その他
  { id: 'other-painting', name: 'その他塗装', nameEn: 'sonotatoso', hasBeforeAfter: true },
]

// ビフォー・アフターの選択肢
export const beforeAfterOptions = [
  { id: 'before', name: 'ビフォー', nameEn: 'before' },
  { id: 'after', name: 'アフター', nameEn: 'after' },
]

// 漢字をローマ字に変換する関数（簡易版）
export function convertToRomanji(text: string): string {
  const conversionMap: { [key: string]: string } = {
    // ひらがな
    'あ': 'a', 'い': 'i', 'う': 'u', 'え': 'e', 'お': 'o',
    'か': 'ka', 'き': 'ki', 'く': 'ku', 'け': 'ke', 'こ': 'ko',
    'が': 'ga', 'ぎ': 'gi', 'ぐ': 'gu', 'げ': 'ge', 'ご': 'go',
    'さ': 'sa', 'し': 'shi', 'す': 'su', 'せ': 'se', 'そ': 'so',
    'ざ': 'za', 'じ': 'ji', 'ず': 'zu', 'ぜ': 'ze', 'ぞ': 'zo',
    'た': 'ta', 'ち': 'chi', 'つ': 'tsu', 'て': 'te', 'と': 'to',
    'だ': 'da', 'ぢ': 'ji', 'づ': 'zu', 'で': 'de', 'ど': 'do',
    'な': 'na', 'に': 'ni', 'ぬ': 'nu', 'ね': 'ne', 'の': 'no',
    'は': 'ha', 'ひ': 'hi', 'ふ': 'fu', 'へ': 'he', 'ほ': 'ho',
    'ば': 'ba', 'び': 'bi', 'ぶ': 'bu', 'べ': 'be', 'ぼ': 'bo',
    'ぱ': 'pa', 'ぴ': 'pi', 'ぷ': 'pu', 'ぺ': 'pe', 'ぽ': 'po',
    'ま': 'ma', 'み': 'mi', 'む': 'mu', 'め': 'me', 'も': 'mo',
    'や': 'ya', 'ゆ': 'yu', 'よ': 'yo',
    'ら': 'ra', 'り': 'ri', 'る': 'ru', 'れ': 're', 'ろ': 'ro',
    'わ': 'wa', 'を': 'wo', 'ん': 'n',
    
    // カタカナ
    'ア': 'a', 'イ': 'i', 'ウ': 'u', 'エ': 'e', 'オ': 'o',
    'カ': 'ka', 'キ': 'ki', 'ク': 'ku', 'ケ': 'ke', 'コ': 'ko',
    'ガ': 'ga', 'ギ': 'gi', 'グ': 'gu', 'ゲ': 'ge', 'ゴ': 'go',
    'サ': 'sa', 'シ': 'shi', 'ス': 'su', 'セ': 'se', 'ソ': 'so',
    'ザ': 'za', 'ジ': 'ji', 'ズ': 'zu', 'ゼ': 'ze', 'ゾ': 'zo',
    'タ': 'ta', 'チ': 'chi', 'ツ': 'tsu', 'テ': 'te', 'ト': 'to',
    'ダ': 'da', 'ヂ': 'ji', 'ヅ': 'zu', 'デ': 'de', 'ド': 'do',
    'ナ': 'na', 'ニ': 'ni', 'ヌ': 'nu', 'ネ': 'ne', 'ノ': 'no',
    'ハ': 'ha', 'ヒ': 'hi', 'フ': 'fu', 'ヘ': 'he', 'ホ': 'ho',
    'バ': 'ba', 'ビ': 'bi', 'ブ': 'bu', 'ベ': 'be', 'ボ': 'bo',
    'パ': 'pa', 'ピ': 'pi', 'プ': 'pu', 'ペ': 'pe', 'ポ': 'po',
    'マ': 'ma', 'ミ': 'mi', 'ム': 'mu', 'メ': 'me', 'モ': 'mo',
    'ヤ': 'ya', 'ユ': 'yu', 'ヨ': 'yo',
    'ラ': 'ra', 'リ': 'ri', 'ル': 'ru', 'レ': 're', 'ロ': 'ro',
    'ワ': 'wa', 'ヲ': 'wo', 'ン': 'n',
    
    // 長音記号
    'ー': '-', '－': '-',
    
    // 記号
    '　': '', ' ': '',
  }

  let result = ''
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i]
    
    if (conversionMap[char]) {
      result += conversionMap[char]
    } else if (/[a-zA-Z0-9]/.test(char)) {
      // 英数字はそのまま
      result += char.toLowerCase()
    } else if (/[一-龯]/.test(char)) {
      // 漢字の場合は簡易的な変換（実際のプロジェクトでは外部ライブラリの使用を推奨）
      result += convertKanjiToRomanji(char)
    } else {
      // その他の文字はスキップ
      continue
    }
  }
  
  return result
}

// 漢字をローマ字に変換する簡易関数
function convertKanjiToRomanji(kanji: string): string {
  const kanjiMap: { [key: string]: string } = {
    // よく使われる漢字の簡易変換
    '田': 'ta', '中': 'naka', '浩': 'hiro', '紀': 'ki',
    '山': 'yama', '川': 'kawa', '木': 'ki',
    '林': 'hayashi', '森': 'mori', '石': 'ishi', '水': 'mizu',
    '火': 'hi', '土': 'tsuchi', '金': 'kane', '銀': 'gin',
    '青': 'ao', '赤': 'aka', '白': 'shiro', '黒': 'kuro',
    '大': 'dai', '小': 'sho', '高': 'taka', '低': 'hikui',
    '新': 'shin', '古': 'furui', '麗': 'rei',
    '一': 'ichi', '二': 'ni', '三': 'san', '四': 'yon',
    '五': 'go', '六': 'roku', '七': 'nana', '八': 'hachi',
    '九': 'kyu', '十': 'ju', '百': 'hyaku', '千': 'sen',
    '万': 'man', '億': 'oku',
    // 名前でよく使われる漢字
    '太': 'ta', '郎': 'ro', '子': 'ko', '美': 'mi',
    '智': 'tomo', '雄': 'o', '夫': 'o', '男': 'o',
    '女': 'jo', '花': 'hana', '愛': 'ai', '心': 'kokoro',
    '和': 'wa', '平': 'hei', '安': 'an', '幸': 'sachi',
    // 施工関連の漢字
    '屋': 'ya', '根': 'ne', '外': 'gai', '壁': 'heki',
    '雨': 'ame', '戸': 'to', '塗': 'nuri', '装': 'so',
    '工': 'ko', '事': 'ji', '作': 'saku', '業': 'gyo',
    '施': 'shi', '行': 'gyo', '圧': 'atsu',
    '洗': 'sen', '浄': 'jō', '下': 'shita',
    '上': 'ue', '他': 'ta', '其': 'sono',
  }
  
  return kanjiMap[kanji] || kanji
}

// ファイル名を生成する関数
export function generateFileName(customerName: string, workCategory: WorkCategory, beforeAfter: string, originalFileName: string): string {
  // 顧客名をローマ字に変換
  const customerRomanji = convertToRomanji(customerName)
  
  // 拡張子を取得（大文字小文字を問わず）
  const extension = originalFileName.split('.').pop()?.toLowerCase() || ''
  
  // ファイル名を生成
  const fileName = `${customerRomanji}-${workCategory.nameEn}-${beforeAfter}.${extension}`
  
  return fileName
}

// 施工内容の選択肢を取得する関数
export function getWorkCategoryOptions(): Array<{id: string, label: string, beforeAfter: boolean}> {
  return workCategories.map(category => ({
    id: category.id,
    label: category.name,
    beforeAfter: category.hasBeforeAfter
  }))
}
