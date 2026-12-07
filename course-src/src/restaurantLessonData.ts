export type RestaurantDish = {
  name: string;
  cn: string;
  price: number;
  course: string;
};
export type RestaurantMenu = {
  id: string;
  label: string;
  chinese: string;
  restaurant: string;
  priority: boolean;
  emoji: string;
  dishes: RestaurantDish[];
};

// Extracted from the revised Lesson 04 fictional eight-cuisine teaching menus.
export const restaurantMenus: RestaurantMenu[] = [
  {
    "id": "french",
    "label": "French",
    "chinese": "法式料理",
    "restaurant": "Maison du Parc",
    "priority": true,
    "emoji": "🥖",
    "dishes": [
      {
        "name": "French Onion Soup",
        "cn": "法式洋葱汤",
        "price": 18,
        "course": "Starters"
      },
      {
        "name": "Mushroom Bourguignon",
        "cn": "法式蘑菇炖菜",
        "price": 27,
        "course": "Mains"
      },
      {
        "name": "Escargots in Garlic Butter",
        "cn": "蒜香 蜗牛",
        "price": 21,
        "course": "Starters"
      },
      {
        "name": "Steak Tartare",
        "cn": "法式生拌牛肉",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Lobster Bisque",
        "cn": "龙虾浓汤",
        "price": 24,
        "course": "Starters"
      },
      {
        "name": "Duck Rillettes with Toast",
        "cn": "鸭肉酱配吐司",
        "price": 19,
        "course": "Starters"
      },
      {
        "name": "French Fries",
        "cn": "薯条",
        "price": 9,
        "course": "Sides"
      },
      {
        "name": "Salade Niçoise",
        "cn": "尼斯沙拉",
        "price": 20,
        "course": "Starters"
      },
      {
        "name": "Mashed Potatoes",
        "cn": "土豆泥",
        "price": 9,
        "course": "Sides"
      },
      {
        "name": "Pâté with Pickles",
        "cn": "法式肉酱配酸黄瓜",
        "price": 19,
        "course": "Starters"
      },
      {
        "name": "Green Beans",
        "cn": "四季豆",
        "price": 9,
        "course": "Sides"
      },
      {
        "name": "Steak Frites (Ribeye & Fries)",
        "cn": "肉眼牛排配薯条",
        "price": 42,
        "course": "Mains"
      },
      {
        "name": "Crème Brûlée",
        "cn": "焦糖布蕾",
        "price": 15,
        "course": "Desserts"
      },
      {
        "name": "Duck Confit with Potatoes",
        "cn": "油封鸭腿配土豆",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Tarte Tatin",
        "cn": "法式倒置苹果塔",
        "price": 17,
        "course": "Desserts"
      },
      {
        "name": "Beef Bourguignon",
        "cn": "红酒炖牛肉",
        "price": 36,
        "course": "Mains"
      },
      {
        "name": "Profiteroles",
        "cn": "巧克力泡芙",
        "price": 16,
        "course": "Desserts"
      },
      {
        "name": "Roast Chicken with Jus",
        "cn": "烤鸡配肉汁",
        "price": 29,
        "course": "Mains"
      },
      {
        "name": "Crêpes Suzette",
        "cn": "橙香法式薄饼",
        "price": 17,
        "course": "Desserts"
      },
      {
        "name": "Sole Meunière",
        "cn": "香煎比目鱼",
        "price": 42,
        "course": "Mains"
      },
      {
        "name": "Chocolate Mousse",
        "cn": "巧克力慕斯",
        "price": 15,
        "course": "Desserts"
      },
      {
        "name": "Pan-Seared Sea Bass",
        "cn": "香煎海鲈鱼",
        "price": 36,
        "course": "Mains"
      },
      {
        "name": "Mussels Marinière",
        "cn": "白葡萄酒煮青口",
        "price": 32,
        "course": "Mains"
      },
      {
        "name": "Lamb Chops",
        "cn": "烤羊排",
        "price": 45,
        "course": "Mains"
      },
      {
        "name": "Still Water",
        "cn": "非气泡水",
        "price": 4,
        "course": "Drinks"
      },
      {
        "name": "Sparkling Water",
        "cn": "气泡水",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Fresh Lemonade",
        "cn": "鲜柠檬水",
        "price": 8,
        "course": "Drinks"
      },
      {
        "name": "Café au Lait",
        "cn": "法式牛奶咖啡",
        "price": 7,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "italian",
    "label": "Italian",
    "chinese": "意大利料理",
    "restaurant": "Trattoria Luna",
    "priority": true,
    "emoji": "🍝",
    "dishes": [
      {
        "name": "Bruschetta al Pomodoro",
        "cn": "番茄烤面包",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Pizza Pepperoni",
        "cn": "意式辣香肠披萨",
        "price": 25,
        "course": "Mains"
      },
      {
        "name": "Caprese Salad",
        "cn": "番茄马苏里拉沙拉",
        "price": 17,
        "course": "Starters"
      },
      {
        "name": "Pizza Funghi",
        "cn": "蘑菇披萨",
        "price": 24,
        "course": "Mains"
      },
      {
        "name": "Burrata with Tomatoes",
        "cn": "布拉塔芝士番茄",
        "price": 21,
        "course": "Starters"
      },
      {
        "name": "Quattro Formaggi Pizza",
        "cn": "四芝士披萨",
        "price": 27,
        "course": "Mains"
      },
      {
        "name": "Arancini",
        "cn": "意式炸饭团",
        "price": 14,
        "course": "Starters"
      },
      {
        "name": "Chicken Parmigiana",
        "cn": "芝士番茄 鸡扒",
        "price": 28,
        "course": "Mains"
      },
      {
        "name": "Calamari Fritti",
        "cn": "炸鱿鱼圈",
        "price": 16,
        "course": "Starters"
      },
      {
        "name": "Grilled Sea Bass",
        "cn": "香烤海鲈鱼",
        "price": 33,
        "course": "Mains"
      },
      {
        "name": "Minestrone Soup",
        "cn": "意式蔬菜汤",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Osso Buco",
        "cn": "意式炖小牛膝",
        "price": 39,
        "course": "Mains"
      },
      {
        "name": "Spaghetti Carbonara",
        "cn": "奶油蛋培根意面",
        "price": 24,
        "course": "Mains"
      },
      {
        "name": "Tiramisu",
        "cn": "提拉米苏",
        "price": 14,
        "course": "Desserts"
      },
      {
        "name": "Spaghetti Bolognese",
        "cn": "肉酱意面",
        "price": 23,
        "course": "Mains"
      },
      {
        "name": "Panna Cotta",
        "cn": "意式奶冻",
        "price": 13,
        "course": "Desserts"
      },
      {
        "name": "Aglio Olio",
        "cn": "蒜香橄榄油意面",
        "price": 21,
        "course": "Mains"
      },
      {
        "name": "Gelato (2 Scoops)",
        "cn": "意式冰淇淋两球",
        "price": 11,
        "course": "Desserts"
      },
      {
        "name": "Seafood Marinara",
        "cn": "番茄海鲜意面",
        "price": 28,
        "course": "Mains"
      },
      {
        "name": "Affogato",
        "cn": "浓缩咖啡淋冰淇淋",
        "price": 12,
        "course": "Desserts"
      },
      {
        "name": "Pesto Linguine",
        "cn": "罗勒青酱扁意面",
        "price": 24,
        "course": "Mains"
      },
      {
        "name": "Cannoli",
        "cn": "意式甜馅卷",
        "price": 14,
        "course": "Desserts"
      },
      {
        "name": "Mushroom Risotto",
        "cn": "蘑菇烩饭",
        "price": 25,
        "course": "Mains"
      },
      {
        "name": "Lasagne al Forno",
        "cn": "烤千层面",
        "price": 25,
        "course": "Mains"
      },
      {
        "name": "Sparkling Water",
        "cn": "气泡水",
        "price": 5,
        "course": "Drinks"
      },
      {
        "name": "Gnocchi al Pomodoro",
        "cn": "番茄酱意式面疙瘩",
        "price": 23,
        "course": "Mains"
      },
      {
        "name": "Italian Soda",
        "cn": "意式苏打",
        "price": 8,
        "course": "Drinks"
      },
      {
        "name": "Iced Lemon Tea",
        "cn": "冰柠檬茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Pizza Margherita",
        "cn": "玛格丽特披萨",
        "price": 22,
        "course": "Mains"
      },
      {
        "name": "Espresso",        "cn": "意式浓缩咖啡",
        "price": 5,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "spanish",
    "label": "Spanish",
    "chinese": "西班牙料理",
    "restaurant": "La Plaza Tapas",
    "priority": true,
    "emoji": "🥘",
    "dishes": [
      {
        "name": "Pan con Tomate",
        "cn": "西班牙番茄面包",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Chicken & Seafood Paella",
        "cn": "鸡肉海鲜烩饭",
        "price": 47,
        "course": "Mains"
      },
      {
        "name": "Jamón Ibérico",
        "cn": "伊比利亚火腿",
        "price": 29,
        "course": "Starters"
      },
      {
        "name": "Vegetable Paella",
        "cn": "蔬菜西班牙烩饭",
        "price": 42,
        "course": "Mains"
      },
      {
        "name": "Manchego Cheese",
        "cn": "曼切戈羊奶芝士",
        "price": 18,
        "course": "Starters"
      },
      {
        "name": "Squid Ink Rice (Arroz Negro)",
        "cn": "墨鱼汁烩饭",
        "price": 48,
        "course": "Mains"
      },
      {
        "name": "Ensaladilla Rusa",
        "cn": "西班牙俄式土豆沙拉",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Grilled Octopus",
        "cn": "香烤章鱼",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Gildas (Olive Skewers)",
        "cn": "橄榄小串",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Iberico Pork Collar",
        "cn": "烤伊比利亚猪颈肉",
        "price": 36,
        "course": "Mains"
      },
      {
        "name": "Grilled Sea Bass",
        "cn": "烤海鲈鱼",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Patatas Bravas",
        "cn": "辣味番茄酱炸土豆",
        "price": 14,
        "course": "Starters"
      },
      {
        "name": "Gambas al Ajillo",
        "cn": "蒜香虾",
        "price": 25,
        "course": "Starters"
      },
      {
        "name": "Churros with Chocolate",
        "cn": "西班牙油条蘸巧克力",
        "price": 13,
        "course": "Desserts"
      },
      {
        "name": "Croquetas de Jamón",
        "cn": "火腿可乐饼",
        "price": 17,
        "course": "Starters"
      },
      {
        "name": "Basque Cheesecake",
        "cn": "巴斯克芝士蛋糕",
        "price": 15,
        "course": "Desserts"
      },
      {
        "name": "Tortilla Española",
        "cn": "西班牙土豆蛋饼",
        "price": 16,
        "course": "Starters"
      },
      {
        "name": "Crema Catalana",
        "cn": "加泰罗尼亚焦糖布丁",
        "price": 14,
        "course": "Desserts"
      },
      {
        "name": "Pimientos de Padrón",
        "cn": "帕德龙青椒",
        "price": 15,
        "course": "Starters"
      },
      {
        "name": "Flan",
        "cn": "西式焦糖布丁",
        "price": 12,
        "course": "Desserts"
      },
      {
        "name": "Calamares Fritos",
        "cn": "炸鱿鱼",
        "price": 19,
        "course": "Starters"
      },
      {
        "name": "Almond Cake",
        "cn": "杏仁蛋糕",
        "price": 13,
        "course": "Desserts"
      },
      {
        "name": "Chorizo al Vino",
        "cn": "红酒煮西班牙香肠",
        "price": 19,
        "course": "Starters"
      },
      {
        "name": "Albondigas (Meatballs)",
        "cn": "西班牙肉丸",
        "price": 20,
        "course": "Starters"
      },
      {
        "name": "Sparkling Water",
        "cn": "气泡水",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Fresh Orange Juice",
        "cn": "鲜榨橙汁",
        "price": 9,
        "course": "Drinks"
      },
      {
        "name": "Seafood Paella",
        "cn": "海鲜西班牙烩饭",
        "price": 48,
        "course": "Mains"
      },
      {
        "name": "Iced Tea",
        "cn": "冰茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Spanish Hot Chocolate",
        "cn": "西式热巧克力",
        "price": 9,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "grill",
    "label": "Western Grill",
    "chinese": "西式扒房",
    "restaurant": "Oak & Ember Grill",
    "priority": true,
    "emoji": "🥩",
    "dishes": [
      {
        "name": "Cream of Mushroom Soup",
        "cn": "奶油蘑菇汤",
        "price": 8,
        "course": "Starters"
      },
      {
        "name": "Surf & Turf",
        "cn": "海陆双拼",
        "price": 39,
        "course": "Mains"
      },
      {
        "name": "Garlic Bread",
        "cn": "蒜香面包",
        "price": 7,
        "course": "Starters"
      },
      {
        "name": "BBQ Pork Ribs",
        "cn": "烧烤猪肋排",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Caesar Salad",
        "cn": "凯撒沙拉",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Buffalo Wings",
        "cn": "辣味鸡翅",
        "price": 14,
        "course": "Starters"
      },
      {
        "name": "Mashed Potato",
        "cn": "土豆泥",
        "price": 6,
        "course": "Sides"
      },
      {
        "name": "Mozzarella Sticks",
        "cn": "炸芝士条",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "French Fries",
        "cn": "薯条",
        "price": 6,
        "course": "Sides"
      },
      {
        "name": "Calamari Rings",
        "cn": "炸鱿鱼圈",
        "price": 15,
        "course": "Starters"
      },
      {
        "name": "Coleslaw",
        "cn": "凉拌卷心菜",
        "price": 6,
        "course": "Sides"
      },
      {
        "name": "Corn on the Cob",
        "cn": "烤玉米棒",
        "price": 6,
        "course": "Sides"
      },
      {
        "name": "Ribeye Steak (250g)",
        "cn": "肉眼牛排",
        "price": 36,
        "course": "Mains"
      },
      {
        "name": "Mac & Cheese",
        "cn": "芝士通心粉",
        "price": 7,
        "course": "Sides"
      },
      {
        "name": "Sirloin Steak (250g)",
        "cn": "西冷牛排",
        "price": 32,
        "course": "Mains"
      },
      {
        "name": "Mushroom Sauce",
        "cn": "蘑菇酱",
        "price": 3,
        "course": "Sides"
      },
      {
        "name": "New York Strip Steak",
        "cn": "纽约客牛排",
        "price": 35,
        "course": "Mains"
      },
      {
        "name": "Black Pepper Sauce",
        "cn": "黑胡椒酱",
        "price": 3,
        "course": "Sides"
      },
      {
        "name": "Tenderloin Steak (200g)",
        "cn": "牛柳牛排",
        "price": 44,
        "course": "Mains"
      },
      {
        "name": "Black Pepper Steak",
        "cn": "黑胡椒牛排",
        "price": 33,
        "course": "Mains"
      },
      {
        "name": "Chocolate Brownie",
        "cn": "巧克力布朗尼",
        "price": 12,
        "course": "Desserts"
      },
      {
        "name": "Chargrilled Chicken Chop",
        "cn": "炭烤鸡扒",
        "price": 19,
        "course": "Mains"
      },
      {
        "name": "Apple Pie",
        "cn": "苹果派",
        "price": 12,
        "course": "Desserts"
      },
      {
        "name": "Hickory BBQ Chicken",
        "cn": "烟熏烧烤鸡扒",
        "price": 20,
        "course": "Mains"
      },
      {
        "name": "Vanilla Ice Cream",
        "cn": "香草冰淇淋",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Grilled Lamb Chops",
        "cn": "烤羊排",
        "price": 34,
        "course": "Mains"
      },
      {
        "name": "Cheesecake",
        "cn": "芝士蛋糕",
        "price": 13,
        "course": "Desserts"
      },
      {
        "name": "Grilled Salmon Fillet",
        "cn": "香烤三文鱼",
        "price": 27,
        "course": "Mains"
      },
      {
        "name": "Fish & Chips",
        "cn": "炸鱼薯条",
        "price": 23,
        "course": "Mains"
      },
      {
        "name": "Iced Lemon Tea",
        "cn": "冰柠檬茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Orange Juice",        "cn": "橙汁",
        "price": 7,
        "course": "Drinks"
      },
      {
        "name": "Sparkling Water",
        "cn": "气泡水",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Hot Tea",
        "cn": "热茶",
        "price": 5,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "japanese",
    "label": "Japanese",
    "chinese": "日式料理",
    "restaurant": "Japanese Bistro",
    "priority": false,
    "emoji": "🍣",
    "dishes": [
      {
        "name": "Edamame",
        "cn": "毛豆",
        "price": 5,
        "course": "Starters"
      },
      {
        "name": "Tonkotsu Ramen",
        "cn": "豚骨拉面",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Chawanmushi",
        "cn": "茶碗蒸",
        "price": 6,
        "course": "Starters"
      },
      {
        "name": "Chicken Katsu Curry",
        "cn": "日式炸鸡排咖喱饭",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Chicken Karaage",
        "cn": "日式炸鸡",
        "price": 9,
        "course": "Starters"
      },
      {
        "name": "Unagi Don",
        "cn": "鳗鱼饭",
        "price": 25,
        "course": "Mains"
      },
      {
        "name": "Takoyaki",
        "cn": "章鱼烧",
        "price": 8,
        "course": "Starters"
      },
      {
        "name": "Salmon Mentai Roll",
        "cn": "明太子三文鱼卷",
        "price": 15,
        "course": "Mains"
      },
      {
        "name": "Miso Soup",
        "cn": "味噌汤",
        "price": 4,
        "course": "Starters"
      },
      {
        "name": "Ebi Tempura",
        "cn": "天妇罗炸虾",
        "price": 15,
        "course": "Mains"
      },
      {
        "name": "Agedashi Tofu",
        "cn": "日式炸豆腐",
        "price": 8,
        "course": "Starters"
      },
      {
        "name": "Matcha Ice Cream",
        "cn": "抹茶冰淇淋",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Salmon Nigiri",
        "cn": "三文鱼握寿司",
        "price": 9,
        "course": "Mains"
      },
      {
        "name": "Mochi",
        "cn": "日式麻薯",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Tuna Nigiri",
        "cn": "金枪鱼握寿司",
        "price": 10,
        "course": "Mains"
      },
      {
        "name": "Dorayaki",
        "cn": "铜锣烧",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "California Roll",
        "cn": "加州卷",
        "price": 10,
        "course": "Mains"
      },
      {
        "name": "Black Sesame Pudding",
        "cn": "黑芝麻布丁",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Salmon Sashimi",
        "cn": "三文鱼刺身",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Chicken Teriyaki Don",
        "cn": "照烧鸡肉饭",
        "price": 16,
        "course": "Mains"
      },
      {
        "name": "Hot Green Tea",
        "cn": "热绿茶",
        "price": 4,
        "course": "Drinks"
      },
      {
        "name": "Beef Sukiyaki Don",
        "cn": "寿喜烧牛肉饭",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Iced Green Tea",
        "cn": "冰绿茶",
        "price": 4,
        "course": "Drinks"
      },
      {
        "name": "Tempura Udon",
        "cn": "天妇罗乌冬面",
        "price": 16,
        "course": "Mains"
      },
      {
        "name": "Calpis",
        "cn": "可尔必思",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Yuzu Soda",
        "cn": "柚子苏打",
        "price": 7,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "korean",
    "label": "Korean",
    "chinese": "韩式料理",
    "restaurant": "Seoul Kitchen",
    "priority": false,
    "emoji": "🍲",
    "dishes": [
      {
        "name": "Kimchi Pancake",
        "cn": "泡菜煎饼",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Naengmyeon",
        "cn": "韩式冷面",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Seafood Pancake",
        "cn": "海鲜煎饼",
        "price": 17,
        "course": "Starters"
      },
      {
        "name": "Korean Fried Chicken",
        "cn": "韩式炸鸡",
        "price": 21,
        "course": "Mains"
      },
      {
        "name": "Tteokbokki",
        "cn": "辣炒年糕",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Galbi (Short Ribs)",
        "cn": "韩式烤牛小排",
        "price": 32,
        "course": "Mains"
      },
      {
        "name": "Mandu (Dumplings)",
        "cn": "韩式饺子",
        "price": 10,
        "course": "Starters"
      },
      {
        "name": "Grilled Mackerel",
        "cn": "烤鲭鱼",
        "price": 22,
        "course": "Mains"
      },
      {
        "name": "Japchae",
        "cn": "韩式炒粉丝",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Budae Jjigae",
        "cn": "部队锅",
        "price": 29,
        "course": "Mains"
      },
      {
        "name": "Kimchi Side Dish",
        "cn": "泡菜小菜",
        "price": 5,
        "course": "Starters"
      },
      {
        "name": "Bingsu",
        "cn": "韩式刨冰",
        "price": 14,
        "course": "Desserts"
      },
      {
        "name": "Bibimbap",
        "cn": "韩式拌饭",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Hotteok",
        "cn": "韩式糖饼",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Beef Bulgogi Rice",
        "cn": "韩式烤牛肉饭",
        "price": 19,
        "course": "Mains"
      },
      {
        "name": "Injeolmi Rice Cake",
        "cn": "黄豆粉年糕",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Spicy Pork Rice",
        "cn": "辣炒猪肉饭",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Sweet Red Bean Porridge",
        "cn": "红豆粥",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Kimchi Jjigae",
        "cn": "泡菜汤",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Sundubu Jjigae",
        "cn": "嫩豆腐锅",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Barley Tea",
        "cn": "大麦茶",
        "price": 4,
        "course": "Drinks"
      },
      {
        "name": "Samgyetang",
        "cn": "人参鸡汤",
        "price": 25,
        "course": "Mains"
      },
      {
        "name": "Citron Tea",
        "cn": "柚子茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Jajangmyeon",
        "cn": "韩式炸酱面",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Iced Coffee",
        "cn": "冰咖啡",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Pear Juice",
        "cn": "梨汁",
        "price": 5,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "thai",
    "label": "Thai",
    "chinese": "泰式料理",
    "restaurant": "Thai Table",
    "priority": false,
    "emoji": "🍛",
    "dishes": [
      {
        "name": "Thai Fish Cakes",
        "cn": "泰式鱼饼",
        "price": 9,
        "course": "Starters"
      },
      {
        "name": "Olive Fried Rice",
        "cn": "橄榄炒饭",
        "price": 16,
        "course": "Mains"
      },
      {
        "name": "Prawn Cakes",
        "cn": "泰式虾饼",
        "price": 11,
        "course": "Starters"
      },
      {
        "name": "Stir-fried Morning Glory",
        "cn": "炒空心菜",
        "price": 13,        "course": "Mains"
      },
      {
        "name": "Fresh Spring Rolls",
        "cn": "鲜春卷",
        "price": 9,
        "course": "Starters"
      },
      {
        "name": "Cashew Chicken",
        "cn": "腰果鸡丁",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Chicken Satay",
        "cn": "鸡肉沙爹",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Steamed Lime Fish",
        "cn": "柠檬蒸鱼",
        "price": 31,
        "course": "Mains"
      },
      {
        "name": "Papaya Salad",
        "cn": "青木瓜沙拉",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Thai Omelette",
        "cn": "泰式煎蛋",
        "price": 11,
        "course": "Mains"
      },
      {
        "name": "Tom Kha Gai",
        "cn": "椰奶鸡汤",
        "price": 13,
        "course": "Starters"
      },
      {
        "name": "Mango Sticky Rice",
        "cn": "芒果糯米饭",
        "price": 12,
        "course": "Desserts"
      },
      {
        "name": "Tom Yum Seafood Soup",
        "cn": "冬阴功海鲜汤",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Red Ruby Dessert",
        "cn": "红宝石椰奶甜品",
        "price": 9,
        "course": "Desserts"
      },
      {
        "name": "Green Curry Chicken",
        "cn": "绿咖喱鸡",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Coconut Ice Cream",
        "cn": "椰子冰淇淋",
        "price": 9,
        "course": "Desserts"
      },
      {
        "name": "Red Curry Beef",
        "cn": "红咖喱牛肉",
        "price": 19,
        "course": "Mains"
      },
      {
        "name": "Thai Banana Fritters",
        "cn": "泰式炸香蕉",
        "price": 9,
        "course": "Desserts"
      },
      {
        "name": "Massaman Curry",
        "cn": "马沙文咖喱",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Pad Thai Prawns",
        "cn": "泰式虾炒河粉",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Thai Milk Tea",
        "cn": "泰式奶茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Basil Chicken Rice",
        "cn": "打抛鸡肉饭",
        "price": 16,
        "course": "Mains"
      },
      {
        "name": "Lemongrass Tea",
        "cn": "香茅茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Pineapple Fried Rice",
        "cn": "菠萝炒饭",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Thai Iced Coffee",
        "cn": "泰式冰咖啡",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Coconut Water",
        "cn": "椰子水",
        "price": 7,
        "course": "Drinks"
      }
    ]
  },
  {
    "id": "vietnamese",
    "label": "Vietnamese",
    "chinese": "越南料理",
    "restaurant": "Vietnamese House",
    "priority": false,
    "emoji": "🍜",
    "dishes": [
      {
        "name": "Fresh Summer Rolls",
        "cn": "越南鲜春卷",
        "price": 10,
        "course": "Starters"
      },
      {
        "name": "Pork Bánh Mì",
        "cn": "猪肉法包",
        "price": 13,
        "course": "Mains"
      },
      {
        "name": "Fried Spring Rolls",
        "cn": "越南炸春卷",
        "price": 10,
        "course": "Starters"
      },
      {
        "name": "Chicken Bánh Mì",
        "cn": "鸡肉法包",
        "price": 13,
        "course": "Mains"
      },
      {
        "name": "Papaya Salad",
        "cn": "青木瓜沙拉",
        "price": 11,
        "course": "Starters"
      },
      {
        "name": "Beef Bánh Mì",
        "cn": "牛肉法包",
        "price": 14,
        "course": "Mains"
      },
      {
        "name": "Grilled Pork Skewers",
        "cn": "烤猪肉串",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Vermicelli with Pork",
        "cn": "烤猪肉米粉",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Lemongrass Chicken Wings",
        "cn": "香茅鸡翅",
        "price": 12,
        "course": "Starters"
      },
      {
        "name": "Claypot Caramel Fish",
        "cn": "砂锅焦糖鱼",
        "price": 21,
        "course": "Mains"
      },
      {
        "name": "Vietnamese Pancake",
        "cn": "越式煎饼",
        "price": 15,
        "course": "Starters"
      },
      {
        "name": "Chè Ba Màu",
        "cn": "越式三色甜品",
        "price": 9,
        "course": "Desserts"
      },
      {
        "name": "Beef Pho",
        "cn": "牛肉河粉",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Coconut Jelly",
        "cn": "椰子冻",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Chicken Pho",
        "cn": "鸡肉河粉",
        "price": 16,
        "course": "Mains"
      },
      {
        "name": "Vietnamese Flan",
        "cn": "越式焦糖布丁",
        "price": 9,
        "course": "Desserts"
      },
      {
        "name": "Beef Ball Pho",
        "cn": "牛肉丸河粉",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Pandan Cake",
        "cn": "班兰蛋糕",
        "price": 8,
        "course": "Desserts"
      },
      {
        "name": "Spicy Beef Noodle Soup",
        "cn": "香辣牛肉汤粉",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Dry Beef Rice Noodles",
        "cn": "干拌牛肉米粉",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Vietnamese Iced Coffee",
        "cn": "越式冰咖啡",
        "price": 7,
        "course": "Drinks"
      },
      {
        "name": "Lemongrass Pork Rice",
        "cn": "香茅猪肉饭",
        "price": 18,
        "course": "Mains"
      },
      {
        "name": "Lime Soda",
        "cn": "青柠苏打",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Grilled Chicken Rice",
        "cn": "烤鸡饭",
        "price": 17,
        "course": "Mains"
      },
      {
        "name": "Lotus Tea",
        "cn": "莲花茶",
        "price": 6,
        "course": "Drinks"
      },
      {
        "name": "Iced Lemongrass Tea",
        "cn": "冰香茅茶",
        "price": 6,
        "course": "Drinks"
      }
    ]
  }
];
