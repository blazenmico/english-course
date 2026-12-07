import {useEffect,useState} from 'react';
import {ArrowLeft,ArrowRight,Check,CheckCircle2,ChevronRight,Heart,Mic2,RefreshCw,Search,Shuffle,Star,Volume2} from 'lucide-react';

type Page='home'|'dialogue'|'words'|'menu'|'listening'|'sentences'|'extra'|'mixer'|'homework';
type Props={page:Page;go:(p:Page)=>void;say:(s:string)=>void};
const dialogue=[
 ['Staff','Hi there. What would you like today?','您好，今天想点什么？'],
 ['Customer','I would like a six-inch chicken sandwich, please.','我想要一份六寸鸡肉三明治。'],
 ['Staff','Which bread would you like?','您想选什么面包？'],
 ['Customer','Whole wheat, please.','全麦的，谢谢。'],
 ['Staff','Would you like it toasted?','您要烤热吗？'],
 ['Customer','Yes, please. Can I have more lettuce?','要，谢谢。可以多加一些生菜吗？'],
 ['Staff','Of course. Any sauce?','当然。要什么酱？'],
 ['Customer','Just a little mayonnaise, please.','只要一点美乃滋，谢谢。'],
 ['Staff','Is that a meal or just the sandwich?','要套餐还是单点三明治？'],
 ['Customer','Just the sandwich, thanks. To take away.','单点三明治，谢谢。打包。']
];
const words: string[][] = [
  [
    "sandwich",
    "三明治",
    "Bread & filling",
    "1639557"
  ],
  [
    "six-inch sub",
    "六寸三明治",
    "Bread & filling",
    ""
  ],
  [
    "footlong sub",
    "十二寸长三明治",
    "Bread & filling",
    ""
  ],
  [
    "Italian bread",
    "意大利白面包",
    "Bread & filling",
    "1775043"
  ],
  [
    "whole wheat bread",
    "全麦面包",
    "Bread & filling",
    "162846"
  ],
  [
    "honey oat bread",
    "蜂蜜燕麦面包",
    "Bread & filling",
    ""
  ],
  [
    "Parmesan oregano bread",
    "帕尔马干酪香草面包",
    "Bread & filling",
    ""
  ],
  [
    "multigrain bread",
    "多谷物面包",
    "Bread & filling",
    ""
  ],
  [
    "shallot bread",
    "红葱香面包",
    "Bread & filling",
    ""
  ],
  [
    "flatbread",
    "扁平面包",
    "Bread & filling",
    ""
  ],
  [
    "multigrain wrap",
    "多谷物卷饼",
    "Bread & filling",
    ""
  ],
  [
    "chicken",
    "鸡肉",
    "Bread & filling",
    "616354"
  ],
  [
    "tuna",
    "金枪鱼",
    "Bread & filling",
    "3296396"
  ],
  [
    "egg mayo",
    "蛋黄酱鸡蛋馅",
    "Bread & filling",
    ""
  ],
  [
    "smoky beef brisket",
    "烟熏牛胸肉",
    "Bread & filling",
    ""
  ],
  [
    "roasted chicken thigh",
    "烤鸡腿肉",
    "Bread & filling",
    ""
  ],
  [
    "chicken chorizo",
    "鸡肉香肠片",
    "Bread & filling",
    ""
  ],
  [
    "lettuce",
    "生菜",
    "Vegetables & toppings",
    "1199562"
  ],
  [
    "tomatoes",
    "番茄",
    "Vegetables & toppings",
    "38444066"
  ],
  [
    "cucumbers",
    "黄瓜",
    "Vegetables & toppings",
    "8755152"
  ],
  [
    "red onions",
    "红洋葱",
    "Vegetables & toppings",
    "4197441"
  ],
  [
    "green peppers",
    "青椒",
    "Vegetables & toppings",
    ""
  ],
  [
    "black olives",
    "黑橄榄",
    "Vegetables & toppings",
    "5945755"
  ],
  [
    "jalapeños",
    "墨西哥辣椒",
    "Vegetables & toppings",
    ""
  ],
  [
    "pickles",
    "酸黄瓜",
    "Vegetables & toppings",
    ""
  ],
  [
    "sweet corn",
    "甜玉米",
    "Vegetables & toppings",
    ""
  ],
  [
    "sliced mushrooms",
    "蘑菇片",
    "Vegetables & toppings",
    "5950421"
  ],
  [
    "caramelised onions",
    "焦糖洋葱",
    "Vegetables & toppings",
    ""
  ],
  [
    "avocado",
    "牛油果",
    "Vegetables & toppings",
    ""
  ],
  [
    "Caesar sauce",
    "凯撒酱",
    "Sauces",
    ""
  ],
  [
    "Ranch sauce",
    "牧场酱",
    "Sauces",
    ""
  ],
  [
    "mayonnaise",
    "美乃滋 / 蛋黄酱",
    "Sauces",
    "4198034"
  ],
  [
    "jalapeño cheese sauce",
    "墨西哥辣椒芝士酱",
    "Sauces",
    ""
  ],
  [
    "mustard",
    "黄芥末酱",
    "Sauces",
    "1282275"
  ],
  [
    "honey mustard",
    "蜂蜜芥末酱",
    "Sauces",
    ""
  ],
  [
    "sweet onion sauce",
    "甜洋葱酱",
    "Sauces",
    ""
  ],
  [
    "ketchup",
    "番茄酱",
    "Sauces",
    ""
  ],
  [
    "BBQ sauce",
    "烧烤酱",
    "Sauces",
    ""
  ],
  [
    "spicy mayonnaise",
    "辣味美乃滋",
    "Sauces",
    ""
  ],
  [
    "chilli sauce",
    "辣椒酱",
    "Sauces",
    ""
  ],
  [
    "Chipotle Southwest sauce",
    "烟熏墨西哥辣椒酱",
    "Sauces",
    ""
  ],
  [
    "processed cheddar",
    "切达芝士",
    "Cheese & add-ons",
    "4187779"
  ],
  [
    "Old English-style cheese",
    "英式芝士片",
    "Cheese & add-ons",
    ""
  ],
  [
    "Monterey cheddar",
    "蒙特雷切达芝士",
    "Cheese & add-ons",
    ""
  ],
  [
    "mozzarella",
    "马苏里拉芝士",
    "Cheese & add-ons",
    ""
  ],
  [
    "extra cheese",
    "加芝士",
    "Cheese & add-ons",
    ""
  ],
  [
    "double meat",
    "双份肉",
    "Cheese & add-ons",
    ""
  ],
  [
    "bacon",
    "培根",
    "Cheese & add-ons",
    ""
  ],
  [
    "pepperoni",
    "意式香肠片",
    "Cheese & add-ons",
    ""
  ],
  [
    "extra avocado",
    "额外牛油果",
    "Cheese & add-ons",
    ""
  ],
  [
    "extra vegetables",
    "多加蔬菜",
    "Cheese & add-ons",
    ""
  ],
  [
    "bottled water",
    "瓶装水",
    "Drinks",
    ""
  ],
  [
    "orange juice",
    "橙汁",
    "Drinks",
    ""
  ],
  [
    "fountain soft drink",
    "现调汽水",
    "Drinks",
    ""
  ],
  [
    "green tea",
    "绿茶",
    "Drinks",
    ""
  ],
  [
    "hot tea",
    "热茶",
    "Drinks",
    ""
  ],
  [
    "Americano",
    "美式咖啡",
    "Drinks",
    ""
  ],
  [
    "latte",
    "拿铁",
    "Drinks",
    ""
  ],
  [
    "cappuccino",
    "卡布奇诺",
    "Drinks",
    ""
  ],
  [
    "16oz drink",
    "16盎司饮料",
    "Drinks",
    ""
  ],
  [
    "22oz drink",    "22盎司饮料",
    "Drinks",
    ""
  ],
  [
    "Everyday Value Meal",
    "日常超值套餐",
    "Meals & sides",
    ""
  ],
  [
    "regular meal upgrade",
    "普通套餐加购",
    "Meals & sides",
    ""
  ],
  [
    "meal deal",
    "优惠套餐",
    "Meals & sides",
    ""
  ],
  [
    "cookie",
    "饼干",
    "Meals & sides",
    "230325"
  ],
  [
    "chips",
    "薯片",
    "Meals & sides",
    ""
  ],
  [
    "loaded nachos bowl",
    "芝士玉米片碗",
    "Meals & sides",
    ""
  ],
  [
    "chicken nuggets",
    "鸡块",
    "Meals & sides",
    ""
  ],
  [
    "hash browns",
    "薯饼",
    "Meals & sides",
    ""
  ],
  [
    "soup",
    "汤",
    "Meals & sides",
    ""
  ],
  [
    "receipt",
    "收据",
    "Meals & sides",
    "4386338"
  ]
];
const categoryIcon: Record<string,string> = {
  "Bread & filling": "🥖",
  "Vegetables & toppings": "🥬",
  "Sauces": "🥫",
  "Cheese & add-ons": "🧀",
  "Drinks": "🥤",
  "Meals & sides": "🍪"
};
const categories = ['All','Bread & filling','Vegetables & toppings','Sauces','Cheese & add-ons','Drinks','Meals & sides'];

const listen = [
  [
    "Which bread would you like?",
    "What must you choose?",
    "你要选择什么？",
    [
      "Bread",
      "Sauce",
      "Drink"
    ],
    0,
    "bread = 面包"
  ],
  [
    "Would you like it toasted?",
    "What is the staff asking?",
    "店员在问什么？",
    [
      "Add cheese?",
      "Heat the bread?",
      "Pay now?"
    ],
    1,
    "toasted = 烤热的"
  ],
  [
    "Would you like extra lettuce?",
    "What is being offered?",
    "店员提供什么？",
    [
      "Extra onions",
      "Extra bread",
      "More lettuce"
    ],
    2,
    "extra lettuce = 多一点生菜"
  ],
  [
    "Sorry, we have no chicken today. Would tuna be okay?",
    "What happened?",
    "发生了什么？",
    [
      "No chicken available",
      "Sandwich is ready",
      "No bread available"
    ],
    0,
    "no chicken = 鸡肉卖完了"
  ],
  [
    "Would you like to make that a meal?",
    "What does the staff offer?",
    "店员提供什么？",
    [
      "Different bread",
      "A meal with extras",
      "Less sauce"
    ],
    1,
    "meal = 套餐"
  ],
  [
    "Is that for here or to take away?",
    "What is the staff asking?",
    "店员在问什么？",
    [
      "Which size?",
      "How to pay?",
      "Dine in or takeaway?"
    ],
    2,
    "for here = 堂食; take away = 打包"
  ],
  [
    "Which sauce would you like: ranch or honey mustard?",
    "What should you choose?",
    "现在要选择什么？",
    [
      "Bread",
      "Sauce",
      "Receipt"
    ],
    1,
    "Sauce = 酱料"
  ],
  [
    "Do you want double meat? That costs extra.",
    "What is the staff offering?",
    "店员在问是否要加什么？",
    [
      "Extra meat for a charge",
      "A free cookie",
      "No cheese"
    ],
    0,
    "Double meat = 双份肉（可能另收费）"
  ],
  [
    "Our Everyday Value Meal includes a cookie and a sixteen-ounce drink.",
    "What comes with this value meal?",
    "超值套餐包括什么？",
    [
      "Only a drink",
      "Cookie and drink",
      "Two sandwiches"
    ],
    1,
    "Cookie + 16oz drink = 饼干加饮料"
  ],
  [
    "Would you like bottled water or orange juice?",
    "What must you decide?",
    "要选择什么？",
    [
      "Vegetables",
      "Cheese",
      "Drink"
    ],
    2,
    "Bottled water = 瓶装水"
  ],
  [
    "Would you like chips or two cookies with your meal?",
    "What is the staff asking you to pick?",
    "你要在两种什么食物之间选择？",
    [
      "A side",
      "A filling",
      "A sauce"
    ],
    0,
    "Side = 配餐，如饼干或薯片"
  ],
  [
    "Would you like any jalapeños or pickles?",
    "What ingredients are being offered?",
    "店员提供哪两种配料？",
    [
      "Sauces",
      "Vegetable toppings",
      "Drinks"
    ],
    1,
    "Jalapeños = 墨西哥辣椒; pickles = 酸黄瓜"
  ]
];

const blanks=[
 ['I would like a six-inch','sandwich, please.','chicken','我想要六寸鸡肉三明治。',['chicken','receipt','sauce','onions']],
 ['Can I have more','?','lettuce','可以多加生菜吗？',['mustard','lettuce','meal','tuna']],
 ['Just a little',', please.','mayonnaise','只要一点美乃滋。',['onions','cheese','mayonnaise','bread']],
 ['No',', please.','onions','请不要洋葱。',['onions','drink','bread','sauce']],
 ['To take',', please.','away','请打包。',['tuna','toasted','away','meal']]
];
const bonus = [
  [
    "I would like a",
    "sandwich.",
    "six-inch",
    "我想要六寸三明治。",
    [
      "six-inch",
      "toasted",
      "receipt"
    ]
  ],
  [
    "Could you make the bread",
    "?",
    "toasted",
    "可以把面包烤热吗？",
    [
      "tuna",
      "toasted",
      "onions"
    ]
  ],
  [
    "Could I have",
    "lettuce?",
    "extra",
    "可以多加生菜吗？",
    [
      "extra",
      "just",
      "meal"
    ]
  ],
  [
    "No",
    ", please.",
    "onions",
    "不要洋葱，谢谢。",
    [
      "onions",
      "receipt",
      "cookie"
    ]
  ],
  [
    "Just a",
    "mayonnaise, please.",
    "little",
    "只要一点美乃滋。",
    [
      "little",
      "many",
      "big"
    ]
  ],
  [
    "Just the sandwich, not a",
    ".",
    "meal",
    "只要三明治，不要套餐。",
    [
      "meal",
      "bread",
      "sauce"
    ]
  ],
  [
    "I would like it to",
    ", please.",
    "take away",
    "请打包。",
    [
      "take away",
      "whole wheat",
      "toast"
    ]
  ],
  [
    "Could you",
    "that more slowly?",
    "repeat",
    "可以慢一点再说一遍吗？",
    [
      "repeat",
      "add",
      "toast"
    ]
  ],
  [
    "Could I have",
    "on my sandwich?",
    "ranch sauce",
    "请在三明治里加牧场酱好吗？",
    [
      "ranch sauce",
      "orange juice",
      "hot tea"
    ]
  ],
  [
    "I would like",
    "instead of mayonnaise.",
    "honey mustard",
    "我想用蜂蜜芥末代替美乃滋。",
    [
      "honey mustard",
      "cookie",
      "flatbread"
    ]
  ],
  [
    "Please add some",
    ".",
    "jalapeños",
    "请加一些墨西哥辣椒。",
    [
      "jalapeños",
      "soup",
      "receipt"
    ]
  ],
  [
    "Could I have",
    "meat?",
    "double",
    "我能要双份肉吗？",
    [
      "double",
      "bottled",
      "green"
    ]
  ],
  [
    "Does this meal come with a",
    "?",
    "drink",
    "这个套餐有饮料吗？",
    [
      "drink",
      "bread",
      "cheese"
    ]
  ],
  [
    "I would like to",
    "my sandwich to a meal.",
    "upgrade",
    "我想将三明治升级成套餐。",
    [
      "upgrade",      "cut",
      "toast"
    ]
  ],
  [
    "Could I have a",
    "instead of a cookie?",
    "packet of chips",
    "我可以用一包薯片代替饼干吗？",
    [
      "packet of chips",
      "green pepper",
      "receipt"
    ]
  ],
  [
    "Do you have",
    "?",
    "the Everyday Value Meal",
    "你们有日常超值套餐吗？",
    [
      "the Everyday Value Meal",
      "extra onions",
      "the barcode"
    ]
  ]
];

const tasks=[
 ['Listen to the sandwich dialogue','听一遍点餐对话','dialogue'],
 ['Identify five sauces and five toppings','说出五种酱料和五种配料','words'],
 ['Complete five role-play sentences','完成五道对话填空','sentences'],
 ['Practise staff questions about sauces and meals','练习听懂酱料与套餐问题','listening'],
 ['Build a complete meal and say your order','模拟完整点套餐并练习口语','menu']
] as const;
const shuffle=<T,>(arr:T[]):T[]=>{
 const out=[...arr];
 for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
};
const newNoun=(old?:string)=>{
 const list=words.filter(w=>w[0]!==old);
 const pick=list[Math.floor(Math.random()*list.length)];
 return {pick,options:shuffle([pick,...shuffle(words.filter(w=>w[0]!==pick[0])).slice(0,3)])};
};
export default function LessonThree({page,go,say}:Props){
 const [line,setLine]=useState(0),[showCn,setShowCn]=useState(true);
 const [cat,setCat]=useState('All'),[search,setSearch]=useState(''),[expanded,setExpanded]=useState('');
 const [size,setSize]=useState('six-inch'),[bread,setBread]=useState('Italian bread');
 const [filling,setFilling]=useState('chicken'),[toasted,setToasted]=useState(true);
 const [vegetables,setVegetables]=useState<string[]>(['lettuce','tomatoes']);
 const [sauces,setSauces]=useState<string[]>(['honey mustard']);
 const [extras,setExtras]=useState<string[]>([]);
 const [deal,setDeal]=useState('Just the sandwich');
 const [drink,setDrink]=useState('bottled water'),[side,setSide]=useState('cookie');
 const [where,setWhere]=useState('to take away');
 const [li,setLi]=useState(0),[lc,setLc]=useState<number|null>(null),[ls,setLs]=useState(0);
 const [bi,setBi]=useState(0),[bc,setBc]=useState<string|null>(null),[bs,setBs]=useState(0);
 const [ei,setEi]=useState(0),[ec,setEc]=useState<string|null>(null),[es,setEs]=useState(0);
 const [order,setOrder]=useState(()=>bonus.map((_,i)=>i));
 const [noun,setNoun]=useState(()=>newNoun()),[nc,setNc]=useState<string|null>(null),[ns,setNs]=useState(0);
 const [checks,setChecks]=useState<boolean[]>(()=>{
  try{const value=JSON.parse(localStorage.getItem('english-hub-l03-tasks')||'null');
    return Array.isArray(value)&&value.length===5?value.map(Boolean):[false,false,false,false,false];
  }catch{return [false,false,false,false,false];}
 });
 useEffect(()=>{try{localStorage.setItem('english-hub-l03-tasks',JSON.stringify(checks));}catch{}},[checks]);
 const wordsShown=words.filter(w=>(cat==='All'||w[2]===cat)&&(w[0].toLowerCase().includes(search.toLowerCase())||w[1].includes(search.trim())));
 const toggle=(value:string,list:string[],update:(x:string[])=>void)=>update(list.includes(value)?list.filter(x=>x!==value):[...list,value]);
 const buildOrder=()=>{
   const sauceText=sauces.length?' with '+sauces.join(' and '):' with no sauce';
   const addonText=extras.length?' I would also like '+extras.join(' and ')+', please.':'';
   const mealText=deal==='Just the sandwich'?' Just the sandwich, please.':deal==='Everyday Value Meal'?' Is the Everyday Value Meal available? I understand it includes a cookie and a sixteen-ounce drink. Could I choose '+drink+'?':' Could I upgrade to a regular meal with '+drink+' and '+side+', please?';
   return 'Hello, I would like a '+size+' '+filling+' sandwich on '+bread+'. '+(toasted?'Please toast the bread. ':'Please do not toast the bread. ')+'I would like '+(vegetables.length?vegetables.join(', '):'no vegetables')+sauceText+'.'+addonText+mealText+' It is '+where+', please. Thank you.';
 };
 const groupWords=(group:string)=>words.filter(w=>w[2]===group).map(w=>w[0]);
 const swap=()=>{setNoun(newNoun(noun.pick[0]));setNc(null);};
 const cards=[
  ['dialogue','🗣️','Role-play · 情景对话'],
  ['words','🥬',words.length+' words · 食材、酱料与套餐'],
  ['menu','🍽️','Build my Subway order · 自选套餐'],
  ['listening','🎧','Listening · 听力'],
  ['sentences','✏️','Role-play blanks · 句子填空'],
  ['extra','🎯','Extra sentences · 新情景'],
  ['mixer','🎲','Surprise nouns · 名词替换']
 ] as const;
 if(page==='home')return <>
  <div className="page-heading"><div><span className="micro">WELCOME TO LESSON 03</span><h2>Let's order a sandwich!</h2><p>Choose bread, fillings, vegetables and sauces, and respond to questions at the counter.</p><small>学习食材名称，练习听懂店员的问题并灵活点餐。</small></div><span className="big-icon">🥪</span></div>
  <div className="journey">{cards.map((c,i)=><button key={c[0]} onClick={()=>go(c[0])}><span className="journey-icon mint">{c[1]}</span><div><span>ACTIVITY {i+1}</span><b>{c[2]}</b><small>Tap to practise · 点击开始</small></div><ArrowRight size={20}/></button>)}</div>
  <div className="note-strip"><Heart size={22}/><div><b>Our goal: order without the script.</b><p>“I'd like a six-inch chicken sandwich with extra lettuce and a little mayonnaise. To take away, please.”</p><small>目标：不看稿子，自己点一份三明治。</small></div></div>
 </>;
 if(page==='dialogue')return <>
  <div className="page-heading"><div><span className="micro">ACTIVITY 01 · PREPARED DIALOGUE</span><h2>At the sandwich counter</h2><p>You are the customer; the teacher is the staff member.</p><small>你扮演顾客，老师扮演店员。</small></div><span className="big-icon">🗣️</span></div>
  <div className="toolbar"><span className="toolbar-caption">SHOW CHINESE · 中文提示</span><button role="switch" aria-checked={showCn} className={'toggle '+(showCn?'enabled':'')} onClick={()=>setShowCn(x=>!x)}><span/></button></div>
  <div className="script-feature"><div className="script-count"><span>LINE {line+1}/{dialogue.length}</span><span>{dialogue[line][0]}</span></div><span className="role-label">{dialogue[line][0]} · {dialogue[line][0]==='Staff'?'店员':'顾客（你）'}</span><h3>{dialogue[line][1]}</h3>{showCn&&<p>{dialogue[line][2]}</p>}<button className="audio-button" onClick={()=>say(dialogue[line][1])}><Volume2 size={18}/> Listen to this line</button></div>
  <div className="dialog-controls"><button disabled={line===0} onClick={()=>setLine(n=>n-1)}><ArrowLeft size={17}/> Previous</button><span>{line+1}/{dialogue.length}</span><button onClick={()=>setLine(n=>(n+1)%dialogue.length)}>Next line <ArrowRight size={17}/></button></div>
  <div className="full-script"><div className="section-mini-head"><h3>Full dialogue · 完整对话</h3></div>{dialogue.map((l,i)=><button key={i} className={line===i?'current-line':''} onClick={()=>{setLine(i);say(l[1]);}}><span className={'speaker '+(l[0]==='Customer'?'customer':'staff')}>{l[0]==='Customer'?'YOU':'STAFF'}</span><span>{l[1]}{showCn&&<small>{l[2]}</small>}</span><Volume2 size={18}/></button>)}</div>
  <div className="note-strip"><Heart size={22}/><div><b>When you do not understand</b><p>“Sorry, could you repeat that more slowly?”</p><small>听不懂时可以要求对方说慢一点。</small></div></div>
 </>;
 if(page==='menu'){
  const menuGroups=[
    {title:'1. Choose your size · 选尺寸',opts:['six-inch','footlong'],selected:[size],action:(x:string)=>setSize(x),single:true},
    {title:'2. Bread · 选面包',opts:['Italian bread','whole wheat bread','honey oat bread','Parmesan oregano bread','multigrain bread','shallot bread','flatbread'],selected:[bread],action:(x:string)=>setBread(x),single:true},
    {title:'3. Filling · 主料',opts:['chicken','tuna','egg mayo','smoky beef brisket','roasted chicken thigh','chicken chorizo'],selected:[filling],action:(x:string)=>setFilling(x),single:true},
    {title:'4. Toppings · 蔬菜与配料',opts:groupWords('Vegetables & toppings'),selected:vegetables,action:(x:string)=>toggle(x,vegetables,setVegetables),single:false},
    {title:'5. Sauces · 酱料',opts:groupWords('Sauces'),selected:sauces,action:(x:string)=>toggle(x,sauces,setSauces),single:false},
    {title:'6. Optional add-ons · 额外加购',opts:groupWords('Cheese & add-ons'),selected:extras,action:(x:string)=>toggle(x,extras,setExtras),single:false},
    {title:'7. Meal option · 套餐选择',opts:['Just the sandwich','Everyday Value Meal','Regular meal upgrade'],selected:[deal],action:(x:string)=>{setDeal(x);if(x==='Everyday Value Meal')setSize('six-inch');},single:true},
    {title:'8. Drink · 饮料',opts:groupWords('Drinks').filter(x=>!x.includes('oz')),selected:[drink],action:(x:string)=>setDrink(x),single:true},
    {title:'9. Side · 配餐',opts:['cookie','chips','loaded nachos bowl','chicken nuggets','hash browns','soup'],selected:[side],action:(x:string)=>setSide(x),single:true},
    {title:'10. Eat here or takeaway · 堂食或打包',opts:['for here','to take away'],selected:[where],action:(x:string)=>setWhere(x),single:true}
  ];
  return <>
    <div className="page-heading"><div><span className="micro">NEW ACTIVITY · BUILD YOUR OWN ORDER</span><h2>My Subway order · 我的点餐</h2><p>Choose ingredients and a meal option. Then listen to your complete order and say it aloud.</p><small>选择面包、馅料、蔬菜、酱料、加购、套餐和饮品，最后朗读完整点餐句。</small></div><span className="big-icon">🥪</span></div>
    <div className="note-strip"><Heart size={20}/><div><b>Menu choices vary by branch · 门店供应情况可能不同</b><p>Subway Singapore lists these menu choices, but seasonal items, add-ons, prices and value meals can differ. Ask the staff if a deal is available.</p><small>不同门店的套餐及配料供应可能有差异，部分加购需另外付费。</small></div></div>
    <div className="menu-builder">
      {menuGroups.filter(g=>(deal!=='Just the sandwich'||(!g.title.startsWith('8.')&&!g.title.startsWith('9.')))&&(deal!=='Everyday Value Meal'||!g.title.startsWith('9.'))).map(g=><section className="menu-step" key={g.title}><div className="section-mini-head"><h3>{g.title}</h3><small>{g.single?'Choose one · 单选':'Choose any · 可多选'}</small></div><div className="menu-choices">{g.opts.map(option=><button key={option} aria-pressed={g.selected.includes(option)} className={g.selected.includes(option)?'picked':''} onClick={()=>g.action(option)}>{g.selected.includes(option)?'✓ ':''}{option}</button>)}</div></section>)}
      <section className="menu-step"><div className="section-mini-head"><h3>Would you like it toasted? · 要烤热吗？</h3></div><div className="menu-choices"><button className={toasted?'picked':''} onClick={()=>setToasted(true)}>Yes, toasted</button><button className={!toasted?'picked':''} onClick={()=>setToasted(false)}>No, thank you</button></div></section>
      <div className="menu-preview"><span className="micro">MY FULL ORDER · 我的完整点餐</span><p>{buildOrder()}</p><div className="menu-actions"><button className="audio-button" onClick={()=>say(buildOrder())}><Volume2 size={18}/> Listen to my full order</button><button className="next-main" onClick={()=>{setVegetables([]);setSauces([]);setExtras([]);setDeal('Just the sandwich');setBread('Italian bread');setSize('six-inch');setFilling('chicken');setToasted(true);setDrink('bottled water');setSide('cookie');setWhere('to take away');}}><RefreshCw size={17}/> Reset order</button></div></div>
    </div>
    <div className="note-strip"><Heart size={20}/><div><b>Meal deal practice · 套餐对话</b><p>Staff: “Would you like to make that a meal?”</p><p>You: “Yes, please. Does it come with a drink and a cookie?”</p><p>Staff: “Which drink would you like?”</p><p>You: “A green tea, please. Is there an extra charge?”</p><small>尝试问：套餐包括什么？可以换饮料吗？需要补差价吗？</small></div></div>
    <div className="menu-source">Singapore menu references: <a href="https://www.subway.com/en-sg/menunutrition/menu/breadsandtoppings" target="_blank" rel="noreferrer">Breads & toppings</a> · <a href="https://subwayisfresh.com.sg/subway-signatures/" target="_blank" rel="noreferrer">Signature ingredients</a> · <a href="https://subwayisfresh.com.sg/everyday-value-meal/" target="_blank" rel="noreferrer">Everyday Value Meal</a></div>
  </>;
 }
 if(page==='words')return <>
  <div className="page-heading"><div><span className="micro">ACTIVITY 02 · NOUN VOCABULARY</span><h2>{words.length} Subway menu words</h2><p>Say each word before listening. Start with five words from the new sauces, toppings, meals or drinks.</p><small>看图片说单词，再点击喇叭确认发音。</small></div><span className="big-icon">🥬</span></div>
  <div className="word-tools"><div className="search-wrap"><Search size={18}/><input aria-label="Search sandwich words" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search words · 查找词汇"/></div><div className="category-wrap">{categories.map(c=><button key={c} className={cat===c?'selected':''} onClick={()=>setCat(c)}>{c}</button>)}</div></div>
  <div className="word-count">{wordsShown.length} nouns · {wordsShown.length} 个词汇</div>
  <div className="vocab-grid">{wordsShown.map(w=><article key={w[0]} className="vocab-card"><div className="vocab-photo"><span className="menu-vocab-icon">{categoryIcon[w[2]]}</span>{w[3]&&<img src={'https://images.pexels.com/photos/'+w[3]+'/pexels-photo-'+w[3]+'.jpeg?auto=compress&cs=tinysrgb&w=600'} alt={'Photo of '+w[0]} loading="lazy" onError={e=>{e.currentTarget.style.display='none';}}/>}</div><div className="vocab-name"><h3>{w[0]}</h3><span>{w[1]}</span></div><button className="vocab-play" aria-label={'Hear '+w[0]} onClick={()=>say(w[0])}><Volume2 size={18}/></button><button className="vocab-sentence" onClick={()=>setExpanded(expanded===w[0]?'':w[0])}>Example sentence · 例句 <ChevronRight size={15}/></button>{expanded===w[0]&&<div className="vocab-example"><span>Could I have {w[0]}, please?</span><button onClick={()=>say('Could I have '+w[0]+', please?')}><Volume2 size={17}/></button></div>}</article>)}</div>
 </>;
 if(page==='listening'){
  const q=listen[li];
  return <><div className="page-heading"><div><span className="micro">ACTIVITY 03 · LISTENING</span><h2>What did the staff ask?</h2><p>Play the spoken sentence before choosing the answer.</p><small>先听，再作答。</small></div><span className="big-icon">🎧</span></div>
  {q?<div className="quiz-box"><div className="quiz-meta"><span>QUESTION {li+1}/{listen.length}</span><span>{ls} correct</span></div><div className="bar"><div style={{width:100*li/listen.length+'%'}}/></div><div className="listen-tile"><span className="sound-halo"><button aria-label="Hear staff" onClick={()=>say(q[0] as string)}><Volume2 size={31}/></button></span><h3>Listen to the staff</h3><p>点击播放，可重复听</p></div><div className="quiz-question"><h3>{q[1]}</h3><p>{q[2]}</p></div><div className="listen-options">{(q[3] as string[]).map((opt,i)=><button key={opt} disabled={lc!==null} className={lc!==null&&i===q[4]?'right-answer':lc===i?'wrong-answer':''} onClick={()=>{setLc(i);if(i===q[4])setLs(n=>n+1);}}><span>{String.fromCharCode(65+i)}</span>{opt}{lc!==null&&i===q[4]&&<CheckCircle2 size={19}/>}</button>)}</div>{lc!==null&&<div className="quiz-feedback"><b>{lc===q[4]?'✅ Correct!':'💡 Good try!'}</b><p>{q[0]}</p><small>{q[5]}</small><button className="inline-speaker" onClick={()=>say(q[0] as string)}><Volume2 size={16}/> Hear again</button></div>}<button className="next-main" disabled={lc===null} onClick={()=>{setLi(n=>n+1);setLc(null);}}>Next <ArrowRight size={17}/></button></div>:<div className="result-panel"><span>🎉</span><h2>Listening complete!</h2><strong>{ls}/{listen.length}</strong><div><button className="next-main" onClick={()=>{setLi(0);setLc(null);setLs(0);}}><RefreshCw size={17}/> Again</button></div></div>}</>;
 }
 if(page==='sentences'||page==='extra'){
  const isExtra=page==='extra',data=isExtra?bonus:blanks,index=isExtra?ei:bi,choice=isExtra?ec:bc,score=isExtra?es:bs;
  const ids=isExtra?order:blanks.map((_,i)=>i);
  const q=data[ids[index]];
  const choose=(val:string)=>{if(choice!==null)return;if(isExtra){setEc(val);if(val===q[2])setEs(n=>n+1);}else{setBc(val);if(val===q[2])setBs(n=>n+1);}};
  return <><div className="page-heading"><div><span className="micro">{isExtra?'BONUS GAME · NEW SITUATIONS':'ROLE-PLAY BLANKS'}</span><h2>{isExtra?'Complete the Sentence!':'Choose the missing word'}</h2><p>{isExtra?'More ordering sentences about sauces, toppings, add-ons and meal deals.':'Five sentences from the role-play.'}</p><small>{isExtra?'课外延伸的八道情景句子。':'原对话的五道句子练习。'}</small></div><span className="big-icon">{isExtra?'🎯':'✏️'}</span></div>
  {q?<div className="quiz-box">{isExtra&&<div className="bonus-head"><span className="micro">EXTRA SENTENCES</span><button onClick={()=>{setOrder(shuffle(bonus.map((_,i)=>i)));setEi(0);setEc(null);setEs(0);}}><Shuffle size={16}/> Mix</button></div>}<div className="quiz-meta"><span>SENTENCE {index+1}/{ids.length}</span><span>{score} correct</span></div><div className="bar"><div style={{width:index/ids.length*100+'%'}}/></div><div className="sentence-board"><span className="micro">FILL IN THE BLANK</span><h3>{q[0]} <span className="gap-word">{choice||'________'}</span>{/^[.,?]/.test(q[1] as string)?'':' '}{q[1]}</h3><p>{q[3]}</p></div><div className={isExtra?'bonus-options':'blank-options'}>{(q[4] as string[]).map(opt=><button key={opt} disabled={choice!==null} className={choice!==null&&opt===q[2]?'right-answer':choice===opt?'wrong-answer':''} onClick={()=>choose(opt)}>{opt}{choice!==null&&opt===q[2]&&<CheckCircle2 size={18}/>}</button>)}</div>{choice!==null&&<div className="quiz-feedback"><b>{choice===q[2]?'✅ Well done!':'💡 Answer: '+q[2]}</b><p>{q[0]} {q[2]} {q[1]}</p><button className="inline-speaker" onClick={()=>say(q[0]+' '+q[2]+' '+q[1])}><Volume2 size={17}/> Listen & repeat</button></div>}<button className="next-main" disabled={choice===null} onClick={()=>{if(isExtra){setEi(n=>n+1);setEc(null);}else{setBi(n=>n+1);setBc(null);}}}>Next sentence <ArrowRight size={17}/></button></div>:<div className="result-panel"><span>⭐</span><h2>Well done!</h2><strong>{score}/{ids.length}</strong><div><button className="next-main" onClick={()=>{if(isExtra){setEi(0);setEc(null);setEs(0);}else{setBi(0);setBc(null);setBs(0);}}}><RefreshCw size={17}/> Play again</button></div></div>}</>;
 }
 if(page==='mixer')return <><div className="page-heading"><div><span className="micro">SURPRISE NOUN MIXER</span><h2>One question, many ingredients!</h2><p>Choose the English noun and say the whole request aloud.</p><small>认识名词并大声说完整句子。</small></div><span className="big-icon">🎲</span></div><div className="mixer-box"><div className="mixer-header"><span><Shuffle size={16}/> SURPRISE WORD</span><span><Star size={15}/> {ns} completed</span></div><div className="mixer-present"><span>WHAT IS THIS IN ENGLISH?</span><h3>{noun.pick[1]}</h3><p>选择正确的英语名词</p></div><div className="match-options">{noun.options.map(w=><button key={w[0]} disabled={nc!==null} className={nc!==null&&w[0]===noun.pick[0]?'right-answer':nc===w[0]?'wrong-answer':''} onClick={()=>setNc(w[0])}>{w[0]}{nc!==null&&w[0]===noun.pick[0]&&<CheckCircle2 size={18}/>}</button>)}</div>{nc!==null&&<div className="mixer-sentence"><span className="micro">SAY IT OUT LOUD</span><h3>Could I have <mark>{noun.pick[0]}</mark>, please?</h3><p>请给我……，谢谢。</p><div className="mixer-actions"><button className="audio-button" onClick={()=>say('Could I have '+noun.pick[0]+', please?')}><Volume2 size={18}/> Listen</button><button className="next-main" disabled={nc!==noun.pick[0]} onClick={()=>{setNs(n=>n+1);swap();}}><Mic2 size={18}/> I said it!</button></div></div>}<button className="refresh-noun" onClick={swap}><Shuffle size={17}/> Another word</button></div></>;
 return <><div className="page-heading"><div><span className="micro">LESSON 03 · HOMEWORK</span><h2>Small daily practice</h2><p>Five tasks to build confident speaking.</p><small>每天练10-15分钟，慢慢建立信心。</small></div><span className="big-icon">✅</span></div><div className="homework-card"><div className="hw-title"><div><h3>My checklist</h3><p>完成一项就打勾。</p></div><b>{checks.filter(Boolean).length}/5</b></div><div className="bar"><div style={{width:20*checks.filter(Boolean).length+'%'}}/></div>{tasks.map((t,i)=><div key={t[0]} className="hw-line"><button className={'hw-check '+(checks[i]?'checked':'')} aria-pressed={checks[i]} aria-label={'Mark '+t[0]} onClick={()=>setChecks(prev=>prev.map((v,j)=>i===j?!v:v))}>{checks[i]&&<Check size={18}/>}</button><span className="hw-emoji">🥪</span><div><b>{t[0]}</b><small>{t[1]}</small></div><button className="hw-go" onClick={()=>go(t[2])}>Practise <ArrowRight size={15}/></button></div>)}{checks.every(Boolean)&&<div className="homework-success">🎉 All done! 全部完成了！</div>}<button className="restart-hw" onClick={()=>setChecks([false,false,false,false,false])}><RefreshCw size={16}/> New practice day</button></div><div className="note-strip"><Mic2 size={20}/><div><b>Voice homework</b><p>Record a 30-second sandwich order without reading the script.</p><small>录一段30秒的点餐内容，不要照稿读。</small></div></div></>;
}
