import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Heart, Headphones, Mic2, RefreshCw, Search, Shuffle, Sparkles, Volume2 } from 'lucide-react';
import { restaurantMenus, type RestaurantDish } from './restaurantLessonData';
import './LessonFour.css';

type Page = 'home' | 'dialogue' | 'words' | 'menu' | 'listening' | 'sentences' | 'extra' | 'mixer' | 'homework';
type Props = { page: Page; go: (page: Page) => void; say: (words: string) => void };
type Line = { who: 'Staff' | 'Customer'; en: string; cn: string };
const ln = (who: 'Staff' | 'Customer', en: string, cn: string): Line => ({ who, en, cn });

const roleplays: Record<string, Line[]> = {
  french: [
    ln('Staff','Good evening. Do you have a reservation?','晚上好，请问有预约吗？'),
    ln('Customer','Yes, a table for two at seven o’clock.','有，七点预约两位。'),
    ln('Staff','Would you prefer inside or outside?','想坐室内还是室外？'),
    ln('Customer','Inside, please. Could we have a quieter table?','室内，谢谢。可以坐安静一点吗？'),
    ln('Staff','Would you like the set menu or à la carte?','想吃套餐还是单点？'),
    ln('Customer','Could you explain what comes with the set menu?','可以介绍一下套餐包括什么吗？'),
    ln('Staff','One starter, one main and one dessert.','一道前菜、一道主菜和一道甜品。'),
    ln('Customer','I’ll have the French onion soup, duck confit and crème brûlée.','我要法式洋葱汤、油封鸭腿和焦糖布蕾。'),
    ln('Staff','Would you like any drinks?','要喝点什么吗？'),
    ln('Customer','Sparkling water, please. Does the duck contain any nuts?','气泡水，谢谢。鸭腿有坚果吗？'),
    ln('Staff','I’ll check with the kitchen for you.','我帮您向厨房确认。'),
    ln('Customer','Thank you. Could you serve the dessert after the main course?','谢谢。请主菜吃完再上甜品好吗？'),
    ln('Staff','Of course. How was your meal?','当然。饭菜怎么样？'),
    ln('Customer','Very good, thank you. Could we have the bill, please?','很好吃。可以结账了吗？'),
    ln('Staff','Certainly. You can pay by card at the table.','当然。可以在桌边刷卡。'),
    ln('Customer','Thank you for your help.','谢谢您的帮助。')
  ],
  italian: [
    ln('Staff','Hello, table for how many?','您好，几位？'),
    ln('Customer','Two, please. We don’t have a reservation.','两位，谢谢。我们没有预约。'),
    ln('Staff','We have a table. Please follow me.','有位置，请跟我来。'),
    ln('Customer','Could we have two menus, please?','可以给我们两份菜单吗？'),
    ln('Staff','Would you like to start with an appetiser?','想先点前菜吗？'),
    ln('Customer','One bruschetta to share, please.','要一份番茄烤面包一起分享。'),
    ln('Staff','And for your mains?','主菜想吃什么？'),
    ln('Customer','I’ll have the carbonara. My husband will have the mushroom risotto.','我要奶油蛋培根意面，我丈夫要蘑菇烩饭。'),
    ln('Staff','Would you like extra Parmesan cheese?','要多加帕尔马干酪吗？'),
    ln('Customer','Yes, please. Could you put the cheese on the side?','要，谢谢。可以把芝士另外放吗？'),
    ln('Staff','Anything else?','还需要什么吗？'),
    ln('Customer','Does the carbonara contain any nuts? Could you check?','这份意面含坚果吗？可以帮忙确认吗？'),
    ln('Staff','I’ll check with the kitchen.','我去问厨房。'),
    ln('Customer','Thank you. Could we have a tiramisu to share after dinner?','谢谢。餐后想点一份提拉米苏分享。'),
    ln('Staff','Of course.','好的。'),
    ln('Customer','Could we pay by card, please?','可以刷卡结账吗？')
  ],
  spanish: [
    ln('Staff','Good evening! How many people?','晚上好，几位？'),
    ln('Customer','Two. Is there a table available?','两位。有位置吗？'),
    ln('Staff','Yes. Please follow me.','有，请跟我来。'),
    ln('Customer','Thanks. Is the paella big enough for two people?','谢谢。西班牙烩饭够两人吃吗？'),
    ln('Staff','Our paella is designed for sharing.','我们的烩饭适合分享。'),
    ln('Customer','Great. What tapas would you recommend?','很好。您推荐什么西班牙小吃？'),
    ln('Staff','The garlic prawns and patatas bravas are popular.','蒜香虾和辣味炸土豆很受欢迎。'),
    ln('Customer','One of each, please. Could you make the potatoes less spicy?','各一份。炸土豆可以少辣吗？'),
    ln('Staff','We can put the spicy sauce on the side.','可以把辣酱另外放。'),
    ln('Customer','One seafood paella for two as well, please.','再来一份两人分享的海鲜烩饭。'),
    ln('Staff','The paella takes about 30 minutes to prepare.','烩饭需要约30分钟准备。'),
    ln('Customer','That’s fine. Could you serve the tapas first?','没问题。可以先上小吃吗？'),
    ln('Staff','Of course. Do you need extra plates?','当然。需要多几个盘子吗？'),
    ln('Customer','Yes, two extra plates, please.','要两个额外的盘子，谢谢。'),
    ln('Customer','Excuse me, could we have the bill, please?','不好意思，可以给账单吗？'),
    ln('Staff','Certainly. One bill or separate bills?','一张账单还是分开？'),
    ln('Customer','One bill, please.','一张账单，谢谢。')
  ],
  grill: [
    ln('Staff','Good evening. Do you have a reservation?','晚上好，请问有预约吗？'),
    ln('Customer','Yes, a table for two at seven thirty.','有，七点半预约两位。'),
    ln('Staff','Welcome. Please follow me.','欢迎，请跟我来。'),
    ln('Staff','Are you ready to order?','准备好点餐了吗？'),
    ln('Customer','I’d like the ribeye steak, please.','我要一份肉眼牛排。'),
    ln('Staff','How would you like it cooked?','要几分熟？'),
    ln('Customer','Medium, please. What sides come with it?','五分熟。请问配什么配菜？'),
    ln('Staff','You can choose two sides.','可以选两种配菜。'),
    ln('Customer','Mashed potatoes and corn, please.','我要土豆泥和玉米。'),
    ln('Staff','Would you like mushroom or black pepper sauce?','要蘑菇酱还是黑胡椒酱？'),
    ln('Customer','Mushroom sauce on the side, please.','蘑菇酱另外放，谢谢。'),
    ln('Customer','Is there a bigger steak cut? How much extra would it cost?','有更大块的吗？要多付多少钱？'),
    ln('Staff','We have a larger portion for an extra ten dollars.','大份另外加十元。'),
    ln('Customer','That’s fine. I’ll take the larger portion.','好的，我要大份。'),
    ln('Customer','Excuse me, could you check on our order? We’ve been waiting.','不好意思，能帮我们看看菜吗？我们等了一段时间。'),
    ln('Staff','I’m sorry. It will be about five more minutes.','不好意思，还要约五分钟。'),
    ln('Customer','Thank you. Could we have the bill after the meal?','谢谢。吃完后可以给我们账单吗？')
  ]
};

const phraseSets: Record<string, { en: string; cn: string }[]> = {
  'Arrival & seating · 进店入座': [
    { en:'Do you have a table for two?', cn:'请问有两个人的座位吗？' },
    { en:'We have a reservation for two at seven.', cn:'我们预约了七点两位。' },
    { en:'We don’t have a reservation.', cn:'我们没有预约。' },
    { en:'How long is the wait?', cn:'大概要等多久？' },
    { en:'Could we have a quieter table?', cn:'可以安排安静一点的位置吗？' },
    { en:'Could we sit inside, please?', cn:'我们可以坐室内吗？' }
  ],
  'Menu & ordering · 看菜单点餐': [
    { en:'Could we have a menu, please?', cn:'可以给我们菜单吗？' },
    { en:'What would you recommend?', cn:'您有什么推荐？' },
    { en:'I’ll have the duck confit, please.', cn:'我想要油封鸭腿。' },
    { en:'Could you explain what comes with the set menu?', cn:'可以介绍套餐包含什么吗？' },
    { en:'Is this dish enough for two people?', cn:'这份够两个人吃吗？' },
    { en:'Could we have one appetiser to share?', cn:'我们想要一份前菜一起分享。' }
  ],
  'Preferences & information · 口味与询问': [
    { en:'How spicy is this dish?', cn:'这道菜有多辣？' },
    { en:'Does this dish contain nuts?', cn:'这道菜有坚果吗？' },
    { en:'Could you check with the kitchen, please?', cn:'能帮我向厨房确认吗？' },
    { en:'Could you put the sauce on the side?', cn:'可以把酱料另外放吗？' },
    { en:'Could I have a larger portion?', cn:'可以要大份的吗？' },
    { en:'How much extra would it cost?', cn:'需要多付多少钱？' },
    { en:'Medium, please. What sides come with it?', cn:'五分熟，谢谢。有什么配菜？' }
  ],
  'Asking for help · 请求服务': [
    { en:'Excuse me, could we have some water?', cn:'不好意思，可以给我们一点水吗？' },
    { en:'Could we have two extra plates, please?', cn:'可以多给两个盘子吗？' },
    { en:'Could you serve the appetisers first?', cn:'可以先上前菜吗？' },
    { en:'Could you check on our order? We’ve been waiting.', cn:'我们等了一阵子，可以帮忙看一下上菜进度吗？' },
    { en:'Sorry, I think we received the wrong dish.', cn:'不好意思，好像上错菜了。' },
    { en:'Could you repeat that more slowly?', cn:'可以慢一点再说一次吗？' }
  ],
  'Bill & payment · 结账付款': [
    { en:'Could we have the bill, please?', cn:'可以给我们账单吗？' },
    { en:'Could we pay by card?', cn:'可以刷卡吗？' },
    { en:'One bill, please.', cn:'一张账单，谢谢。' },
    { en:'Could we split the bill?', cn:'可以分开结账吗？' },
    { en:'Could you check this item on the bill?', cn:'可以帮我确认账单里的这项费用吗？' },
    { en:'Could I have a receipt, please?', cn:'可以给我收据吗？' }
  ]
};

const listening = [
  { spoken:'Do you have a reservation?', question:'What is the host asking?', cn:'接待员在问什么？', options:['Whether you booked a table','Whether you want dessert','Whether you need a receipt'], answer:0 },
  { spoken:'Would you prefer indoors or on the terrace?', question:'What choice are you being offered?', cn:'对方让你选择什么？', options:['A main course','Where to sit','How to pay'], answer:1 },
  { spoken:'Would you like the set menu or à la carte?', question:'What is the waiter asking?', cn:'服务员在问什么？', options:['A large or small drink','Hot or cold','Set menu or individual dishes'], answer:2 },
  { spoken:'Is anyone in your party allergic to nuts?', question:'What information is needed?', cn:'服务员想确认什么？', options:['Whether anyone has a nut allergy','Whether you want extra sauce','Whether you prefer a window seat'], answer:0 },
  { spoken:'The seafood paella is meant for sharing.', question:'What does this mean?', cn:'这句话是什么意思？', options:['The dish is sold out','The dish can be shared','It must be ordered twice'], answer:1 },
  { spoken:'Would you like your steak rare, medium or well done?', question:'What must you choose?', cn:'你需要选择什么？', options:['A sauce','A drink','How cooked the steak is'], answer:2 },
  { spoken:'The sauce comes on the side.', question:'How will the sauce be served?', cn:'酱料会怎么上？', options:['In a separate container','Mixed into the food','Only with dessert'], answer:0 },
  { spoken:'We’re sorry, that dish has sold out.', question:'What happened?', cn:'发生了什么？', options:['Food is delayed','That dish is unavailable','Your table is not ready'], answer:1 },
  { spoken:'Would you like some extra plates for sharing?', question:'What is the offer?', cn:'服务员提供什么？', options:['Extra drinks','A bigger table','More plates'], answer:2 },
  { spoken:'Your food will take another fifteen minutes.', question:'What is the waiter telling you?', cn:'服务员在解释什么？', options:['The food needs more time','The bill has been paid','The restaurant closes soon'], answer:0 },
  { spoken:'Would you like to split the bill?', question:'What payment choice is offered?', cn:'结账时的选择是什么？', options:['Pay cash only','Pay separately','Pay tomorrow'], answer:1 },
  { spoken:'There is an additional charge for the larger portion.', question:'What should you understand?', cn:'大份需要注意什么？', options:['It is free','It is unavailable','It costs extra'], answer:2 }
];

const blanks = [
  { before:'Could we have a table for', after:', please?', answer:'two', cn:'请问有两个人的座位吗？', options:['two','half','medium','side'] },
  { before:'Could we have a', after:'table?', answer:'quieter', cn:'可以安排比较安静的位置吗？', options:['quieter','spicy','separate','grilled'] },
  { before:'I’ll have the duck', after:', please.', answer:'confit', cn:'我要油封鸭腿。', options:['confit','bill','receipt','portion'] },
  { before:'Is this portion big enough for', after:'?', answer:'two', cn:'这份够两个人吃吗？', options:['two','rare','inside','card'] },
  { before:'Could you put the sauce on the', after:'?', answer:'side', cn:'可以把酱料另外放吗？', options:['side','starter','dessert','bill'] },
  { before:'I would like my steak', after:', please.', answer:'medium', cn:'牛排我要五分熟。', options:['medium','sparkling','inside','separate'] },
  { before:'Could you check with the', after:'?', answer:'kitchen', cn:'可以帮忙向厨房确认吗？', options:['kitchen','receipt','side','menu'] },
  { before:'We would like one appetiser to', after:'.', answer:'share', cn:'我们想要一份前菜分享。', options:['share','split','pay','wait'] },
  { before:'Could you check on our', after:'?', answer:'order', cn:'可以帮我们查一下上菜进度吗？', options:['order','card','table','receipt'] },
  { before:'Could we have the', after:', please?', answer:'bill', cn:'可以给我们账单吗？', options:['bill','kitchen','reservation','spice'] }
];

const surprises = [
  { name:'No reservation · 没预约', staff:'Sorry, we’re fully booked. Would you like to wait twenty minutes?', cn:'餐厅满座，要等二十分钟。', model:'How long is the wait exactly? May we leave our phone number?' },
  { name:'Outside seating · 室外座位', staff:'We only have an outdoor table. Is that alright?', cn:'只有室外座位。', model:'Would it be possible to wait for an indoor table, please?' },
  { name:'Set menu · 套餐', staff:'The set menu includes a starter, a main and a dessert.', cn:'套餐含前菜、主菜和甜品。', model:'Thank you. Can I choose any main course, or are there restrictions?' },
  { name:'Sold-out dish · 菜品售完', staff:'Sorry, the duck confit is sold out tonight.', cn:'油封鸭腿卖完了。', model:'Oh, I see. What would you recommend instead?' },
  { name:'Food allergy · 过敏询问', staff:'I’m not sure whether this contains nuts.', cn:'服务员不确定有没有坚果。', model:'Could you check with the kitchen before I order, please?' },
  { name:'Sharing tapas · 分享小吃', staff:'That portion is quite small. Would you like to order two?', cn:'这份很小，是否点两份？', model:'Is one portion enough to share between two people?' },
  { name:'Long preparation · 准备时间较长', staff:'The paella will take another thirty minutes to prepare.', cn:'海鲜烩饭需要多等三十分钟。', model:'That’s fine. Could you serve our appetisers first?' },
  { name:'Steak doneness · 牛排熟度', staff:'Would you like your steak medium rare or medium well?', cn:'牛排要三分熟还是七分熟？', model:'Medium, please. Could you confirm it will still be pink inside?' },
  { name:'Extra charge · 额外收费', staff:'A larger steak costs twelve dollars more.', cn:'更大份牛排另加十二元。', model:'Thank you. I’ll keep the regular portion, please.' },
  { name:'Wrong dish · 上错菜', staff:'Here is your chicken pasta.', cn:'服务员拿来鸡肉意面，但你点的是蘑菇烩饭。', model:'Excuse me, I ordered the mushroom risotto, not chicken pasta. Could you check, please?' },
  { name:'Long wait · 等太久', staff:'I’m sorry your order hasn’t arrived yet.', cn:'你点的菜还没有上。', model:'Could you check how much longer it will take, please?' },
  { name:'Missing cutlery · 没有餐具', staff:'Is there anything else I can get you?', cn:'你需要叉子和两只小盘子。', model:'Could we have two small plates and an extra fork, please?' },
  { name:'One or two bills · 分开结账', staff:'Would you like one bill or separate bills?', cn:'服务员问要一张账单还是分开。', model:'One bill, please. We’ll pay together.' },
  { name:'Incorrect bill · 账单有误', staff:'Here is your bill.', cn:'账单里有一道你没有点的菜。', model:'Excuse me, I don’t think we ordered this dish. Could you check the bill?' },
  { name:'Payment issue · 付款失败', staff:'I’m sorry, your card didn’t go through.', cn:'银行卡付款失败。', model:'Could I try another card, please?' },
  { name:'Staff speaks too fast · 说话太快', staff:'Areyoureadytoorderandwouldyouliketostartwithsomethingtodrink?', cn:'服务员说得太快。', model:'Sorry, could you repeat that a little more slowly, please?' }
];

const missions = [
  { cuisine:'French', mission:'你与丈夫有预约，想要安静的位置。你们想点法式洋葱汤、油封鸭腿和焦糖布蕾，但先问套餐包括什么。最后刷卡。', staff:['Good evening. Do you have a reservation?','Would you prefer the set menu or à la carte?','Would you like to pay by card?'], model:['We have a table for two at seven. Could we have a quieter table?','What comes with the set menu? We’d like French onion soup, duck confit and crème brûlée.','Yes, by card, please.'] },
  { cuisine:'Italian', mission:'你没有预约，要两人座。点一份番茄烤面包分享、意大利面和蘑菇烩饭。请把芝士另外放，并问有没有坚果。', staff:['Hello, table for how many?','Are you ready to order?','Would you like extra Parmesan cheese?'], model:['Two, please. We don’t have a reservation.','One bruschetta to share, carbonara and mushroom risotto, please.','Could you put the cheese on the side? Could you check if the pasta contains nuts?'] },
  { cuisine:'Spanish', mission:'你们两个人想分享海鲜烩饭及两份西班牙小吃。问够不够两个人、准备时间，要求前菜先上。', staff:['How many people?','Would you like some tapas?','The paella will take thirty minutes. Is that alright?'], model:['A table for two, please.','Is the seafood paella enough for two? We’d like two tapas to share.','Yes, that’s fine. Could you serve the tapas first?'] },
  { cuisine:'Western Grill', mission:'点肉眼牛排五分熟，配土豆泥与玉米，蘑菇酱另外放。问能否要更大份、多少钱。最后索取账单。', staff:['Are you ready to order?','How would you like your steak cooked?','Would you like a larger cut? It costs extra.'], model:['I’d like the ribeye steak with mashed potatoes and corn, please.','Medium, please. Mushroom sauce on the side.','How much extra is the larger portion? Could we have the bill after our meal?'] },
  { cuisine:'Japanese', mission:'你和丈夫要一份寿司、一份照烧鸡饭和一份热茶。询问一份寿司能否两个人分享。', staff:['Table for two?','What would you like to order?','Anything else to drink?'], model:['Yes, two, please.','A sushi plate and chicken teriyaki rice, please. Is the sushi enough to share?','Hot green tea, please.'] },
  { cuisine:'Korean', mission:'你想点石锅拌饭、泡菜汤和煎饼。问其中哪道菜辣，想要两只额外小碟。', staff:['Are you ready to order?','Do you like spicy food?','Anything else?'], model:['Bibimbap, kimchi stew and one pancake, please.','Which dishes are spicy? Could you make the stew less spicy?','Could we have two extra plates, please?'] },
  { cuisine:'Thai', mission:'你要一份冬阴功汤和炒河粉，但不能吃太辣。询问有没有其他不辣的菜，以及有没有牛肉成分。', staff:['What would you like?','Our tom yum is quite spicy. Is that okay?','Is there anything else you need?'], model:['Tom yum soup and pad Thai, please.','Could you make it less spicy? Does it contain beef?','Can you recommend something mild instead?'] },
  { cuisine:'Vietnamese', mission:'你要两碗越南河粉和一份春卷，问哪种河粉不辣。想要一杯冰咖啡，饭后刷卡结账。', staff:['Welcome. What can I get you?','Would you like beef or chicken pho?','How would you like to pay?'], model:['Two bowls of pho and one order of spring rolls, please.','Which one is not spicy? I’d also like an iced coffee.','By card, please.'] }
];

const tasks: { title: string; cn: string; page: Page }[] = [
  { title:'Read one priority-cuisine dialogue aloud', cn:'朗读一段法式、意式、西班牙或西式扒房对话', page:'dialogue' },
  { title:'Practise five useful restaurant phrases', cn:'练习五个餐厅实用句型', page:'words' },
  { title:'Order two dishes from a mock menu', cn:'从菜单里点两道菜', page:'menu' },
  { title:'Answer five listening questions', cn:'完成五道听力题', page:'listening' },
  { title:'Handle two unexpected staff questions', cn:'练习两道意外情况', page:'extra' }
];

const shuffleIndex = (old: number, count: number) => (old + 1 + Math.floor(Math.random() * (count - 1))) % count;
const money = (value: number) => 'S$' + value.toFixed(2);
const fullSentence = (before: string, word: string, after: string) => before + ' ' + word + (/^[,.!?]/.test(after) ? '' : ' ') + after;

export default function LessonFour({ page, go, say }: Props) {
  const [cuisine, setCuisine] = useState('french');
  const [line, setLine] = useState(0);
  const [showChinese, setShowChinese] = useState(true);
  const [phraseGroup, setPhraseGroup] = useState(Object.keys(phraseSets)[0]);
  const [menuCourse, setMenuCourse] = useState('All');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<RestaurantDish[]>([]);
  const [listenIndex, setListenIndex] = useState(0);
  const [listenChoice, setListenChoice] = useState<number | null>(null);
  const [listenScore, setListenScore] = useState(0);
  const [blankIndex, setBlankIndex] = useState(0);
  const [blankChoice, setBlankChoice] = useState<string | null>(null);
  const [blankScore, setBlankScore] = useState(0);
  const [surpriseIndex, setSurpriseIndex] = useState(0);
  const [showSurpriseAnswer, setShowSurpriseAnswer] = useState(false);
  const [missionIndex, setMissionIndex] = useState(0);
  const [missionStep, setMissionStep] = useState(0);
  const [showMissionModel, setShowMissionModel] = useState(false);
  const [checks, setChecks] = useState<boolean[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('english-hub-lesson4-homework') || 'null');
      return Array.isArray(saved) && saved.length === 5 ? saved.map(Boolean) : [false, false, false, false, false];
    } catch {
      return [false, false, false, false, false];
    }
  });
  useEffect(() => {
    try { localStorage.setItem('english-hub-lesson4-homework', JSON.stringify(checks)); } catch { /* browser storage optional */ }
  }, [checks]);
  const activeMenu = restaurantMenus.find(x => x.id === cuisine) || restaurantMenus[0];
  const activeDialogue = roleplays[cuisine] || roleplays.french;
  const activeLine = activeDialogue[line] || activeDialogue[0];
  const wordGroups = Object.keys(phraseSets);
  const courses = ['All', 'Starters', 'Mains', 'Sides', 'Desserts', 'Drinks'];
  const visibleDishes = activeMenu.dishes.filter(d => (menuCourse === 'All' || d.course === menuCourse)
    && (d.name.toLowerCase().includes(search.toLowerCase().trim()) || d.cn.includes(search.trim())));
  const orderSentence = cart.length ? 'Hello, we would like ' + cart.map(d => d.name).join(', ') + ', please. Are these enough for two people?' : '';
  const selectCuisine = (value: string) => {
    setCuisine(value); setLine(0); setMenuCourse('All'); setSearch(''); setCart([]);
  };
  const currentListen = listening[listenIndex];
  const currentBlank = blanks[blankIndex];
  const surprise = surprises[surpriseIndex];
  const mission = missions[missionIndex];

  const selection = <div className="r4-cuisine-tabs">{restaurantMenus.map(m => (
    <button key={m.id} className={cuisine === m.id ? 'r4-selected' : ''} onClick={() => selectCuisine(m.id)} aria-pressed={cuisine === m.id}>
      <span>{m.emoji}</span><b>{m.label}</b><small>{m.chinese}{m.priority ? ' · ★' : ''}</small>
    </button>
  ))}</div>;

  if (page === 'home') return <>
    <div className="page-heading">
      <div><span className="micro">LESSON 04 · RESTAURANT ENGLISH · 已解锁</span>
        <h2>Let's eat out!</h2>
        <p>Learn the entire restaurant journey: arriving, getting seated, reading a menu, ordering, asking for help and paying.</p>
        <small>从进入餐厅、安排座位、看菜单点餐，到询问、用餐和结账。</small>
      </div><span className="big-icon">🍽️</span>
    </div>
    <div className="r4-priority"><b>FOCUS FIRST · 先学四种餐厅</b><span>🥖 French　🍝 Italian　🥘 Spanish　🥩 Western Grill</span>
      <small>Extra practice: Japanese · Korean · Thai · Vietnamese</small></div>
    <div className="r4-home-grid">{[
      {page:'dialogue' as Page, icon:'🗣️',title:'Four complete restaurant role-plays',desc:'法式、意式、西班牙及西式扒房完整对话'},
      {page:'words' as Page,icon:'💬',title:'Useful sentence bank',desc:'到店、点餐、提问、求助、付款'},
      {page:'menu' as Page,icon:'📖',title:'Eight bilingual mock menus',desc:'八种料理 · 真实常见菜名 · 练习点餐'},
      {page:'listening' as Page,icon:'🎧',title:'12 staff listening questions',desc:'听懂服务员问题'},
      {page:'sentences' as Page,icon:'✏️',title:'Build complete sentences',desc:'十道实用句子填空'},
      {page:'extra' as Page,icon:'🎯',title:'16 surprise situations',desc:'缺货、错单、等候、付款等'},
      {page:'mixer' as Page,icon:'🎲',title:'Full restaurant challenge',desc:'八种随机任务 · 从入座到结账'}
    ].map((item,i) => (
      <button key={item.page} onClick={() => go(item.page)}>
        <span className="r4-home-icon">{item.icon}</span><span><small>ACTIVITY {String(i+1).padStart(2,'0')}</small><b>{item.title}</b><small>{item.desc}</small></span><ArrowRight size={19}/>
      </button>
    ))}</div>
    <div className="note-strip"><Heart size={20}/><div><b>The goal is independent speaking.</b>
      <p>“Do you have a table for two?” → “What would you recommend?” → “Could we have the bill, please?”</p>
      <small>先熟悉对话，再让老师提出没有写在课本里的问题。</small></div></div>
  </>;

  if (page === 'dialogue') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 01 · BILINGUAL ROLE-PLAY</span><h2>At the restaurant</h2>
      <p>Choose a restaurant, then listen and repeat each line. You are the customer.</p><small>选一种餐厅，点击任意一句话听发音。</small></div><span className="big-icon">🗣️</span></div>
    <div className="r4-primary-cuisines">{restaurantMenus.filter(m => m.priority).map(m => (
      <button key={m.id} className={cuisine===m.id?'r4-selected':''} onClick={() => selectCuisine(m.id)}>{m.emoji} {m.label}</button>
    ))}</div>
    <div className="toolbar"><span className="toolbar-caption">SHOW CHINESE · 中文提示</span>
      <button role="switch" aria-checked={showChinese} className={'toggle ' + (showChinese ? 'enabled' : '')} onClick={() => setShowChinese(v=>!v)}><span/></button></div>
    <div className="script-feature"><div className="script-count"><span>LINE {line+1} OF {activeDialogue.length}</span><span>{activeLine.who === 'Customer' ? 'CUSTOMER · 顾客' : 'STAFF · 店员'}</span></div>
      <span className="role-label">{activeLine.who}</span><h3>{activeLine.en}</h3>{showChinese && <p>{activeLine.cn}</p>}
      <button className="audio-button" onClick={() => say(activeLine.en)}><Volume2 size={18}/> Listen to this line</button>
    </div>
    <div className="dialog-controls"><button disabled={line===0} onClick={()=>setLine(n=>n-1)}><ArrowLeft size={16}/> Previous</button><span>{line+1}/{activeDialogue.length}</span>
      <button onClick={()=>setLine(n=>(n+1)%activeDialogue.length)}>Next line <ArrowRight size={16}/></button></div>
    <div className="full-script"><div className="section-mini-head"><h3>Full conversation · 完整对话</h3></div>
      {activeDialogue.map((l,i)=><button key={i} className={line===i?'current-line':''} onClick={()=>{setLine(i);say(l.en);}}>
        <span className={'speaker '+(l.who==='Customer'?'customer':'staff')}>{l.who==='Customer'?'YOU':'STAFF'}</span>
        <span>{l.en}{showChinese&&<small>{l.cn}</small>}</span><Volume2 size={16}/>
      </button>)}</div>
    <div className="note-strip"><Mic2 size={20}/><div><b>Round 2: Close the script.</b><p>Let your teacher change the dish, seating request, portion size or payment method.</p><small>第二轮不看稿子，老师会改变问题。</small></div></div>
  </>;

  if (page === 'words') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 02 · SENTENCE BANK</span><h2>Useful restaurant phrases</h2>
      <p>Learn full sentences you can use in almost any restaurant.</p><small>优先学习完整句子，马上可以在餐厅使用。</small></div><span className="big-icon">💬</span></div>
    <div className="r4-category">{wordGroups.map(cat=><button key={cat} className={cat===phraseGroup?'r4-selected':''} onClick={()=>setPhraseGroup(cat)}>{cat}</button>)}</div>
    <div className="r4-phrases">{phraseSets[phraseGroup].map((p,i)=><article key={i} className="r4-phrase">
      <div><b>{p.en}</b><small>{p.cn}</small></div><button aria-label={'Hear '+p.en} onClick={()=>say(p.en)}><Volume2 size={20}/></button>
    </article>)}</div>
    <div className="note-strip"><Sparkles size={19}/><div><b>One sentence, many dishes.</b><p>“I’ll have the <strong>duck confit</strong>” → “I’ll have the <strong>mushroom risotto</strong>.”</p><small>练习用不同菜名替换同一个句型。</small></div></div>
  </>;

  if (page === 'menu') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 03 · SINGAPORE MENU PRACTICE</span><h2>Eight restaurant menus</h2>
      <p>Choose a restaurant, browse dishes by course, and practise ordering two or three items aloud.</p>
      <small>八种料理、双语菜名、前菜/主菜/甜品/饮料，点击加入练习订单。</small></div><span className="big-icon">📖</span></div>
    <div className="r4-menu-notice"><b>Classroom sample menu · 练习菜单</b><span>Restaurants and S$ prices are fictional; these are not real-time restaurant prices or availability.</span></div>
    {selection}
    <div className="r4-menu-heading"><div><span className="micro">{activeMenu.priority?'PRIORITY CUISINE · 重点餐厅':'EXTRA CUISINE · 补充练习'}</span>
      <h3>{activeMenu.restaurant}</h3><p>{activeMenu.label} · {activeMenu.chinese} · {activeMenu.dishes.length} items</p></div><span>{activeMenu.emoji}</span></div>
    <div className="r4-menu-filter"><div className="r4-search"><Search size={17}/><input aria-label="Search menu" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Find a dish / 查找菜名"/></div>
      <div className="r4-course-filter">{courses.filter(c=>c==='All'||activeMenu.dishes.some(d=>d.course===c)).map(c=><button key={c} className={c===menuCourse?'r4-selected':''} onClick={()=>setMenuCourse(c)}>{c}</button>)}</div></div>
    {courses.filter(c=>c!=='All' && activeMenu.dishes.some(d=>d.course===c && visibleDishes.includes(d))).map(course=>(
      <section className="r4-menu-section" key={course}><h3>{course} <small>{course==='Starters'?'前菜':course==='Mains'?'主菜':course==='Desserts'?'甜品':course==='Drinks'?'饮料':'配菜'}</small></h3>
        <div className="r4-menu-items">{visibleDishes.filter(d=>d.course===course).map(d=><article key={d.name} className="r4-menu-item">
          <div><b>{d.name}</b><small>{d.cn}</small></div><span>{money(d.price)}</span>
          <button aria-label={'Say '+d.name} onClick={()=>say(d.name)}><Volume2 size={16}/></button>
          <button aria-label={'Add '+d.name+' to practice order'} disabled={cart.some(x=>x.name===d.name)} onClick={()=>setCart(p=>[...p,d])}>{cart.some(x=>x.name===d.name)?'✓':'+'}</button>
        </article>)}</div>
      </section>
    ))}
    {visibleDishes.length===0 && <div className="r4-menu-empty">No dishes match. Try another word. 没找到相关菜名。</div>}
    <div className="r4-cart"><div className="r4-cart-top"><div><b>My practice order · 我的点餐</b><small>{cart.length} dishes · total {money(cart.reduce((sum,d)=>sum+d.price,0))} (fictional)</small></div>
      <button onClick={()=>setCart([])} disabled={cart.length===0}>Clear</button></div>
      {cart.map((d,i)=><div key={i} className="r4-cart-row"><span>{d.name} · {money(d.price)}</span><button onClick={()=>setCart(p=>p.filter((_,j)=>i!==j))}>Remove</button></div>)}
      {cart.length===0 ? <p>Tap + beside dishes to build an order. 点击菜品右侧的加号。</p> : <div className="r4-cart-speech"><b>{orderSentence}</b><button className="audio-button" onClick={()=>say(orderSentence)}><Volume2 size={17}/> Hear my full order</button></div>}
    </div>
  </>;

  if (page === 'listening') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 04 · LISTEN TO THE WAITER</span><h2>What is the staff asking?</h2>
      <p>Listen to each question and choose the best meaning.</p><small>先听服务员说话，再选择正确意思。</small></div><span className="big-icon">🎧</span></div>
    {currentListen ? <div className="quiz-box"><div className="quiz-meta"><span>QUESTION {listenIndex+1} / {listening.length}</span><span>{listenScore} correct</span></div>
      <div className="bar"><div style={{width:(listenIndex/listening.length*100)+'%'}}/></div>
      <div className="listen-tile"><span className="sound-halo"><button aria-label="Hear the waiter" onClick={()=>say(currentListen.spoken)}><Volume2 size={31}/></button></span><h3>Tap to hear the waiter</h3><p>点击播放，可多听几次</p></div>
      <div className="quiz-question"><h3>{currentListen.question}</h3><p>{currentListen.cn}</p></div>
      <div className="listen-options">{currentListen.options.map((option,i)=><button key={option} disabled={listenChoice!==null}
        className={listenChoice!==null&&i===currentListen.answer?'right-answer':listenChoice===i?'wrong-answer':''} onClick={()=>{setListenChoice(i);if(i===currentListen.answer)setListenScore(n=>n+1);}}>
        <span>{String.fromCharCode(65+i)}</span>{option}{listenChoice!==null&&i===currentListen.answer&&<CheckCircle2 size={19}/>}
      </button>)}</div>
      {listenChoice!==null && <div className="quiz-feedback"><b>{listenChoice===currentListen.answer?'✅ Correct! 听对了！':'💡 Listen again · 再听一遍'}</b>
        <p>“{currentListen.spoken}”</p><button className="inline-speaker" onClick={()=>say(currentListen.spoken)}><Volume2 size={16}/> Repeat audio</button></div>}
      <button className="next-main" disabled={listenChoice===null} onClick={()=>{setListenIndex(n=>n+1);setListenChoice(null);}}>Next question <ArrowRight size={17}/></button>
    </div> : <div className="result-panel"><span>🎉</span><h2>Listening complete!</h2><strong>{listenScore}/{listening.length}</strong><div><button className="next-main" onClick={()=>{setListenIndex(0);setListenChoice(null);setListenScore(0);}}><RefreshCw size={17}/> Try again</button></div></div>}
  </>;

  if (page === 'sentences') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 05 · COMPLETE THE SENTENCE</span><h2>Choose the missing word</h2><p>Practise practical requests without memorising the entire dialogue.</p><small>利用句子填空，练习不同的餐厅情境。</small></div><span className="big-icon">✏️</span></div>
    {currentBlank ? <div className="quiz-box"><div className="quiz-meta"><span>SENTENCE {blankIndex+1}/{blanks.length}</span><span>{blankScore} correct</span></div>
      <div className="bar"><div style={{width:(blankIndex/blanks.length*100)+'%'}}/></div>
      <div className="sentence-board"><span className="micro">FILL IN THE BLANK</span><h3>{currentBlank.before} <span className="gap-word">{blankChoice||'________'}</span>{/^[,.!?]/.test(currentBlank.after)?'':' '}{currentBlank.after}</h3><p>{currentBlank.cn}</p></div>
      <div className="blank-options">{currentBlank.options.map(opt=><button key={opt} disabled={blankChoice!==null} className={blankChoice!==null&&opt===currentBlank.answer?'right-answer':blankChoice===opt?'wrong-answer':''}
        onClick={()=>{setBlankChoice(opt);if(opt===currentBlank.answer)setBlankScore(n=>n+1);}}>{opt}{blankChoice!==null&&opt===currentBlank.answer&&<CheckCircle2 size={19}/>}</button>)}</div>
      {blankChoice!==null&&<div className="quiz-feedback"><b>{blankChoice===currentBlank.answer?'✅ Good work!':'💡 Correct phrase: '+currentBlank.answer}</b>
        <p>{fullSentence(currentBlank.before,currentBlank.answer,currentBlank.after)}</p><button className="inline-speaker" onClick={()=>say(fullSentence(currentBlank.before,currentBlank.answer,currentBlank.after))}><Volume2 size={16}/> Listen & repeat</button></div>}
      <button className="next-main" disabled={blankChoice===null} onClick={()=>{setBlankIndex(n=>n+1);setBlankChoice(null);}}>Next sentence <ArrowRight size={17}/></button>
    </div> : <div className="result-panel"><span>⭐</span><h2>Well done!</h2><strong>{blankScore}/{blanks.length}</strong><div><button className="next-main" onClick={()=>{setBlankIndex(0);setBlankChoice(null);setBlankScore(0);}}><RefreshCw size={17}/> Try again</button></div></div>}
  </>;

  if (page === 'extra') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 06 · UNEXPECTED SITUATIONS</span><h2>What would you say?</h2><p>Listen to an unexpected staff comment and respond without reading.</p><small>模拟餐厅突发情况，先回答，再看参考答案。</small></div><span className="big-icon">🎯</span></div>
    <div className="r4-surprise">
      <div className="r4-surprise-top"><span>SURPRISE {surpriseIndex+1} / {surprises.length}</span><button onClick={()=>{setSurpriseIndex(i=>shuffleIndex(i,surprises.length));setShowSurpriseAnswer(false);}}><Shuffle size={17}/> Another challenge</button></div>
      <h3>{surprise.name}</h3><p className="r4-surprise-cn">{surprise.cn}</p>
      <div className="r4-staff-bubble"><small>TEACHER / STAFF SAYS · 店员说</small><b>“{surprise.staff}”</b><button onClick={()=>say(surprise.staff)}><Volume2 size={17}/> Listen</button></div>
      <div className="r4-student-task"><Mic2 size={21}/><span>Now answer aloud in English · 请开口回答</span></div>
      <button className="r4-reveal" onClick={()=>setShowSurpriseAnswer(v=>!v)}>{showSurpriseAnswer?'Hide model reply':'Show example reply · 查看参考回答'}</button>
      {showSurpriseAnswer&&<div className="r4-answer"><b>{surprise.model}</b><button onClick={()=>say(surprise.model)}><Volume2 size={16}/> Hear answer</button></div>}
    </div>    <div className="note-strip"><Heart size={19}/><div><b>Different wording can still be correct.</b><p>Try asking for clarification, changing an order or checking prices politely.</p><small>答案不必逐字相同；能让店员理解你的意思就很好。</small></div></div>
  </>;

  if (page === 'mixer') return <>
    <div className="page-heading"><div><span className="micro">ACTIVITY 07 · COMPLETE RESTAURANT JOURNEY</span><h2>Can you manage the whole visit?</h2><p>Three surprise stages: arrive, order, and finish. Ask your teacher to play the staff.</p><small>三段式完整模拟：入座、点餐、询问结账。挑战不看课本。</small></div><span className="big-icon">🎲</span></div>
    <div className="r4-mission">
      <div className="r4-mission-head"><span>MISSION {missionIndex+1}/{missions.length} · {mission.cuisine}</span><button onClick={()=>{setMissionIndex(i=>shuffleIndex(i,missions.length));setMissionStep(0);setShowMissionModel(false);}}><Shuffle size={16}/> New mission</button></div>
      <div className="r4-mission-instruction"><small>STUDENT'S GOAL · 学生任务</small><h3>{mission.mission}</h3></div>
      <div className="r4-steps">{['1. Arrival 入座','2. Ordering 点餐','3. Help & payment 服务与付款'].map((x,i)=><button key={x} className={missionStep===i?'r4-selected':''} onClick={()=>{setMissionStep(i);setShowMissionModel(false);}}>{x}</button>)}</div>
      <div className="r4-staff-bubble"><small>TEACHER / STAFF SAYS</small><b>“{mission.staff[missionStep]}”</b><button onClick={()=>say(mission.staff[missionStep])}><Volume2 size={17}/> Hear staff</button></div>
      <div className="r4-student-task"><Mic2 size={22}/><span>Reply in English without looking at the example.</span></div>
      <button className="r4-reveal" onClick={()=>setShowMissionModel(v=>!v)}>{showMissionModel?'Hide teacher answer':'Reveal possible answer'}</button>
      {showMissionModel&&<div className="r4-answer"><b>{mission.model[missionStep]}</b><button onClick={()=>say(mission.model[missionStep])}><Volume2 size={16}/> Hear answer</button></div>}
      <div className="r4-mission-actions"><button disabled={missionStep===0} onClick={()=>{setMissionStep(i=>i-1);setShowMissionModel(false);}}><ArrowLeft size={17}/> Previous</button>
        <button className="next-main" onClick={()=>{if(missionStep===2){setMissionIndex(i=>shuffleIndex(i,missions.length));setMissionStep(0);}else setMissionStep(i=>i+1);setShowMissionModel(false);}}>{missionStep===2?'Another restaurant':'Next stage'} <ArrowRight size={17}/></button></div>
    </div>
  </>;

  return <>
    <div className="page-heading"><div><span className="micro">LESSON 04 · HOME PRACTICE</span><h2>My restaurant homework</h2>
      <p>Practise for 10–15 minutes a day. You can speak and listen instead of writing.</p><small>每天练习十到十五分钟，重点是口语、听力和认读菜单。</small></div><span className="big-icon">✅</span></div>
    <div className="homework-card"><div className="hw-title"><div><h3>Practice checklist</h3><p>完成后打勾，下次还会保存。</p></div><b>{checks.filter(Boolean).length}/5</b></div>
      <div className="bar"><div style={{width:checks.filter(Boolean).length*20+'%'}}/></div>
      {tasks.map((t,i)=><div key={t.title} className="hw-line"><button className={'hw-check '+(checks[i]?'checked':'')} aria-label={'Mark '+t.title} aria-pressed={checks[i]} onClick={()=>setChecks(p=>p.map((v,j)=>j===i?!v:v))}>{checks[i]&&<Check size={18}/>}</button>
        <span className="hw-emoji">🍽️</span><div><b>{t.title}</b><small>{t.cn}</small></div><button className="hw-go" onClick={()=>go(t.page)}>Practise <ArrowRight size={15}/></button></div>)}
      {checks.every(Boolean)&&<div className="homework-success">🎉 All five tasks completed! 全部完成！</div>}
      <button className="restart-hw" onClick={()=>setChecks([false,false,false,false,false])}><RefreshCw size={16}/> Start another practice day</button>
    </div>
  </>;
}
