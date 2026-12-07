import { useEffect, useState } from 'react';
import LessonThree from './LessonThree';
import LessonFour from './LessonFour';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Headphones,
  Heart,
  Home,
  LockKeyhole,
  Mic2,
  Play,
  RefreshCw,
  Search,
  ShoppingBasket,
  Shuffle,
  Sparkles,
  Star,
  Volume2,
  X,
} from 'lucide-react';

type Page =
  | 'home'
  | 'dialogue'
  | 'words'
  | 'menu'
  | 'listening'
  | 'sentences'
  | 'extra'
  | 'mixer'
  | 'homework';
type Vocab = { en: string; cn: string; emoji: string; cat: string };
type ScriptLine = { who: string; whoCn: string; en: string; cn: string };
type Blank = {
  before: string;
  after: string;
  cn: string;
  answer: string;
  choices: string[];
};
type Listening = {
  audio: string;
  question: string;
  cn: string;
  choices: string[];
  correct: number;
  explain: string;
};
type Progress = {
  checks: boolean[];
  bestSentences: number;
  bestExtra: number;
  bestListening: number;
  swaps: number;
  visited: string[];
};

const lessons = [
  'Finding products & asking for help',
  'Self-checkout & payment help',
  'Ordering a customised sandwich',
  'Eating out at a restaurant',
  'Ordering coffee and asking questions',
  'Sending money overseas at a bank',
  'Asking about fixed deposits',
  'Calling about a mobile phone plan',
  'Arranging an appliance repair',
  'Finding the Grab or taxi pickup point',
  'Correcting a taxi route or drop-off',
  'Thanking staff and accepting help',
  'Neighbourly small talk',
  'Making a hotel booking',
  'Changing a restaurant reservation',
  'Understanding insurance coverage',
  'Submitting an insurance claim',
  'Helper communication: Laundry & clothes care',
  'Helper communication: Cleaning & household routines',
  'Helper communication: Cooking & meal preparation',
];
const vocab: Vocab[] = [
  { en: 'organic eggs', cn: '有机鸡蛋', emoji: '🥚', cat: 'Dairy & eggs' },
  { en: 'fresh milk', cn: '鲜牛奶', emoji: '🥛', cat: 'Dairy & eggs' },
  { en: 'butter', cn: '黄油', emoji: '🧈', cat: 'Dairy & eggs' },
  { en: 'cheese', cn: '奶酪', emoji: '🧀', cat: 'Dairy & eggs' },
  { en: 'yoghurt', cn: '酸奶', emoji: '🥣', cat: 'Dairy & eggs' },
  { en: 'soy milk', cn: '豆奶', emoji: '🫘', cat: 'Dairy & eggs' },
  { en: 'tofu', cn: '豆腐', emoji: '🍲', cat: 'Dairy & eggs' },
  { en: 'apples', cn: '苹果', emoji: '🍎', cat: 'Fruit & vegetables' },
  { en: 'bananas', cn: '香蕉', emoji: '🍌', cat: 'Fruit & vegetables' },
  { en: 'oranges', cn: '橙子', emoji: '🍊', cat: 'Fruit & vegetables' },
  { en: 'spinach', cn: '菠菜', emoji: '🥬', cat: 'Fruit & vegetables' },
  { en: 'carrots', cn: '胡萝卜', emoji: '🥕', cat: 'Fruit & vegetables' },
  { en: 'tomatoes', cn: '番茄', emoji: '🍅', cat: 'Fruit & vegetables' },
  { en: 'broccoli', cn: '西兰花', emoji: '🥦', cat: 'Fruit & vegetables' },
  { en: 'mushrooms', cn: '蘑菇', emoji: '🍄', cat: 'Fruit & vegetables' },
  { en: 'onions', cn: '洋葱', emoji: '🧅', cat: 'Fruit & vegetables' },
  { en: 'cucumbers', cn: '黄瓜', emoji: '🥒', cat: 'Fruit & vegetables' },
  { en: 'ginger', cn: '生姜', emoji: '🫚', cat: 'Fruit & vegetables' },
  { en: 'brown rice', cn: '糙米', emoji: '🍚', cat: 'Pantry & groceries' },
  { en: 'noodles', cn: '面条', emoji: '🍜', cat: 'Pantry & groceries' },
  { en: 'pasta', cn: '意大利面', emoji: '🍝', cat: 'Pantry & groceries' },
  { en: 'olive oil', cn: '橄榄油', emoji: '🫒', cat: 'Pantry & groceries' },
  {
    en: 'wholemeal bread',
    cn: '全麦面包',
    emoji: '🍞',
    cat: 'Pantry & groceries',
  },
  { en: 'cereal', cn: '早餐麦片', emoji: '🥣', cat: 'Pantry & groceries' },
  { en: 'tea bags', cn: '茶包', emoji: '🫖', cat: 'Pantry & groceries' },
  { en: 'coffee beans', cn: '咖啡豆', emoji: '☕', cat: 'Pantry & groceries' },
  { en: 'flour', cn: '面粉', emoji: '🌾', cat: 'Pantry & groceries' },
  {
    en: 'frozen dumplings',
    cn: '冷冻饺子',
    emoji: '🥟',
    cat: 'Pantry & groceries',
  },
  { en: 'honey', cn: '蜂蜜', emoji: '🍯', cat: 'Pantry & groceries' },
  { en: 'laundry detergent', cn: '洗衣液', emoji: '🧺', cat: 'Household' },
  { en: 'dishwashing liquid', cn: '洗洁精', emoji: '🫧', cat: 'Household' },
  { en: 'tissues', cn: '纸巾', emoji: '🧻', cat: 'Household' },
  { en: 'toilet paper', cn: '卫生纸', emoji: '🧻', cat: 'Household' },
  { en: 'shampoo', cn: '洗发水', emoji: '🧴', cat: 'Household' },
  { en: 'hand soap', cn: '洗手液', emoji: '🧼', cat: 'Household' },
  { en: 'batteries', cn: '电池', emoji: '🔋', cat: 'Household' },
  { en: 'rubbish bags', cn: '垃圾袋', emoji: '🗑️', cat: 'Household' },
  { en: 'aluminium foil', cn: '锡纸', emoji: '🍽️', cat: 'Household' },
  { en: 'cleaning spray', cn: '清洁喷雾', emoji: '🧽', cat: 'Household' },
];
const vocabularyPhotoIds: Record<string, number> = {
  'organic eggs': 33653802,
  'fresh milk': 5946745,
  'butter': 7110152,
  'cheese': 4187779,
  'yoghurt': 4601975,
  'soy milk': 3735192,
  'tofu': 4518586,
  'apples': 7333138,
  'bananas': 30638162,
  'oranges': 54369,
  'spinach': 28797268,
  'carrots': 6740689,
  'tomatoes': 38444066,
  'broccoli': 7657091,
  'mushrooms': 5950421,
  'onions': 4197441,
  'cucumbers': 8755152,
  'ginger': 16122311,
  'brown rice': 1311771,
  'noodles': 4518669,
  'pasta': 4518806,
  'olive oil': 21911357,
  'wholemeal bread': 162846,
  'cereal': 17525096,
  'tea bags': 6634296,
  'coffee beans': 7937402,
  'flour': 7965895,
  'frozen dumplings': 8278173,
  'honey': 5634205,
  'laundry detergent': 5217897,
  'dishwashing liquid': 31175781,
  'tissues': 11911824,
  'toilet paper': 3963090,
  'shampoo': 14656326,
  'hand soap': 7262472,
  'batteries': 7011668,
  'rubbish bags': 5994772,
  'aluminium foil': 4017431,
  'cleaning spray': 28576621
};

const photoUrl = (word: string): string => {
  const id = vocabularyPhotoIds[word];
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=720&h=490&fit=crop`;
};

const helperWords = [
  { en: 'aisle', cn: '货架通道 / 走道', emoji: '↔️' },
  { en: 'shelf', cn: '货架', emoji: '🗄️' },
  { en: 'six-pack', cn: '六个装', emoji: '6️⃣' },
  { en: 'smaller', cn: '较小的', emoji: '🔎' },
  { en: 'organic', cn: '有机的', emoji: '🌱' },
  { en: 'near', cn: '附近', emoji: '📍' },
  { en: 'turn right', cn: '右转', emoji: '↪️' },
  { en: 'sold out', cn: '卖完了 / 缺货', emoji: '🚫' },
];
const script: ScriptLine[] = [
  {
    who: 'Customer',
    whoCn: '顾客（你）',
    en: 'Excuse me, could you help me find the organic eggs?',
    cn: '不好意思，您能帮我找有机鸡蛋吗？',
  },
  {
    who: 'Staff',
    whoCn: '店员',
    en: 'Of course. They are in aisle five, near the milk.',
    cn: '当然。它们在第五通道，靠近牛奶。',
  },
  {
    who: 'Customer',
    whoCn: '顾客（你）',
    en: 'Sorry, did you say aisle five?',
    cn: '不好意思，您说第五通道吗？',
  },
  {
    who: 'Staff',
    whoCn: '店员',
    en: 'Yes. Walk straight and turn right.',
    cn: '是的。一直走然后右转。',
  },
  {
    who: 'Customer',
    whoCn: '顾客（你）',
    en: 'Thank you. Are these the organic eggs?',
    cn: '谢谢。这些是有机鸡蛋吗？',
  },
  {
    who: 'Staff',
    whoCn: '店员',
    en: 'Yes, but this box has twelve eggs.',
    cn: '是的，但这一盒有十二个鸡蛋。',
  },
  {
    who: 'Customer',
    whoCn: '顾客（你）',
    en: 'Do you have a smaller box?',
    cn: '有小盒的吗？',
  },
  {
    who: 'Staff',
    whoCn: '店员',
    en: 'Yes, the six-pack is on the top shelf.',
    cn: '有，六个装的在上层货架。',
  },
  {
    who: 'Customer',
    whoCn: '顾客（你）',
    en: 'Great, thank you for your help!',
    cn: '太好了，谢谢您的帮助！',
  },
];
const blanks: Blank[] = [
  {
    before: 'Could you help me find the',
    after: 'eggs?',
    cn: '请问能帮我找有机鸡蛋吗？',
    answer: 'organic',
    choices: ['organic', 'shelf', 'smaller', 'aisle'],
  },
  {
    before: 'They are in',
    after: 'five.',
    cn: '它们在第五通道。',
    answer: 'aisle',
    choices: ['shelf', 'aisle', 'right', 'organic'],
  },
  {
    before: 'Walk straight and turn',
    after: '.',
    cn: '一直走再右转。',
    answer: 'right',
    choices: ['smaller', 'right', 'organic', 'shelf'],
  },
  {
    before: 'Do you have a',
    after: 'box?',
    cn: '有小盒的吗？',
    answer: 'smaller',
    choices: ['aisle', 'shelf', 'smaller', 'right'],
  },
  {
    before: 'The six-pack is on the top',
    after: '.',
    cn: '六个装的在上层货架。',
    answer: 'shelf',
    choices: ['organic', 'right', 'aisle', 'shelf'],
  },
];
const listening: Listening[] = [
  {
    audio: 'The organic eggs are in aisle five.',
    question: 'Which aisle should you go to?',
    cn: '应该去第几通道？',
    choices: ['Aisle three', 'Aisle five', 'Aisle seven'],
    correct: 1,
    explain: 'aisle five = 第五通道',
  },
  {
    audio: 'Walk straight and turn right.',
    question: 'Which way should you turn?',
    cn: '应该向哪边转？',
    choices: ['Turn left', 'Turn right', 'Go upstairs'],
    correct: 1,
    explain: 'turn right = 向右转',
  },
  {
    audio: 'The six-pack is on the top shelf.',
    question: 'Where is the smaller pack?',
    cn: '小包装在哪里？',
    choices: ['Top shelf', 'Bottom shelf', 'Checkout counter'],
    correct: 0,
    explain: 'top shelf = 上层货架',
  },
  {
    audio: 'Sorry, the organic eggs are sold out today.',
    question: 'What happened to the organic eggs?',
    cn: '有机鸡蛋怎么了？',
    choices: ['They are cheaper', 'They are sold out', 'They are on offer'],
    correct: 1,
    explain: 'sold out = 卖完了',
  },
  {
    audio: 'We have a smaller box with six eggs.',
    question: 'How many eggs are in the smaller box?',
    cn: '小包装有几颗鸡蛋？',
    choices: ['Four', 'Six', 'Twelve'],
    correct: 1,
    explain: 'six eggs = 六颗鸡蛋',
  },
  {
    audio: 'It is beside the milk, near the end of the aisle.',
    question: 'Where is the product?',
    cn: '商品在哪里？',
    choices: ['Next to the milk', 'Near the cashier', 'Outside the store'],
    correct: 0,
    explain: 'beside the milk = 牛奶旁边',
  },
];
const templates = [
  {
    id: 0,
    starter: 'Excuse me, could you help me find',
    ending: '?',
    cn: '不好意思，请问您能帮我找……吗？',
  },
  { id: 1, starter: 'Where can I find', ending: '?', cn: '请问……在哪里？' },
  { id: 2, starter: 'Do you have', ending: '?', cn: '请问你们有……吗？' },
  { id: 3, starter: "I'm looking for", ending: '.', cn: '我正在找……' },
  { id: 4, starter: 'Which aisle has', ending: '?', cn: '……在哪个通道？' },
];
const categories = [
  'All',  'Dairy & eggs',
  'Fruit & vegetables',
  'Pantry & groceries',
  'Household',
];
type ExtraQ={front:string;end:string;answer:string;cn:string;choices:string[];topic:string;tip:string};
const bonusQuestions:ExtraQ[]=[
  {
    "front": "Is this product",
    "end": "?",
    "answer": "organic",
    "cn": "这个商品是有机的吗？",
    "choices": [
      "organic",
      "checkout",
      "transfer"
    ],
    "topic": "Product labels",
    "tip": "organic = 有机的"
  },
  {
    "front": "What is the",
    "end": "date?",
    "answer": "expiry",
    "cn": "保质期到什么时候？",
    "choices": [
      "expiry",
      "receipt",
      "booking"
    ],
    "topic": "Product labels",
    "tip": "expiry date = 有效期"
  },
  {
    "front": "Does this contain any",
    "end": "?",
    "answer": "nuts",
    "cn": "这个含有坚果吗？",
    "choices": [
      "nuts",
      "aisle",
      "payment"
    ],
    "topic": "Product labels",
    "tip": "nuts = 坚果"
  },
  {
    "front": "Could I see the list of",
    "end": "?",
    "answer": "ingredients",
    "cn": "可以让我看一下配料表吗？",
    "choices": [
      "ingredients",
      "receipts",
      "cashiers"
    ],
    "topic": "Product labels",
    "tip": "ingredients = 配料成分"
  },
  {
    "front": "Does this yoghurt contain",
    "end": "?",
    "answer": "sugar",
    "cn": "这酸奶含糖吗？",
    "choices": [
      "sugar",
      "shelf",
      "barcode"
    ],
    "topic": "Product labels",
    "tip": "sugar = 糖"
  },
  {
    "front": "Is this milk",
    "end": "?",
    "answer": "lactose-free",
    "cn": "这个牛奶不含乳糖吗？",
    "choices": [
      "lactose-free",
      "discounted",
      "nearby"
    ],
    "topic": "Product labels",
    "tip": "lactose-free = 不含乳糖的"
  },
  {
    "front": "Is this item on",
    "end": "?",
    "answer": "promotion",
    "cn": "这个商品正在促销吗？",
    "choices": [
      "promotion",
      "transfer",
      "appointment"
    ],
    "topic": "Promotions",
    "tip": "on promotion = 正在促销"
  },
  {
    "front": "Do you have a smaller",
    "end": "?",
    "answer": "pack",
    "cn": "有更小的包装吗？",
    "choices": [
      "pack",
      "bank",
      "refund"
    ],
    "topic": "Promotions",
    "tip": "pack = 包装"
  },
  {
    "front": "Could you tell me the",
    "end": "?",
    "answer": "price",
    "cn": "请问价格是多少？",
    "choices": [
      "price",
      "expiry",
      "reservation"
    ],
    "topic": "Promotions",
    "tip": "price = 价格"
  },
  {
    "front": "Is there a",
    "end": "for members?",
    "answer": "discount",
    "cn": "会员有折扣吗？",
    "choices": [
      "discount",
      "barcode",
      "receipt"
    ],
    "topic": "Promotions",
    "tip": "discount = 折扣"
  },
  {
    "front": "Where can I",
    "end": "for these items?",
    "answer": "pay",
    "cn": "这些商品在哪里付款？",
    "choices": [
      "pay",
      "mature",
      "renew"
    ],
    "topic": "Payment",
    "tip": "pay for = 为……付款"
  },
  {
    "front": "Can I use the self-",
    "end": "?",
    "answer": "checkout",
    "cn": "可以用自助结账机吗？",
    "choices": [
      "checkout",
      "deposit",
      "organic"
    ],
    "topic": "Payment",
    "tip": "self-checkout = 自助结账"
  },
  {
    "front": "Can I pay by",
    "end": "?",
    "answer": "credit card",
    "cn": "可以刷信用卡吗？",
    "choices": [
      "credit card",
      "ingredients",
      "fresh milk"
    ],
    "topic": "Payment",
    "tip": "credit card = 信用卡"
  },
  {
    "front": "Could I have a",
    "end": ", please?",
    "answer": "receipt",
    "cn": "麻烦给我收据。",
    "choices": [
      "receipt",
      "cereal",
      "vegetable"
    ],
    "topic": "Payment",
    "tip": "receipt = 收据"
  },
  {
    "front": "I need help scanning the",
    "end": ".",
    "answer": "barcode",
    "cn": "我需要帮忙扫描条码。",
    "choices": [
      "barcode",
      "expiry date",
      "cashier"
    ],
    "topic": "Payment",
    "tip": "barcode = 条形码"
  },
  {
    "front": "Could you help me carry the",
    "end": "?",
    "answer": "groceries",
    "cn": "能帮我拿一下这些杂货吗？",
    "choices": [
      "groceries",
      "receipt",
      "checkout"
    ],
    "topic": "Payment",
    "tip": "groceries = 杂货 / 采购的食品"
  }
];
const extraGroups=['All questions','Product labels','Promotions','Payment'];
const pages: { key: Page; label: string; cn: string; emoji: string }[] = [
  { key: 'home', label: 'Overview', cn: '课程首页', emoji: '🏡' },
  { key: 'dialogue', label: 'Role-play', cn: '情景对话', emoji: '🗣️' },
  { key: 'words', label: 'Word bank', cn: '词汇卡', emoji: '🛒' },
  { key: 'menu', label: 'Build my order', cn: '点餐练习', emoji: '🥪' },
  { key: 'listening', label: 'Listening', cn: '听力游戏', emoji: '🎧' },
  { key: 'sentences', label: 'Role-play blanks', cn: '对话填空', emoji: '✏️' },
  { key: 'extra', label: 'Sentence game', cn: '生活句子挑战', emoji: '🎯' },
  { key: 'mixer', label: 'Noun mixer', cn: '名词替换挑战', emoji: '🎲' },
  { key: 'homework', label: 'Homework', cn: '课后练习', emoji: '✅' },
];
const empty: Progress = {
  checks: [false, false, false, false, false],
  bestSentences: 0,
  bestExtra: 0,
  bestListening: 0,
  swaps: 0,
  visited: [],
};
function load(): Progress {
  try {
    const value = localStorage.getItem('everyday-one-on-one-v1');
    if (!value) return { ...empty, checks: [...empty.checks] };
    const parsed = JSON.parse(value);
    return {
      checks:
        Array.isArray(parsed.checks) && parsed.checks.length === 5
          ? parsed.checks.map(Boolean)
          : [...empty.checks],
      bestExtra: typeof parsed.bestExtra === 'number' ? parsed.bestExtra : 0,
      bestSentences:
        typeof parsed.bestSentences === 'number' ? parsed.bestSentences : 0,
      bestListening:
        typeof parsed.bestListening === 'number' ? parsed.bestListening : 0,
      swaps: typeof parsed.swaps === 'number' ? parsed.swaps : 0,
      visited: Array.isArray(parsed.visited) ? parsed.visited : [],
    };
  } catch {
    return { ...empty, checks: [...empty.checks] };
  }
}
type Pace='slow'|'normal';
function getVoices():SpeechSynthesisVoice[] {
  return 'speechSynthesis' in window ? speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('en')) : [];
}
function voiceRank(v:SpeechSynthesisVoice){
  const n=v.name.toLowerCase();const l=v.lang.toLowerCase();
  return (/natural|neural|enhanced|premium|siri/.test(n)?75:0)+(/samantha|serena|karen|ava|jenny|aria|olivia|zoe|moira|allison/.test(n)?35:0)+(/compact|espeak/.test(n)?-80:0)+(l==='en-gb'?15:l==='en-au'?14:l==='en-sg'?12:0);
}
function speak(text:string,warn:(message:string)=>void,pace:Pace='slow',voiceId:string='auto'){
  if(!('speechSynthesis' in window)){warn('This browser cannot play audio. 请使用 Safari 或 Chrome。');return;}
  const engine=window.speechSynthesis;engine.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  const voices=getVoices();
  const voice=voices.find(v=>v.voiceURI===voiceId)||[...voices].sort((a,b)=>voiceRank(b)-voiceRank(a))[0];
  if(voice) utterance.voice=voice;
  utterance.lang=voice?.lang||'en-GB';utterance.rate=pace==='slow'?0.87:1.0;utterance.pitch=1.04;utterance.volume=0.92;
  utterance.onerror=()=>warn('Audio unavailable. Please try another voice. 无法播放，请尝试其他声音。');
  engine.speak(utterance);
}
function shuffle<T>(list: T[]) {
  const array = [...list];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}
function makeChallenge(previous?: string) {
  const source = vocab.filter(v => v.en !== previous);
  const word = source[Math.floor(Math.random() * source.length)] || vocab[0];
  const distractors = shuffle(vocab.filter(v => v.en !== word.en)).slice(0, 3);
  const template = templates[Math.floor(Math.random() * templates.length)];
  return { word, options: shuffle([word, ...distractors]), template };
}

const checkoutWords = [
  {
    "en": "self-checkout machine",
    "cn": "自助结账机",
    "emoji": "🖥️",
    "cat": "Machine"
  },
  {
    "en": "touchscreen",
    "cn": "触摸屏",
    "emoji": "📱",
    "cat": "Machine"
  },
  {
    "en": "barcode",
    "cn": "条形码",
    "emoji": "▥",
    "cat": "Machine"
  },
  {
    "en": "scanner",
    "cn": "扫描器",
    "emoji": "🔍",
    "cat": "Machine"
  },
  {
    "en": "shopping basket",
    "cn": "购物篮",
    "emoji": "🧺",
    "cat": "Bags & items"
  },
  {
    "en": "shopping bag",
    "cn": "购物袋",
    "emoji": "🛍️",
    "cat": "Bags & items"
  },
  {
    "en": "bagging area",
    "cn": "装袋区",
    "emoji": "📦",
    "cat": "Bags & items"
  },
  {
    "en": "card reader",
    "cn": "感应读卡器",
    "emoji": "💳",
    "cat": "Payment"
  },
  {
    "en": "bank card",
    "cn": "银行卡",
    "emoji": "💳",
    "cat": "Payment"
  },  {
    "en": "receipt",
    "cn": "收据",
    "emoji": "🧾",
    "cat": "Payment"
  },
  {
    "en": "receipt printer",
    "cn": "收据打印机",
    "emoji": "🖨️",
    "cat": "Payment"
  },
  {
    "en": "staff member",
    "cn": "店员",
    "emoji": "👩‍💼",
    "cat": "Help & information"
  },
  {
    "en": "QR code",
    "cn": "二维码",
    "emoji": "▦",
    "cat": "Help & information"
  },
  {
    "en": "total",
    "cn": "总金额",
    "emoji": "💰",
    "cat": "Payment"
  },
  {
    "en": "reusable bag",
    "cn": "环保袋",
    "emoji": "🛍️",
    "cat": "Bags & items"
  },
  {
    "en": "item",
    "cn": "商品",
    "emoji": "📦",
    "cat": "Bags & items"
  }
];
const checkoutLines = [
  {
    "who": "Customer",
    "whoCn": "顾客（你）",
    "en": "Excuse me, I need help with this self-checkout machine.",
    "cn": "不好意思，我需要帮助使用这台自助结账机。"
  },
  {
    "who": "Staff",
    "whoCn": "店员",
    "en": "No problem. Please scan the barcode on each item.",
    "cn": "没问题，请扫描每件商品的条码。"
  },
  {
    "who": "Customer",
    "whoCn": "顾客（你）",
    "en": "It says “item not recognised”. What should I do?",
    "cn": "屏幕显示“无法识别商品”，我该怎么办？"
  },
  {
    "who": "Staff",
    "whoCn": "店员",
    "en": "Let me check. Please try scanning it again.",
    "cn": "我来看看。请再扫描一次。"
  },
  {
    "who": "Customer",
    "whoCn": "顾客（你）",
    "en": "Okay. Where do I put my shopping bag?",
    "cn": "好的。购物袋应该放在哪里？"
  },
  {
    "who": "Staff",
    "whoCn": "店员",
    "en": "Place it in the bagging area, please.",
    "cn": "请放在装袋区。"
  },
  {
    "who": "Customer",
    "whoCn": "顾客（你）",
    "en": "Can I pay by card or PayNow?",
    "cn": "我可以用银行卡或 PayNow 付款吗？"
  },
  {
    "who": "Staff",
    "whoCn": "店员",
    "en": "This terminal accepts cards. Please tap your card.",
    "cn": "这台机器可以刷卡。请轻触银行卡。"
  },
  {
    "who": "Customer",
    "whoCn": "顾客（你）",
    "en": "Has the payment gone through?",
    "cn": "付款成功了吗？"
  },
  {
    "who": "Staff",
    "whoCn": "店员",
    "en": "Yes. Would you like a receipt?",
    "cn": "成功了。您需要收据吗？"
  }
];
const checkoutListen = [
  {
    "audio": "Please scan the barcode again.",
    "question": "What should you do?",
    "cn": "你应该做什么？",
    "choices": [
      "Scan it again",
      "Tap your card",
      "Leave the store"
    ],
    "correct": 0,
    "explain": "Scan again = 再扫描一次"
  },
  {
    "audio": "Put the item in the bagging area.",
    "question": "Where should the item go?",
    "cn": "商品应该放在哪里？",
    "choices": [
      "On the shelf",
      "In the bagging area",
      "At the entrance"
    ],
    "correct": 1,
    "explain": "Bagging area = 装袋区"
  },
  {
    "audio": "Please remove the extra item.",
    "question": "What should you do?",
    "cn": "需要添加还是移走东西？",
    "choices": [
      "Add an item",
      "Remove an item",
      "Pay by cash"
    ],
    "correct": 1,
    "explain": "Remove = 移走 / 拿走"
  },
  {
    "audio": "Please wait for assistance.",
    "question": "What should you do next?",
    "cn": "下一步应该怎么做？",
    "choices": [
      "Go home",
      "Wait for staff",
      "Scan everything again"
    ],
    "correct": 1,
    "explain": "Wait for assistance = 等待店员帮助"
  },
  {
    "audio": "Your payment was approved.",
    "question": "Was the payment successful?",
    "cn": "付款成功了吗？",
    "choices": [
      "Yes",
      "No",
      "Not sure"
    ],
    "correct": 0,
    "explain": "Approved = 付款成功"
  },
  {
    "audio": "Would you like a printed receipt?",
    "question": "What is the staff offering?",
    "cn": "店员在问你需要什么？",
    "choices": [
      "A discount",
      "A shopping basket",
      "A printed receipt"
    ],
    "correct": 2,
    "explain": "Printed receipt = 纸质收据"
  }
];
const checkoutBlanks = [
  {
    "before": "Please",
    "after": "the barcode.",
    "cn": "请扫描条形码。",
    "answer": "scan",
    "choices": [
      "scan",
      "print",
      "remove",
      "pay"
    ]
  },
  {
    "before": "Put the bag in the",
    "after": "area.",
    "cn": "把袋子放在装袋区。",
    "answer": "bagging",
    "choices": [
      "scanning",
      "bagging",
      "payment",
      "waiting"
    ]
  },
  {
    "before": "Can I pay by",
    "after": "?",
    "cn": "可以用银行卡付款吗？",
    "answer": "card",
    "choices": [
      "receipt",
      "scanner",
      "card",
      "basket"
    ]
  },
  {
    "before": "Would you like a",
    "after": "?",
    "cn": "您需要收据吗？",
    "answer": "receipt",
    "choices": [
      "receipt",
      "machine",
      "barcode",
      "bagging"
    ]
  },
  {
    "before": "Has the",
    "after": "gone through?",
    "cn": "付款成功了吗？",
    "answer": "payment",
    "choices": [
      "barcode",
      "payment",
      "staff",
      "trolley"
    ]
  }
];
const checkoutExtra = [
  {
    "front": "This",
    "end": "is not working.",
    "answer": "scanner",
    "cn": "这个扫描器不能用了。",
    "choices": [
      "scanner",
      "receipt",
      "cashier"
    ],
    "topic": "Machine problems",
    "tip": "scanner = 扫描器"
  },
  {
    "front": "I cannot find the",
    "end": ".",
    "answer": "barcode",
    "cn": "我找不到条形码。",
    "choices": [
      "barcode",
      "basket",
      "total"
    ],
    "topic": "Machine problems",
    "tip": "barcode = 商品条码"
  },
  {
    "front": "Where is the",
    "end": "area?",
    "answer": "bagging",
    "cn": "装袋区在哪里？",
    "choices": [
      "bagging",
      "payment",
      "receipt"
    ],
    "topic": "Machine problems",
    "tip": "bagging area = 装袋区"
  },
  {
    "front": "Could you help me with this",
    "end": "?",
    "answer": "machine",
    "cn": "可以帮我操作这台机器吗？",
    "choices": [
      "machine",
      "bag",
      "total"
    ],
    "topic": "Machine problems",
    "tip": "machine = 机器"
  },
  {
    "front": "Do I tap my card on the",
    "end": "?",
    "answer": "card reader",
    "cn": "我的卡应该感应在哪里？",
    "choices": [
      "card reader",
      "shopping basket",
      "receipt"
    ],
    "topic": "Payment",
    "tip": "card reader = 感应读卡器"
  },
  {
    "front": "Can I use my reusable",
    "end": "?",
    "answer": "bag",
    "cn": "我能用自己的环保袋吗？",
    "choices": [
      "bag",
      "scanner",
      "card"
    ],
    "topic": "Bags & receipts",
    "tip": "reusable bag = 环保袋"
  },
  {
    "front": "The",
    "end": "did not come out.",
    "answer": "receipt",
    "cn": "收据没有打印出来。",
    "choices": [
      "receipt",
      "barcode",
      "trolley"
    ],
    "topic": "Bags & receipts",
    "tip": "receipt = 收据"
  },
  {
    "front": "Can I check the",
    "end": "before paying?",
    "answer": "total",
    "cn": "付款前可以核对总金额吗？",
    "choices": [
      "total",
      "scanner",
      "QR code"
    ],
    "topic": "Payment",
    "tip": "total = 总金额"
  }
];
const checkoutPhotos:Record<string,string> = {
  "self-checkout machine": "https://images.pexels.com/photos/264547/pexels-photo-264547.jpeg?auto=compress&cs=tinysrgb&w=720",
  "touchscreen": "https://images.pexels.com/photos/5082568/pexels-photo-5082568.jpeg?auto=compress&cs=tinysrgb&w=720",  "barcode": "https://images.pexels.com/photos/4482896/pexels-photo-4482896.jpeg?auto=compress&cs=tinysrgb&w=720",
  "scanner": "https://images.pexels.com/photos/4483610/pexels-photo-4483610.jpeg?auto=compress&cs=tinysrgb&w=720",
  "shopping basket": "https://images.pexels.com/photos/4198949/pexels-photo-4198949.jpeg?auto=compress&cs=tinysrgb&w=720",
  "shopping bag": "https://images.pexels.com/photos/5956609/pexels-photo-5956609.jpeg?auto=compress&cs=tinysrgb&w=720",
  "bagging area": "https://images.pexels.com/photos/4483862/pexels-photo-4483862.jpeg?auto=compress&cs=tinysrgb&w=720",
  "card reader": "https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=720",
  "bank card": "https://images.pexels.com/photos/259200/pexels-photo-259200.jpeg?auto=compress&cs=tinysrgb&w=720",
  "receipt": "https://images.pexels.com/photos/4386338/pexels-photo-4386338.jpeg?auto=compress&cs=tinysrgb&w=720",
  "receipt printer": "https://images.pexels.com/photos/6195123/pexels-photo-6195123.jpeg?auto=compress&cs=tinysrgb&w=720",
  "staff member": "https://images.pexels.com/photos/4481326/pexels-photo-4481326.jpeg?auto=compress&cs=tinysrgb&w=720",
  "QR code": "https://images.pexels.com/photos/5053740/pexels-photo-5053740.jpeg?auto=compress&cs=tinysrgb&w=720",
  "total": "https://images.pexels.com/photos/4386388/pexels-photo-4386388.jpeg?auto=compress&cs=tinysrgb&w=720",
  "reusable bag": "https://images.pexels.com/photos/3738096/pexels-photo-3738096.jpeg?auto=compress&cs=tinysrgb&w=720",
  "item": "https://images.pexels.com/photos/3962285/pexels-photo-3962285.jpeg?auto=compress&cs=tinysrgb&w=720"
};

function newCheckoutChallenge(previous?:string) {
  const words=checkoutWords.filter(w=>w.en!==previous);
  const word=words[Math.floor(Math.random()*words.length)];
  const distractors=shuffle(checkoutWords.filter(w=>w.en!==word.en)).slice(0,3);
  const phrases=[
    {starter:'Could you help me find the',ending:'?',cn:'可以帮我找到……吗？'},
    {starter:'Could you show me the',ending:'?',cn:'可以指给我看……吗？'},
    {starter:'Where can I find the',ending:'?',cn:'请问……在哪里？'},
    {starter:'I need help with the',ending:'.',cn:'我需要帮助使用……'},
    {starter:'I have a question about the',ending:'.',cn:'我想问一下关于……的问题'}
  ];
  return {word,options:shuffle([word,...distractors]),template:phrases[Math.floor(Math.random()*phrases.length)]};
}

type LessonTwoProps={page:Page;go:(next:Page)=>void;say:(words:string)=>void};
function LessonTwo({page,go,say}:LessonTwoProps) {
  const [line,setLine]=useState(0);
  const [showChinese,setShowChinese]=useState(true);
  const [cat,setCat]=useState('All');
  const [search,setSearch]=useState('');
  const [expanded,setExpanded]=useState('');
  const [listeningIndex,setListeningIndex]=useState(0);
  const [listeningChoice,setListeningChoice]=useState<number|null>(null);
  const [listeningScore,setListeningScore]=useState(0);
  const [blankIndex,setBlankIndex]=useState(0);
  const [blankChoice,setBlankChoice]=useState<string|null>(null);
  const [blankScore,setBlankScore]=useState(0);
  const [extraGroup,setExtraGroup]=useState('All questions');
  const [extraOrder,setExtraOrder]=useState<number[]>(()=>checkoutExtra.map((_,i)=>i));
  const [extraIndex,setExtraIndex]=useState(0);
  const [extraChoice,setExtraChoice]=useState<string|null>(null);
  const [extraScore,setExtraScore]=useState(0);
  const [challenge,setChallenge]=useState(()=>newCheckoutChallenge());
  const [nounChoice,setNounChoice]=useState<string|null>(null);
  const [nounScore,setNounScore]=useState(0);
  const [checks,setChecks]=useState<boolean[]>(()=>{
    try {
      const value=JSON.parse(localStorage.getItem('everyday-lesson2-progress') || 'null');
      return Array.isArray(value)&&value.length===5?value.map(Boolean):[false,false,false,false,false];
    }catch{return [false,false,false,false,false];}
  });
  useEffect(()=>{try{localStorage.setItem('everyday-lesson2-progress',JSON.stringify(checks));}catch{}},[checks]);
  const words=checkoutWords.filter(w=>(cat==='All'||cat===w.cat)&&(w.en.includes(search.toLowerCase().trim())||w.cn.includes(search.trim())));
  const nextListen=()=>{if(listeningChoice===null)return;setListeningIndex(i=>i+1);setListeningChoice(null);};
  const nextBlank=()=>{if(blankChoice===null)return;setBlankIndex(i=>i+1);setBlankChoice(null);};
  const nextExtra=()=>{if(extraChoice===null)return;setExtraIndex(i=>i+1);setExtraChoice(null);};
  const resetExtra=(group:string,mix:boolean=false)=>{
    const list=checkoutExtra.map((x,i)=>({x,i})).filter(({x})=>group==='All questions'||x.topic===group).map(({i})=>i);
    if(mix){for(let i=list.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]];}}
    setExtraGroup(group);setExtraOrder(list);setExtraIndex(0);setExtraChoice(null);setExtraScore(0);
  };
  const extraNow=extraIndex<extraOrder.length?checkoutExtra[extraOrder[extraIndex]]:null;
  const extraSentence=(q:(typeof checkoutExtra)[number])=>q.front+' '+q.answer+(/^[.,?]/.test(q.end)?'':' ')+q.end;
  const homework=[
    {en:'Listen to the checkout role-play',cn:'听一遍自助结账对话',pg:'dialogue' as Page},
    {en:'Say five new checkout words',cn:'练习五个结账相关名词',pg:'words' as Page},
    {en:'Complete five role-play blanks',cn:'完成五题对话填空',pg:'sentences' as Page},
    {en:'Answer six listening questions',cn:'回答六道听力题',pg:'listening' as Page},
    {en:'Ask for help in three new situations',cn:'用英语说出三个求助请求',pg:'mixer' as Page}
  ];
  if(page==='home')return <>
    <div className="page-heading"><div><span className="micro">WELCOME TO LESSON 02 · 已解锁</span><h2>Let's use self-checkout!</h2><p>Learn to use a checkout machine, understand the screen, ask for help, and check your payment.</p><small>自助结账、扫描条码、机器提示、刷卡付款、索取收据。</small></div><span className="big-icon">🧾</span></div>
    <div className="journey">
      {[
        {pg:'dialogue' as Page,icon:'🗣️',title:'Self-checkout conversation',en:'01 · ROLE-PLAY',cn:'完整双语对话'},
        {pg:'words' as Page,icon:'🛒',title:'16 checkout nouns',en:'02 · WORD BANK',cn:'机器部件、付款和收据'},
        {pg:'listening' as Page,icon:'🎧',title:'Listen to checkout instructions',en:'03 · LISTENING',cn:'6道听力理解题'},
        {pg:'sentences' as Page,icon:'✏️',title:'Complete the dialogue sentences',en:'04 · ROLE-PLAY BLANKS',cn:'5道对话填空'},
        {pg:'extra' as Page,icon:'🎯',title:'New situation sentence game',en:'05 · BONUS GAME',cn:'8道新情景句子'},
        {pg:'mixer' as Page,icon:'🎲',title:'Surprise checkout noun mixer',en:'06 · WORD CHALLENGE',cn:'替换词汇，练习求助'}
      ].map(tile=><button key={tile.pg} onClick={()=>go(tile.pg)}><span className="journey-icon mint">{tile.icon}</span><div><span>{tile.en}</span><b>{tile.title}</b><small>{tile.cn}</small></div><ArrowRight size={20}/></button>)}
    </div>
    <div className="note-strip"><Sparkles size={22}/><div><b>Today's secret: ask for help, even when you are unsure.</b><p>“Excuse me, could you show me how to use this machine?”</p><small>不必说得完美，重点是能开口求助，听懂店员回复。</small></div></div>
  </>;
  if(page==='dialogue')return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 01 · ROLE-PLAY</span><h2>At the self-checkout machine</h2><p>You are the shopper; your teacher is the staff member. Tap any line to hear it.</p><small>你是顾客，老师扮演店员。点击句子可以听发音。</small></div><span className="big-icon">🗣️</span></div>
    <div className="toolbar"><span className="toolbar-caption">SHOW CHINESE · 中文提示</span><button role="switch" aria-checked={showChinese} className={'toggle '+(showChinese?'enabled':'')} onClick={()=>setShowChinese(v=>!v)}><span/></button></div>
    <div className="script-feature"><div className="script-count"><span>LINE {line+1} OF {checkoutLines.length}</span><span>{checkoutLines[line].who==='Customer'?'👩 Customer':'🛒 Staff'}</span></div><span className="role-label">{checkoutLines[line].who} · {checkoutLines[line].whoCn}</span><h3>{checkoutLines[line].en}</h3>{showChinese&&<p>{checkoutLines[line].cn}</p>}<button className="audio-button" onClick={()=>say(checkoutLines[line].en)}><Volume2 size={19}/> Listen to this line</button></div>
    <div className="dialog-controls"><button disabled={line===0} onClick={()=>setLine(i=>i-1)}><ArrowLeft size={17}/> Previous</button><span>{line+1} / {checkoutLines.length}</span><button onClick={()=>setLine(i=>(i+1)%checkoutLines.length)}>Next line <ArrowRight size={17}/></button></div>
    <div className="full-script"><div className="section-mini-head"><h3>Full dialogue · 完整对话</h3><span>Tap to hear · 点击听发音</span></div>{checkoutLines.map((l,i)=><button key={i} className={line===i?'current-line':''} onClick={()=>{setLine(i);say(l.en);}}><span className={'speaker '+(l.who==='Customer'?'customer':'staff')}>{l.who==='Customer'?'YOU':'STAFF'}</span><span>{l.en}{showChinese&&<small>{l.cn}</small>}</span><Volume2 size={18}/></button>)}</div>
    <div className="note-strip"><CircleHelp size={22}/><div><b>Ask if you are unsure · 不明白就问</b><p>“Sorry, could you say that again?” · “Could you show me, please?”</p><small>遇到机器问题时，不需要懂所有单词，先礼貌求助。</small></div></div>
  </>;
  if(page==='words')return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 02 · CHECKOUT VOCABULARY</span><h2>16 words for self-checkout</h2><p>Learn practical nouns for checkout machines, payment and shopping bags.</p><small>认识自助结账机的部件，听发音，并试着说一句完整句子。</small></div><span className="big-icon">🛍️</span></div>
    <div className="word-tools"><div className="search-wrap"><Search size={18}/><input aria-label="Search checkout vocabulary" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search checkout words · 搜索词汇"/></div><div className="category-wrap">{['All','Machine','Bags & items','Payment','Help & information'].map(category=><button key={category} className={cat===category?'selected':''} onClick={()=>setCat(category)}>{category}</button>)}</div></div>
    <div className="word-count">{words.length} words · {words.length} 个词汇</div>
    <div className="vocab-grid">{words.map(w=><article key={w.en} className="vocab-card">
      <div className="vocab-photo checkout-photo"><span className="checkout-fallback-icon">{w.emoji}</span><img src={checkoutPhotos[w.en]} alt={w.en} loading="lazy" decoding="async" onError={event=>{event.currentTarget.style.display='none';}}/></div>
      <div className="vocab-name"><h3>{w.en}</h3><span>{w.cn}</span></div>
      <button className="vocab-play" aria-label={'Hear '+w.en} onClick={()=>say(w.en)}><Volume2 size={19}/></button>
      <button className="vocab-sentence" onClick={()=>setExpanded(expanded===w.en?'':w.en)}>Use in a sentence · 例句 <ChevronRight size={15}/></button>
      {expanded===w.en&&<div className="vocab-example"><span>Could you show me the {w.en}?</span><button onClick={()=>say('Could you show me the '+w.en+'?')}><Volume2 size={17}/></button></div>}
    </article>)}</div>
    <div className="note-strip"><Sparkles size={22}/><div><b>Two words to tell apart</b><p><b>Barcode</b> = black lines on a product; <b>scanner</b> = the machine part that reads the barcode.</p><small>条码在商品上；扫描器负责扫描条码。二维码则是另一种代码。</small></div></div>
  </>;
  if(page==='listening')return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 03 · LISTEN & UNDERSTAND</span><h2>What did the machine or staff say?</h2><p>Listen without reading the script. Choose the meaning, then hear it again.</p><small>先听英语，再选择你听懂的意思。</small></div><span className="big-icon">🎧</span></div>
    {listeningIndex<checkoutListen.length?(()=>{
      const q=checkoutListen[listeningIndex];return <div className="quiz-box">
        <div className="quiz-meta"><span>LISTENING {listeningIndex+1} / {checkoutListen.length}</span><span>{listeningScore} correct</span></div><div className="bar"><div style={{width:(listeningIndex/checkoutListen.length*100)+'%'}}/></div>
        <div className="listen-tile"><span className="sound-halo"><button onClick={()=>say(q.audio)} aria-label="Play checkout instruction"><Volume2 size={31}/></button></span><h3>Tap to hear the instruction</h3><p>点击喇叭，听一听</p></div>
        <div className="quiz-question"><h3>{q.question}</h3><p>{q.cn}</p></div>
        <div className="listen-options">{q.choices.map((choice,i)=><button key={choice} disabled={listeningChoice!==null} className={listeningChoice!==null&&i===q.correct?'right-answer':listeningChoice===i?'wrong-answer':''} onClick={()=>{setListeningChoice(i);if(i===q.correct)setListeningScore(n=>n+1);}}><span>{String.fromCharCode(65+i)}</span>{choice}{listeningChoice!==null&&i===q.correct&&<CheckCircle2 size={20}/>}</button>)}</div>
        {listeningChoice!==null&&<div className="quiz-feedback"><b>{listeningChoice===q.correct?'✅ Correct! 答对了！':'💡 Good try. 请再听一遍。'}</b><p>“{q.audio}”</p><small>{q.explain}</small><button className="inline-speaker" onClick={()=>say(q.audio)}><Volume2 size={17}/> Listen again</button></div>}
        <button className="next-main" disabled={listeningChoice===null} onClick={nextListen}>{listeningIndex===checkoutListen.length-1?'See my score':'Next question'} <ArrowRight size={18}/></button>
      </div>;
    })():<div className="result-panel"><span>🎉</span><h2>Listening complete!</h2><p>听力练习完成了！</p><strong>{listeningScore} / {checkoutListen.length}</strong><div><button className="next-main" onClick={()=>{setListeningIndex(0);setListeningChoice(null);setListeningScore(0);}}><RefreshCw size={17}/> Try again</button><button className="soft-button" onClick={()=>go('sentences')}>Next: Sentence game <ArrowRight size={17}/></button></div></div>}
  </>;
  if(page==='sentences')return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 04 · ROLE-PLAY BLANKS</span><h2>Complete the checkout sentences</h2><p>Five useful sentences from the dialogue. Choose the missing word.</p><small>完成与自助结账对话相关的五道句子填空。</small></div><span className="big-icon">✏️</span></div>
    {blankIndex<checkoutBlanks.length?(()=>{
      const q=checkoutBlanks[blankIndex];return <div className="quiz-box">
        <div className="quiz-meta"><span>SENTENCE {blankIndex+1} / {checkoutBlanks.length}</span><span>{blankScore} correct</span></div><div className="bar"><div style={{width:(blankIndex/checkoutBlanks.length*100)+'%'}}/></div>
        <div className="sentence-board"><span className="micro">FILL IN THE BLANK</span><h3>{q.before} <span className="gap-word">{blankChoice||'________'}</span> {q.after}</h3><p>{q.cn}</p></div>
        <div className="blank-options">{q.choices.map(choice=><button key={choice} disabled={blankChoice!==null} className={blankChoice!==null&&choice===q.answer?'right-answer':blankChoice===choice?'wrong-answer':''} onClick={()=>{setBlankChoice(choice);if(choice===q.answer)setBlankScore(x=>x+1);}}>{choice}{blankChoice!==null&&choice===q.answer&&<CheckCircle2 size={20}/>}</button>)}</div>
        {blankChoice!==null&&<div className="quiz-feedback"><b>{blankChoice===q.answer?'✅ Correct! 答对了！':'💡 Correct answer: '+q.answer}</b><p>{q.before} {q.answer} {q.after}</p><button className="inline-speaker" onClick={()=>say(q.before+' '+q.answer+' '+q.after)}><Volume2 size={17}/> Listen and repeat</button></div>}
        <button className="next-main" disabled={blankChoice===null} onClick={nextBlank}>{blankIndex===checkoutBlanks.length-1?'See my score':'Next sentence'} <ArrowRight size={18}/></button>
      </div>;
    })():<div className="result-panel"><span>⭐</span><h2>Great work!</h2><p>对话句子完成啦！</p><strong>{blankScore} / {checkoutBlanks.length}</strong><div><button className="next-main" onClick={()=>{setBlankIndex(0);setBlankChoice(null);setBlankScore(0);}}><RefreshCw size={17}/> Practise again</button><button className="soft-button" onClick={()=>go('extra')}>Extra sentence game <ArrowRight size={17}/></button></div></div>}
  </>;
  if(page==='extra')return <>
    <div className="page-heading"><div><span className="micro">BONUS ACTIVITY · NEW SITUATIONS</span><h2>Complete the Sentence!</h2><p>Eight NEW self-checkout sentences about machine errors, reusable bags, payment and receipts.</p><small>课前对话以外的八道新句子练习。</small></div><span className="big-icon">🎯</span></div>
    <div className="bonus-filters">{['All questions','Machine problems','Payment','Bags & receipts'].map(g=><button key={g} className={extraGroup===g?'selected':''} onClick={()=>resetExtra(g)}>{g}</button>)}</div>
    {extraNow?<div className="quiz-box"><div className="bonus-head"><span className="micro">QUESTION {extraIndex+1} / {extraOrder.length}</span><button onClick={()=>resetExtra(extraGroup,true)}><Shuffle size={17}/> Shuffle</button></div>
      <div className="bar"><div style={{width:extraIndex/extraOrder.length*100+'%'}}/></div><div className="sentence-board"><span className="micro">{extraNow.topic.toUpperCase()}</span><h3>{extraNow.front} <span className="gap-word">{extraChoice||'________'}</span>{/^[.,?]/.test(extraNow.end)?'':' '}{extraNow.end}</h3><p>{extraNow.cn}</p></div>
      <div className="bonus-options">{extraNow.choices.map(choice=><button key={choice} disabled={extraChoice!==null} className={extraChoice!==null&&choice===extraNow.answer?'right-answer':extraChoice===choice?'wrong-answer':''} onClick={()=>{setExtraChoice(choice);if(choice===extraNow.answer)setExtraScore(n=>n+1);}}>{choice}{extraChoice!==null&&choice===extraNow.answer&&<CheckCircle2 size={20}/>}</button>)}</div>
      {extraChoice!==null&&<div className="quiz-feedback"><b>{extraChoice===extraNow.answer?'🌟 Correct! 答对了！':'💡 Answer: '+extraNow.answer}</b><p>{extraSentence(extraNow)}</p><small>{extraNow.tip}</small><button className="inline-speaker" onClick={()=>say(extraSentence(extraNow))}><Volume2 size={17}/> Listen and repeat</button></div>}
      <button className="next-main" disabled={extraChoice===null} onClick={nextExtra}>{extraIndex===extraOrder.length-1?'See my score':'Next sentence'} <ArrowRight size={18}/></button>
    </div>:<div className="result-panel"><span>🎉</span><h2>Bonus complete!</h2><p>新的自助结账句子完成啦！</p><strong>{extraScore} / {extraOrder.length}</strong><div><button className="next-main" onClick={()=>resetExtra(extraGroup,true)}><RefreshCw size={17}/> Another mix</button><button className="soft-button" onClick={()=>go('mixer')}>Noun mixer <ArrowRight size={17}/></button></div></div>}
    <div className="note-strip"><Sparkles size={22}/><div><b>Practise unexpected machine problems.</b><p>If a screen says “Please wait for assistance”, say “Excuse me, could you help me?”</p><small>遇到机器故障时先找店员求助。</small></div></div>
  </>;
  if(page==='mixer')return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 06 · SURPRISE NOUN MIXER</span><h2>One question, many checkout nouns</h2><p>Guess the English noun, then ask a complete question aloud.</p><small>先猜英语名词，再把它放进句子里说出来。</small></div><span className="big-icon">🎲</span></div>
    <div className="mixer-box"><div className="mixer-header"><span><Shuffle size={16}/> SURPRISE WORD</span><span><Star size={15}/> {nounScore} completed</span></div>
      <div className="mixer-present"><div className="mixer-emoji">{challenge.word.emoji}</div><span>WHAT IS THIS IN ENGLISH?</span><h3>{challenge.word.cn}</h3><p>选择正确的英文名词</p></div>
      <div className="match-options">{challenge.options.map(w=><button key={w.en} disabled={nounChoice!==null} className={nounChoice!==null&&w.en===challenge.word.en?'right-answer':nounChoice===w.en?'wrong-answer':''} onClick={()=>setNounChoice(w.en)}>{w.en}{nounChoice!==null&&w.en===challenge.word.en&&<CheckCircle2 size={20}/>}</button>)}</div>
      {nounChoice!==null&&<div className="mixer-sentence"><span className="micro">{nounChoice===challenge.word.en?'GREAT! NOW SAY IT':'LET’S LEARN'}</span>
        <h3>{challenge.template.starter} <mark>{challenge.word.en}</mark>{challenge.template.ending}</h3><p>{challenge.template.cn}</p>
        <div className="mixer-actions"><button className="audio-button" onClick={()=>say(challenge.template.starter+' '+challenge.word.en+challenge.template.ending)}><Volume2 size={18}/> Listen</button>
        <button className="next-main" disabled={nounChoice!==challenge.word.en} onClick={()=>{setNounScore(x=>x+1);setChallenge(newCheckoutChallenge(challenge.word.en));setNounChoice(null);}}><Mic2 size={18}/> I've said it!</button></div>
      </div>}
      <button className="refresh-noun" onClick={()=>{setChallenge(newCheckoutChallenge(challenge.word.en));setNounChoice(null);}}><Shuffle size={17}/> Another surprise noun</button>
    </div>
    <div className="note-strip"><Heart size={21}/><div><b>One sentence, many useful words.</b><p>Try “Could you show me the scanner?” then swap in “card reader”, “barcode” or “receipt printer”.</p><small>用相同句型替换不同名词，训练开口说英语。</small></div></div>
  </>;
  return <>
    <div className="page-heading"><div><span className="micro">LESSON 02 · HOME PRACTICE</span><h2>A little practice every day</h2><p>Five short tasks to practise independently. Around 10–15 minutes is enough.</p><small>每天练习10至15分钟，听、读、说结合。</small></div><span className="big-icon">✅</span></div>
    <div className="homework-card"><div className="hw-title"><div><h3>My practice checklist</h3><p>完成一个就打勾。</p></div><b>{checks.filter(Boolean).length} / 5</b></div><div className="bar"><div style={{width:(checks.filter(Boolean).length/5*100)+'%'}}/></div>
    {homework.map((task,i)=><div key={task.en} className="hw-line"><button className={'hw-check '+(checks[i]?'checked':'')} aria-pressed={checks[i]} aria-label={'Mark '+task.en} onClick={()=>setChecks(p=>p.map((v,j)=>j===i?!v:v))}>{checks[i]&&<Check size={18}/>}</button><span className="hw-emoji">📗</span><div><b>{task.en}</b><small>{task.cn}</small></div><button className="hw-go" onClick={()=>go(task.pg)}>Practise <ArrowRight size={15}/></button></div>)}
    {checks.every(Boolean)&&<div className="homework-success">🎉 All five tasks complete! 全部完成啦！</div>}
    <button className="restart-hw" onClick={()=>setChecks([false,false,false,false,false])}><RefreshCw size={16}/> Start a new day</button></div>
    <div className="note-strip"><Mic2 size={22}/><div><b>Optional speaking practice</b><p>Record yourself saying: “Excuse me, this item won't scan. Could you show me what to do?”</p><small>练习自己开口问：这个商品无法扫描，我该怎么办？</small></div></div>
  </>;
}

function App() {
  const [activeLesson, setActiveLesson] = useState<1 | 2 | 3 | 4>(() => {
    const match = window.location.pathname.match(/\/lesson0([1-4])(?:\/|$)/);
    return (match ? Number(match[1]) : 1) as 1 | 2 | 3 | 4;
  });
  const [page, setPage] = useState<Page>('home');
  const [progress, setProgress] = useState<Progress>(load);
  const [warning, setWarning] = useState('');
  const [speed, setSpeed] = useState<Pace>('slow');
  const [voices,setVoices]=useState<SpeechSynthesisVoice[]>([]);
  const [voiceId,setVoiceId]=useState<string>(()=>{
    try {return localStorage.getItem('english-hub-voice')||'auto';}catch{return 'auto';}
  });
  const [extraGroup,setExtraGroup]=useState('All questions');
  const [extraOrder,setExtraOrder]=useState<number[]>(()=>bonusQuestions.map((_,i)=>i));
  const [extraI,setExtraI]=useState(0);
  const [extraPick,setExtraPick]=useState<string|null>(null);
  const [extraScore,setExtraScore]=useState(0);
  const [line, setLine] = useState(0);
  const [showChinese, setShowChinese] = useState(true);
  const [cat, setCat] = useState('All');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState('');
  const [blankIndex, setBlankIndex] = useState(0);
  const [blankSelected, setBlankSelected] = useState<string | null>(null);
  const [blankScore, setBlankScore] = useState(0);
  const [listenIndex, setListenIndex] = useState(0);
  const [listenSelected, setListenSelected] = useState<number | null>(null);
  const [listenScore, setListenScore] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [challenge, setChallenge] = useState(() => makeChallenge());
  const [chosenNoun, setChosenNoun] = useState<string | null>(null);
  const [mixCorrect, setMixCorrect] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem('everyday-one-on-one-v1', JSON.stringify(progress));
    } catch {}
  }, [progress]);

  useEffect(()=>{try{localStorage.setItem('english-hub-voice',voiceId);}catch{}},[voiceId]);
  useEffect(()=>{
    if(!('speechSynthesis' in window))return;
    const engine=window.speechSynthesis;const update=()=>setVoices(getVoices());
    update();engine.addEventListener('voiceschanged',update);
    return ()=>engine.removeEventListener('voiceschanged',update);
  },[]);
  const runExtra=(group:string,mix=false)=>{
    const ids=bonusQuestions.map((q,i)=>({q,i})).filter(({q})=>group==='All questions'||q.topic===group).map(({i})=>i);
    if(mix)ids.sort(()=>Math.random()-0.5);
    setExtraGroup(group);setExtraOrder(ids);setExtraI(0);setExtraPick(null);setExtraScore(0);
  };
  const currentExtra=extraI<extraOrder.length?bonusQuestions[extraOrder[extraI]]:null;
  const extraLine=(q:ExtraQ)=>q.front+' '+q.answer+(/[?,.]/.test(q.end[0])?'':' ')+q.end;
  const chooseExtra=(v:string)=>{
    if(extraPick!==null||!currentExtra)return;
    setExtraPick(v);if(v===currentExtra.answer)setExtraScore(p=>p+1);
  };
  const nextExtra=()=>{
    if(extraPick===null)return;
    if(extraI===extraOrder.length-1){
      setExtraI(extraOrder.length);
      setProgress(p=>({...p,bestExtra:Math.max(p.bestExtra,extraScore)}));
    }else{setExtraI(i=>i+1);setExtraPick(null);}
  };
  function openLesson(number: 1 | 2 | 3 | 4) {
    if (number !== activeLesson) {
      window.location.assign('/english-course/lesson0' + number + '/');
      return;
    }
    go('home');
  }
  function go(next: Page) {
    setPage(next);
    setWarning('');
    window.speechSynthesis?.cancel();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setProgress(prev =>
      prev.visited.includes(next)
        ? prev
        : { ...prev, visited: [...prev.visited, next] }
    );
  }
  const say = (words: string) => {
    setWarning('');
    speak(words, setWarning, speed, voiceId);
  };
  const completeSentence = (noun: string = challenge.word.en) =>
    challenge.template.starter + ' ' + noun + challenge.template.ending;
  const advanceBlank = () => {
    if (blankSelected === null) return;
    if (blankIndex === blanks.length - 1) {
      setBlankIndex(blanks.length);
      setProgress(prev => ({
        ...prev,
        bestSentences: Math.max(prev.bestSentences, blankScore),
      }));
    } else {
      setBlankIndex(blankIndex + 1);
      setBlankSelected(null);
    }
  };
  const pickBlank = (s: string) => {
    if (blankSelected !== null) return;
    setBlankSelected(s);
    if (s === blanks[blankIndex].answer) setBlankScore(p => p + 1);
  };
  const restartBlanks = () => {
    setBlankIndex(0);
    setBlankSelected(null);
    setBlankScore(0);
  };
  const pickListening = (i: number) => {
    if (listenSelected !== null) return;
    setListenSelected(i);
    setRevealed(true);
    if (i === listening[listenIndex].correct) setListenScore(p => p + 1);
  };
  const advanceListening = () => {
    if (listenSelected === null) return;
    if (listenIndex === listening.length - 1) {
      setListenIndex(listening.length);
      setProgress(prev => ({
        ...prev,
        bestListening: Math.max(prev.bestListening, listenScore),
      }));
    } else {
      setListenIndex(listenIndex + 1);
      setListenSelected(null);
      setRevealed(false);
    }
  };
  const restartListening = () => {
    setListenIndex(0);
    setListenSelected(null);
    setListenScore(0);
    setRevealed(false);
  };
  const roll = () => {
    setChallenge(makeChallenge(challenge.word.en));
    setChosenNoun(null);
  };
  const markSwap = () => {
    if (chosenNoun !== challenge.word.en) return;
    setMixCorrect(v => v + 1);
    setProgress(prev => ({ ...prev, swaps: prev.swaps + 1 }));
    roll();
  };
  const visible = vocab.filter(
    v =>
      (cat === 'All' || v.cat === cat) &&
      (v.en.includes(search.toLowerCase().trim()) ||
        v.cn.includes(search.trim()))
  );
  const activeLine = script[line];
  const lockedCount = lessons.length - 5;

  return (
    <div className="app">
      <header className="header">
        <div className="head-inner">
          <button
            className="identity"
            onClick={() => go('home')}
            aria-label="Go to course overview"
          >
            <span className="mark">
              <ShoppingBasket size={25} strokeWidth={2.1} />
            </span>
            <span className="identity-label">
              Everyday <strong>English</strong>
              <small>在新加坡 · 快乐学英语</small>
            </span>
          </button>
          <a className="head-tag" href="/english-course/" style={{ textDecoration:'none' }}>← All lessons · 课程列表</a>
          <span className="head-tag">
            <span className="live-dot" /> STUDENT PRACTICE · 学员练习
          </span>
        </div>
      </header>
      <div className="site-wrap">
        <div className="layout">          <main className="main-col">
            <section className="intro">
              <div className="intro-text">
                <span className="micro">
                  <Sparkles size={14} /> YOUR PRACTICE SPACE · 你的英语练习天地
                </span>
                <h1>
                  Little words.
                  <br />
                  <em>Big confidence.</em>
                </h1>
                <p>
                  Listen, learn and practise useful English for everyday life in
                  Singapore.
                </p>
                <span className="muted-cn">
                  从熟悉的生活情景出发，积累词汇，练习听力和开口说英语。
                </span>
              </div>
              <div className="intro-art" aria-hidden="true">
                <span className="art-circle" />
                <span className="art-bag">🛒</span>
                <span className="art-egg">🥚</span>
                <span className="art-note">“Excuse me…”</span>
                <span className="art-star">✦</span>
              </div>
            </section>

            <div className="lesson-switcher" aria-label="Choose available lesson">
              <button className={activeLesson===1?'active':''} onClick={()=>openLesson(1)}><BookOpen size={18}/><span>Lesson 01<small>Find products</small></span></button>
              <button className={activeLesson===2?'active':''} onClick={()=>openLesson(2)}><BookOpen size={18}/><span>Lesson 02<small>Self-checkout</small></span></button>
              <button className={activeLesson===3?'active':''} onClick={()=>openLesson(3)}><BookOpen size={18}/><span>Lesson 03<small>Sandwich order</small></span></button>
              <button className={activeLesson===4?'active':''} onClick={()=>openLesson(4)}><BookOpen size={18}/><span>Lesson 04<small>Restaurants</small></span></button>
              <button onClick={()=>window.location.assign('/english-course/lesson05/')}><BookOpen size={18}/><span>Lesson 05<small>At the café</small></span></button>
            </div>
            <section className="lesson-bar">
              <div className="lesson-num">{String(activeLesson).padStart(2,'0')}</div>
              <div className="lesson-title">
                <span>
                  LESSON {String(activeLesson).padStart(2,'0')}{' '}
                  <span className="lesson-open">
                    <CheckCircle2 size={13} /> UNLOCKED · 已解锁
                  </span>
                </span>
                <h2>{activeLesson===1?'At the Supermarket':activeLesson===2?'Self-Checkout & Payment Help':activeLesson===3?'Ordering a Sandwich':'Eating Out at a Restaurant'}</h2>
                <p>{activeLesson===1?'Finding products & asking for help · 在超市找商品':activeLesson===2?'Self-checkout, payment and asking for help · 自助结账和付款':activeLesson===3?'Ordering and customising a sandwich · 自选三明治点餐':'French, Italian, Spanish and Western grill dining · 餐厅入座、点餐与结账'}</p>
              </div>
            </section>
            <div className="soft-voice">
              <div><Volume2 size={20}/><span><b>Natural, gentle voice · 柔和英语发音</b><small>试听并选择手机可用的英语声音</small></span></div>
              <select aria-label="Choose English voice" value={voices.some(v=>v.voiceURI===voiceId)?voiceId:'auto'} onChange={e=>setVoiceId(e.target.value)}>
                <option value="auto">Recommended · 推荐声音</option>
                {voices.map(v=><option value={v.voiceURI} key={v.voiceURI}>{v.name} ({v.lang})</option>)}
              </select>
              <button onClick={()=>say('Hello! How are you today? Let us practise our English together.')}><Play size={16}/> Preview · 试听</button>
              <small>Voice quality varies by device. 音质取决于手机语音库。</small>
            </div>
            <nav className="nav-strip" aria-label="Learning activities">
              {pages.filter(p => activeLesson === 3 || activeLesson === 4 || p.key !== 'menu').map(p => (
                <button
                  key={p.key}
                  className={page === p.key ? 'nav-active' : ''}
                  onClick={() => go(p.key)}
                >
                  <span className="tab-emoji">{p.emoji}</span>
                  <span>
                    {activeLesson === 4 ? ({dialogue:'Role plays',words:'Sentence bank',menu:'Restaurant menus',listening:'Listening',sentences:'Sentences',extra:'Surprise staff',mixer:'Full visit',home:'Overview',homework:'Homework'} as Record<string,string>)[p.key] || p.label : p.label}
                    <small>{p.cn}</small>
                  </span>
                </button>
              ))}
            </nav>

            {activeLesson===1 && (<>
            {page === 'home' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">WELCOME TO LESSON 01</span>
                    <h2>Let's go grocery shopping!</h2>
                    <p>
                      Today you'll learn how to find products, understand store
                      directions, and change the noun in a sentence to ask about
                      many different items.
                    </p>
                    <small>
                      今天学习：找商品、听懂店员的回答，以及用不同的名词替换句子里的商品。
                    </small>
                  </div>
                  <span className="big-icon">🧺</span>
                </div>
                <div className="journey">
                  <button onClick={() => go('dialogue')}>
                    <span className="journey-icon pink">🗣️</span>
                    <div>
                      <span>01 · PRE-READ</span>
                      <b>Practise the conversation</b>
                      <small>完整对话 · 先熟悉内容</small>
                    </div>
                    <ArrowRight size={20} />
                  </button>
                  <button onClick={() => go('words')}>
                    <span className="journey-icon yellow">🛒</span>
                    <div>
                      <span>02 · VOCABULARY</span>
                      <b>Explore {vocab.length} grocery nouns</b>
                      <small>生活名词 · 看图、听音、跟读</small>
                    </div>
                    <ArrowRight size={20} />
                  </button>
                  <button onClick={() => go('listening')}>
                    <span className="journey-icon mint">🎧</span>
                    <div>
                      <span>03 · LISTENING</span>
                      <b>What did the staff say?</b>
                      <small>听力小游戏 · 听懂对方的回答</small>
                    </div>
                    <ArrowRight size={20} />
                  </button>
                  <button onClick={() => go('sentences')}>
                    <span className="journey-icon lilac">✏️</span>
                    <div>
                      <span>04 · SENTENCE BUILDER</span>
                      <b>Fill in the blanks</b>
                      <small>句子填空 · 选择合适的词</small>
                    </div>
                    <ArrowRight size={20} />
                  </button>
                  <button onClick={() => go('extra')}>
                <span className="journey-icon mint">🎯</span><div><span>EXTRA SENTENCE GAME</span><b>Complete the Sentence!</b><small>商品标签、配料、促销和付款 · 额外练习</small></div><ArrowRight size={20}/>
              </button>
              <button onClick={() => go('mixer')}>
                    <span className="journey-icon blue">🎲</span>
                    <div>
                      <span>05 · SURPRISE CHALLENGE</span>
                      <b>Noun Mixer!</b>
                      <small>名词替换 · 随机换词造句</small>
                    </div>
                    <ArrowRight size={20} />
                  </button>
                </div>
                <div className="promobox">
                  <div className="promo-em">💡</div>
                  <div>
                    <strong>
                      Today's secret: one sentence, many possibilities.
                    </strong>
                    <p>
                      “Excuse me, could you help me find <b>organic eggs</b>?”
                      <br />
                      Now try replacing it with <b>fresh milk</b>,{' '}
                      <b>bananas</b> or <b>laundry detergent</b>.
                    </p>
                    <small>同一个句型，替换不同名词，就能表达更多想法。</small>
                  </div>
                  <button onClick={() => go('mixer')}>
                    Try it <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}

            {page === 'dialogue' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">
                      ACTIVITY 01 · PRE-READ & ROLE-PLAY
                    </span>
                    <h2>A conversation at the supermarket</h2>
                    <p>
                      You are the customer. Your teacher plays the staff. Read
                      the lines aloud or tap to hear them.
                    </p>
                    <small>
                      你扮演顾客，老师扮演店员。可以先看中文，再练习英文。
                    </small>
                  </div>
                  <span className="big-icon">🗣️</span>
                </div>
                <div className="toolbar">
                  <span className="toolbar-caption">
                    SHOW CHINESE · 中文提示
                  </span>
                  <button
                    className={'toggle ' + (showChinese ? 'enabled' : '')}
                    role="switch"
                    aria-checked={showChinese}
                    onClick={() => setShowChinese(!showChinese)}
                  >
                    <span />
                  </button>
                  <div className="toolbar-right">
                    <button
                      className={
                        'speed-choice ' +
                        (speed === 'slow' ? 'speed-active' : '')
                      }
                      onClick={() => setSpeed('slow')}
                    >
                      Slow · 慢
                    </button>
                    <button
                      className={
                        'speed-choice ' +
                        (speed === 'normal' ? 'speed-active' : '')
                      }
                      onClick={() => setSpeed('normal')}
                    >
                      Normal
                    </button>
                  </div>
                </div>
                <div className="script-feature">
                  <div className="script-count">
                    <span>
                      LINE {line + 1} OF {script.length}
                    </span>
                    <span>
                      {activeLine.who === 'Customer'
                        ? '👩 Customer'
                        : '🛒 Staff'}
                    </span>
                  </div>
                  <span className="role-label">
                    {activeLine.who} · {activeLine.whoCn}
                  </span>
                  <h3>{activeLine.en}</h3>
                  {showChinese && <p>{activeLine.cn}</p>}
                  <button
                    className="audio-button"
                    onClick={() => say(activeLine.en)}
                  >
                    <Volume2 size={20} /> Listen to this line · 听这一句
                  </button>
                </div>
                <div className="dialog-controls">
                  <button
                    disabled={line === 0}
                    onClick={() => setLine(v => v - 1)}
                  >
                    <ArrowLeft size={17} /> Previous
                  </button>
                  <span>
                    {line + 1} / {script.length}
                  </span>
                  <button onClick={() => setLine(v => (v + 1) % script.length)}>
                    {line === script.length - 1 ? 'Start again' : 'Next line'}{' '}
                    <ArrowRight size={17} />
                  </button>
                </div>
                <div className="full-script">
                  <div className="section-mini-head">
                    <h3>Full dialogue · 完整对话</h3>
                    <span>Tap a line to hear it · 点句子听发音</span>
                  </div>
                  {script.map((l, i) => (
                    <button
                      key={i}
                      className={line === i ? 'current-line' : ''}
                      onClick={() => {
                        setLine(i);
                        say(l.en);
                      }}
                    >
                      <span
                        className={
                          'speaker ' +
                          (l.who === 'Customer' ? 'customer' : 'staff')
                        }
                      >
                        {l.who === 'Customer' ? 'YOU' : 'STAFF'}
                      </span>
                      <span>
                        {l.en}
                        {showChinese && <small>{l.cn}</small>}
                      </span>
                      <Volume2 size={18} />
                    </button>
                  ))}
                </div>
                <div className="note-strip">
                  <Sparkles size={22} />
                  <div>
                    <b>Try a different ending!</b>
                    <p>
                      The staff says: “Sorry, the organic eggs are sold out.”
                      <br />
                      <strong>You:</strong> “Do you have another brand?”
                    </p>
                    <small>卖完了怎么办？试着用英语问：有没有其他牌子？</small>
                  </div>
                </div>
              </>
            )}

            {page === 'words' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">
                      ACTIVITY 02 · BUILD YOUR NOUN VOCABULARY
                    </span>
                    <h2>Words for the things you buy</h2>
                    <p>
                      Tap to hear the word. Try saying it without looking at the
                      English.
                    </p>
                    <small>
                      点击喇叭听发音。先看中文，再尝试自己说出英文。
                    </small>
                  </div>
                  <span className="big-icon">🛍️</span>
                </div>
                <div className="word-tools">
                  <div className="search-wrap">
                    <Search size={19} />
                    <input
                      aria-label="Search grocery words"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Search words · 查找单词"
                    />
                  </div>
                  <div className="category-wrap">
                    {categories.map(c => (
                      <button
                        key={c}
                        className={cat === c ? 'selected' : ''}
                        onClick={() => setCat(c)}
                      >
                        {c === 'All' ? 'All words' : c}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="word-count">
                  {visible.length} words / noun phrases · {visible.length}{' '}
                  个词汇
                </div>
                {visible.length === 0 ? (
                  <div className="empty-state">
                    No words found · 没有找到词汇
                  </div>
                ) : (
                  <div className="vocab-grid">
                    {visible.map(v => (
                      <article key={v.en} className="vocab-card">
                        <div className="vocab-photo">
                          <span className="vocab-fallback">{v.en}</span>
                          <img                            src={photoUrl(v.en)}
                            alt={v.en + ' · ' + v.cn}
                            loading="lazy"
                            decoding="async"
                            onError={event => { event.currentTarget.style.display = 'none'; }}
                          />
                        </div>
                        <div className="vocab-name">
                          <h3>{v.en}</h3>
                          <span>{v.cn}</span>
                        </div>
                        <button
                          className="vocab-play"
                          aria-label={'Listen to ' + v.en}
                          onClick={() => say(v.en)}
                        >
                          <Volume2 size={20} />
                        </button>
                        <button
                          className="vocab-sentence"
                          onClick={() =>
                            setExpanded(expanded === v.en ? '' : v.en)
                          }
                        >
                          {expanded === v.en
                            ? 'Hide sentence · 收起'
                            : 'Use in a sentence · 例句'}{' '}
                          <ChevronRight size={15} />
                        </button>
                        {expanded === v.en && (
                          <div className="vocab-example">
                            <span>Could you help me find {v.en}?</span>
                            <button
                              onClick={() =>
                                say('Could you help me find ' + v.en + '?')
                              }
                            >
                              <Volume2 size={17} />
                            </button>
                          </div>
                        )}
                      </article>
                    ))}
                  </div>
                )}
                <div className="note-strip">
                  <ShoppingBasket size={22} />
                  <div>
                    <b>Don't memorise all {vocab.length} words today.</b>
                    <p>
                      Pick five groceries you buy often and practise their
                      English names first.
                    </p>
                    <small>
                      不必一次背完全部单词。先选五种常买的商品练习。
                    </small>
                  </div>
                </div>
              </>
            )}

            {page === 'listening' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">
                      ACTIVITY 03 · LISTEN & UNDERSTAND
                    </span>
                    <h2>What did the staff say?</h2>
                    <p>
                      Press play, listen to the answer, then choose what you
                      understood.
                    </p>
                    <small>先听店员说话，再根据听到的内容选择正确答案。</small>
                  </div>
                  <span className="big-icon">🎧</span>
                </div>
                {listenIndex < listening.length ? (
                  <div className="quiz-box">
                    <div className="quiz-meta">
                      <span>
                        LISTENING {listenIndex + 1} / {listening.length}
                      </span>
                      <span>{listenScore} correct</span>
                    </div>
                    <div className="bar">
                      <div
                        style={{
                          width: (listenIndex / listening.length) * 100 + '%',
                        }}
                      />
                    </div>
                    <div className="listen-tile">
                      <span className="sound-halo">
                        <button
                          onClick={() => say(listening[listenIndex].audio)}
                          aria-label="Hear staff response"
                        >
                          <Volume2 size={31} />
                        </button>
                      </span>
                      <h3>Tap to hear the staff</h3>
                      <p>点击播放，可以多听几次</p>
                    </div>
                    <div className="quiz-question">
                      <h3>{listening[listenIndex].question}</h3>
                      <p>{listening[listenIndex].cn}</p>
                    </div>
                    <div className="listen-options">
                      {listening[listenIndex].choices.map((option, i) => {
                        const correct =
                          listenSelected !== null &&
                          i === listening[listenIndex].correct;
                        const wrong = listenSelected === i && !correct;
                        return (
                          <button
                            key={option}
                            disabled={listenSelected !== null}
                            className={
                              (correct ? 'right-answer ' : '') +
                              (wrong ? 'wrong-answer' : '')
                            }
                            onClick={() => pickListening(i)}
                          >
                            <span>{String.fromCharCode(65 + i)}</span>
                            {option}
                            {correct && <CheckCircle2 size={21} />}{' '}
                            {wrong && <X size={20} />}
                          </button>
                        );
                      })}
                    </div>
                    {revealed && (
                      <div className="quiz-feedback">
                        <b>
                          {listenSelected === listening[listenIndex].correct
                            ? '🌟 Well done! 听对了！'
                            : '💡 Good try! 下次再试试。'}
                        </b>
                        <p>Staff said: “{listening[listenIndex].audio}”</p>
                        <small>{listening[listenIndex].explain}</small>
                        <button
                          className="inline-speaker"
                          onClick={() => say(listening[listenIndex].audio)}
                        >
                          <Volume2 size={16} /> Hear it again
                        </button>
                      </div>
                    )}
                    <button
                      className="next-main"
                      disabled={listenSelected === null}
                      onClick={advanceListening}
                    >
                      {listenIndex === listening.length - 1
                        ? 'See my score · 查看成绩'
                        : 'Next listening question · 下一题'}{' '}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="result-panel">
                    <span>🎉</span>
                    <h2>Listening complete!</h2>
                    <p>听力挑战完成啦！</p>
                    <strong>
                      {listenScore} / {listening.length}
                    </strong>
                    <div>
                      <button className="next-main" onClick={restartListening}>
                        <RefreshCw size={17} /> Try again
                      </button>
                      <button
                        className="soft-button"
                        onClick={() => go('sentences')}
                      >
                        Next: Fill the blanks <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {page === 'sentences' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">
                      ACTIVITY 04 · COMPLETE THE SENTENCE
                    </span>
                    <h2>Choose the missing word</h2>
                    <p>
                      Five sentences from your supermarket lesson. Tap the
                      correct word, then say the whole sentence.
                    </p>
                    <small>每题选择一个词完成句子，然后把整句话读出来。</small>
                  </div>
                  <span className="big-icon">✏️</span>
                </div>
                {blankIndex < blanks.length ? (
                  <div className="quiz-box">
                    <div className="quiz-meta">
                      <span>
                        SENTENCE {blankIndex + 1} / {blanks.length}
                      </span>
                      <span>{blankScore} correct</span>
                    </div>
                    <div className="bar">
                      <div
                        style={{
                          width: (blankIndex / blanks.length) * 100 + '%',
                        }}
                      />
                    </div>
                    <div className="sentence-board">
                      <span className="micro">
                        FILL IN THE BLANK · 句子填空
                      </span>
                      <h3>
                        {blanks[blankIndex].before}{' '}
                        <span className="gap-word">
                          {blankSelected || '________'}
                        </span>{' '}
                        {blanks[blankIndex].after}
                      </h3>
                      <p>{blanks[blankIndex].cn}</p>
                    </div>
                    <div className="blank-options">
                      {blanks[blankIndex].choices.map(choice => (
                        <button
                          key={choice}
                          disabled={blankSelected !== null}
                          className={
                            blankSelected !== null &&
                            choice === blanks[blankIndex].answer
                              ? 'right-answer'
                              : blankSelected === choice
                                ? 'wrong-answer'
                                : ''
                          }
                          onClick={() => pickBlank(choice)}
                        >
                          {choice}
                          {blankSelected !== null &&
                            choice === blanks[blankIndex].answer && (
                              <CheckCircle2 size={20} />
                            )}
                        </button>
                      ))}
                    </div>
                    {blankSelected !== null && (
                      <div className="quiz-feedback">
                        <b>
                          {blankSelected === blanks[blankIndex].answer
                            ? '✅ Correct! 答对了！'
                            : '🌱 Almost! 正确答案是 ' +
                              blanks[blankIndex].answer}
                        </b>
                        <p>Say the sentence aloud · 大声读完整句子</p>
                        <button
                          className="inline-speaker"
                          onClick={() =>
                            say(
                              blanks[blankIndex].before +
                                ' ' +
                                blanks[blankIndex].answer +
                                (blanks[blankIndex].after === '.' ||
                                blanks[blankIndex].after === '?'
                                  ? ''
                                  : ' ') +
                                blanks[blankIndex].after
                            )
                          }
                        >
                          <Volume2 size={17} /> Listen to the completed sentence
                        </button>
                      </div>
                    )}
                    <button
                      className="next-main"
                      disabled={blankSelected === null}
                      onClick={advanceBlank}
                    >
                      {blankIndex === blanks.length - 1
                        ? 'See my results'
                        : 'Next sentence'}{' '}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                ) : (
                  <div className="result-panel">
                    <span>⭐</span>
                    <h2>Sentence Builder complete!</h2>
                    <p>完成五个句子，你真棒！</p>
                    <strong>
                      {blankScore} / {blanks.length}
                    </strong>
                    <div>
                      <button className="next-main" onClick={restartBlanks}>
                        <RefreshCw size={17} /> Practise again
                      </button>
                      <button
                        className="soft-button"
                        onClick={() => go('mixer')}
                      >
                        Try the noun mixer <ArrowRight size={17} />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {page === 'extra' && (
              <>
                <div className="page-heading"><div><span className="micro">BONUS ACTIVITY · NEW SCENARIOS</span><h2>Complete the Sentence!</h2><p>New supermarket sentences beyond the prepared role-play: labels, ingredients, prices, promotions and payment.</p><small>除了课前对话，还可以练习新的超市情况：保质期、成分、价格、优惠和付款。</small></div><span className="big-icon">🎯</span></div>
                <div className="bonus-filters">{extraGroups.map(g=><button key={g} className={extraGroup===g?'selected':''} onClick={()=>runExtra(g)}>{g}</button>)}</div>
                {currentExtra ? <div className="quiz-box">
                  <div className="bonus-head"><span className="micro">QUESTION {extraI+1} / {extraOrder.length}</span><button onClick={()=>runExtra(extraGroup,true)}><Shuffle size={17}/> Shuffle · 打乱题目</button></div>
                  <div className="bar"><div style={{width:(100*extraI/extraOrder.length)+'%'}}/></div>
                  <div className="sentence-board"><span className="micro">{currentExtra.topic.toUpperCase()}</span><h3>{currentExtra.front} <span className="gap-word">{extraPick||'________'}</span>{/^[?,.]/.test(currentExtra.end)?'':' '}{currentExtra.end}</h3><p>{currentExtra.cn}</p></div>
                  <div className="bonus-options">{currentExtra.choices.map(v=><button key={v} disabled={extraPick!==null} className={extraPick!==null&&v===currentExtra.answer?'right-answer':extraPick===v?'wrong-answer':''} onClick={()=>chooseExtra(v)}>{v}{extraPick!==null&&v===currentExtra.answer&&<CheckCircle2 size={20}/>}</button>)}</div>
                  {extraPick!==null&&<div className="quiz-feedback"><b>{extraPick===currentExtra.answer?'🌟 Correct! 答对了！':'💡 Good try! 答案是：'+currentExtra.answer}</b><p>{extraLine(currentExtra)}</p><small>{currentExtra.tip}</small><button className="inline-speaker" onClick={()=>say(extraLine(currentExtra))}><Volume2 size={17}/> Hear and repeat · 听一听，跟着说</button></div>}
                  <button className="next-main" disabled={extraPick===null} onClick={nextExtra}>{extraI===extraOrder.length-1?'See score · 查看成绩':'Next sentence · 下一题'} <ArrowRight size={18}/></button>
                </div>:<div className="result-panel"><span>🎉</span><h2>Wonderful work!</h2><p>生活句子挑战完成啦！</p><strong>{extraScore} / {extraOrder.length}</strong><div><button className="next-main" onClick={()=>runExtra(extraGroup,true)}><RefreshCw size={17}/> Try another mix</button><button className="soft-button" onClick={()=>go('mixer')}>Practise noun substitution <ArrowRight size={17}/></button></div></div>}
                <div className="note-strip"><Sparkles size={22}/><div><b>More than the role-play</b><p>This bonus game uses new sentences to help you handle surprises in a real supermarket.</p><small>不仅复习对话，还学习在真实生活中遇到的其他提问。</small></div></div>
              </>
            )}

            {page === 'mixer' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">
                      ACTIVITY 05 · THE SURPRISE NOUN MIXER
                    </span>
                    <h2>One sentence. Many nouns!</h2>
                    <p>
                      Guess the English noun, place it into the sentence, then
                      say the whole sentence aloud.
                    </p>
                    <small>
                      先找出正确的英文名词，再把它放进句子里，最后开口说。
                    </small>
                  </div>
                  <span className="big-icon">🎲</span>
                </div>
                <div className="mixer-box">
                  <div className="mixer-header">                    <span>
                      <Shuffle size={17} /> SURPRISE WORD · 随机词汇
                    </span>
                    <span>
                      <Star size={15} /> {mixCorrect} completed
                    </span>
                  </div>
                  <div className="mixer-present">
                    <div className="mixer-emoji">{challenge.word.emoji}</div>
                    <span>WHAT IS THIS IN ENGLISH? · 这个英文怎么说？</span>
                    <h3>{challenge.word.cn}</h3>
                    <p>Choose the English noun · 选择正确的英文名词</p>
                  </div>
                  <div className="match-options">
                    {challenge.options.map(v => (
                      <button
                        key={v.en}
                        disabled={chosenNoun !== null}
                        className={
                          chosenNoun !== null && v.en === challenge.word.en
                            ? 'right-answer'
                            : chosenNoun === v.en
                              ? 'wrong-answer'
                              : ''
                        }
                        onClick={() => setChosenNoun(v.en)}
                      >
                        {v.en}
                        {chosenNoun !== null && v.en === challenge.word.en && (
                          <CheckCircle2 size={21} />
                        )}
                      </button>
                    ))}
                  </div>
                  {chosenNoun !== null && (
                    <div className="mixer-sentence">
                      <span className="micro">
                        {chosenNoun === challenge.word.en
                          ? 'NICE! NOW SPEAK · 很好，读整句'
                          : 'LET’S LEARN THIS ONE · 一起来学习'}
                      </span>
                      <h3>
                        {challenge.template.starter}{' '}
                        <mark>{challenge.word.en}</mark>
                        {challenge.template.ending}
                      </h3>
                      <p>{challenge.template.cn}</p>
                      <div className="mixer-actions">
                        <button
                          className="audio-button"
                          onClick={() => say(completeSentence())}
                        >
                          <Volume2 size={19} /> Listen to the sentence
                        </button>
                        <button
                          className="next-main"
                          onClick={markSwap}
                          disabled={chosenNoun !== challenge.word.en}
                        >
                          <Mic2 size={18} /> I've said it! · 我读好了
                        </button>
                      </div>
                      {chosenNoun !== challenge.word.en && (
                        <small>
                          Answer: {challenge.word.en} ·
                          请选择正确答案，再读整句话。
                        </small>
                      )}
                    </div>
                  )}
                  <button className="refresh-noun" onClick={roll}>
                    <Shuffle size={18} /> Surprise me with another noun ·
                    换一个新名词
                  </button>
                </div>
                <div className="note-strip">
                  <Heart size={22} />
                  <div>
                    <b>This is the important part.</b>
                    <p>
                      Instead of learning only “organic eggs”, try the SAME
                      sentence with milk, tofu, mushrooms, detergent and more.
                    </p>
                    <small>
                      重点是用不同名词替换，练习同一个实用句型。每次都试着自己说出来。
                    </small>
                  </div>
                </div>
              </>
            )}

            {page === 'homework' && (
              <>
                <div className="page-heading">
                  <div>
                    <span className="micro">LESSON 01 · HOME PRACTICE</span>
                    <h2>A little practice every day</h2>
                    <p>
                      Spend about 10–15 minutes. No writing required: listening,
                      reading and speaking are enough.
                    </p>
                    <small>
                      每天练习十到十五分钟就好。重在听懂、认词和开口说。
                    </small>
                  </div>
                  <span className="big-icon">☕</span>
                </div>
                <div className="homework-card">
                  <div className="hw-title">
                    <div>
                      <h3>My practice checklist</h3>
                      <p>完成一个就打一个勾，慢慢来。</p>
                    </div>
                    <b>{progress.checks.filter(Boolean).length} / 5</b>
                  </div>
                  <div className="bar">
                    <div
                      style={{
                        width:
                          (progress.checks.filter(Boolean).length / 5) * 100 +
                          '%',
                      }}
                    />
                  </div>
                  {[
                    {
                      en: 'Listen to the dialogue once',
                      cn: '听一遍超市对话',
                      pg: 'dialogue' as Page,
                      emoji: '🗣️',
                    },
                    {
                      en: 'Learn five new grocery nouns',
                      cn: '记住五个常买商品的英文名称',
                      pg: 'words' as Page,
                      emoji: '🥬',
                    },
                    {
                      en: 'Finish five sentence blanks',
                      cn: '完成五题句子填空',
                      pg: 'sentences' as Page,
                      emoji: '✏️',
                    },
                    {
                      en: 'Play six listening questions',
                      cn: '完成六道听力题目',
                      pg: 'listening' as Page,
                      emoji: '🎧',
                    },
                    {
                      en: 'Say five surprise noun sentences aloud',
                      cn: '随机替换五个名词并读出来',
                      pg: 'mixer' as Page,
                      emoji: '🎲',
                    },
                  ].map((t, i) => (
                    <div className="hw-line" key={i}>
                      <button
                        className={
                          'hw-check ' + (progress.checks[i] ? 'checked' : '')
                        }
                        aria-label={'Mark ' + t.en}
                        aria-pressed={progress.checks[i]}
                        onClick={() =>
                          setProgress(p => ({
                            ...p,
                            checks: p.checks.map((c, j) => (i === j ? !c : c)),
                          }))
                        }
                      >
                        {progress.checks[i] && <Check size={18} />}
                      </button>
                      <span className="hw-emoji">{t.emoji}</span>
                      <div>
                        <b>{t.en}</b>
                        <small>{t.cn}</small>
                      </div>
                      <button className="hw-go" onClick={() => go(t.pg)}>
                        Practise <ArrowRight size={15} />
                      </button>
                    </div>
                  ))}
                  {progress.checks.every(Boolean) && (
                    <div className="homework-success">
                      🎉 Wonderful work! 今天的练习全部完成啦！
                    </div>
                  )}
                  <button
                    className="restart-hw"
                    onClick={() =>
                      setProgress(p => ({
                        ...p,
                        checks: [false, false, false, false, false],
                      }))
                    }
                  >
                    <RefreshCw size={16} /> Start a new practice day · 重新开始
                  </button>
                </div>
                <div className="note-strip">
                  <Mic2 size={22} />
                  <div>
                    <b>Optional: send a voice message</b>
                    <p>
                      Record yourself asking where two groceries are in a
                      supermarket. Send the recording to your teacher using your
                      usual messaging app.
                    </p>
                    <small>
                      自选练习：录一段20秒的语音，问两种商品在哪里；可以发给老师听。无需在网站上传。
                    </small>
                  </div>
                </div>
              </>
            )}

            </>)}
            {activeLesson===2 && <LessonTwo page={page} go={go} say={say}/>}
            {activeLesson===3 && <LessonThree page={page} go={go} say={say}/>}
            {activeLesson===4 && <LessonFour page={page} go={go} say={say}/>}
            {warning && (
              <div className="audio-warning" role="alert">
                <span>{warning}</span>
                <button
                  onClick={() => setWarning('')}
                  aria-label="Close message"
                >
                  <X size={17} />
                </button>
              </div>
            )}
          </main>

          <aside className="sidebar">
            <div className="side-top">
              <span className="micro">YOUR LEARNING JOURNEY</span>
              <h3>
                My lessons <span>我的课程</span>
              </h3>
              <p>New topics will appear here as you learn them.</p>
            </div>
            <div className="course-progress">
              <span>5 of {lessons.length} available</span>
              <div>
                <span style={{ width: (500/lessons.length) + '%' }} />
              </div>
            </div>
            <div className="lesson-list">
              {lessons.map((title, i) =>
                i < 5 ? (
                  <button
                    key={title}
                    className={"lesson-entry live " + (activeLesson===i+1?"chosen-lesson":"")}
                    onClick={() => openLesson((i+1) as 1|2|3|4)}
                  >
                    <span className="entry-n">{String(i+1).padStart(2,'0')}</span>
                    <span>
                      <strong>{title}</strong>
                      <small>
                        <CheckCircle2 size={13} /> Available · 可以学习
                      </small>
                    </span>
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <div key={title} className="lesson-entry locked">
                    <span className="entry-n">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <strong>{title}</strong>
                      <small>Coming soon · 稍后开放</small>
                    </span>
                    <LockKeyhole size={15} />
                  </div>
                )
              )}
            </div>
<div className="side-note">
              <span>🌷</span>
              <strong>One lesson at a time.</strong>
              <small>每次学一点，慢慢积累，越说越自然。</small>
            </div>
            {activeLesson===1 && (
            <div className="side-stats">
              <span><Sparkles size={17}/> Bonus sentence best: {progress.bestExtra}/16</span>
              <span>
                <Star size={17} /> Best blanks: {progress.bestSentences}/5
              </span>
              <span>
                <Headphones size={17} /> Best listening:{' '}
                {progress.bestListening}/6
              </span>
              <span>
                <Shuffle size={17} /> Noun swaps: {progress.swaps}
              </span>
            </div>            )}

          </aside>
        </div>
      </div>
      <footer>
        <span>Everyday English · Living confidently in Singapore</span>
        <span>生活英语 · 一点一点进步 🌱</span>
      </footer>
    </div>
  );
}
export default App;
