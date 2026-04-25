 // 存储所有聊天窗口数据
 const chatWindows = {};
 let currentChatId = null;

 // 古人头像配置库 - 16种不同样式，确保每个古人都有独特外观
 const ancientAvatarConfigs = [
     { 
         bg: '#FFD700', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
         type: 'scholar', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'smile'
     }, // 金色背景 - 学者
     { 
         bg: '#FF6B6B', face: '#F5DEB3', hat: '#8B4513', eyes: '#000000', mouth: '#000000',
         type: 'warrior', hatStyle: 'helmet', eyeStyle: 'dots', mouthStyle: 'serious'
     }, // 红色背景 - 武将
     { 
         bg: '#4ECDC4', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
         type: 'poet', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
     }, // 青色背景 - 诗人
     { 
         bg: '#45B7D1', face: '#F5DEB3', hat: '#FFD700', eyes: '#000000', mouth: '#000000',
         type: 'emperor', hatStyle: 'crown', eyeStyle: 'dots', mouthStyle: 'neutral'
     }, // 蓝色背景 - 皇帝
     { 
         bg: '#96CEB4', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
         type: 'hermit', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'smile'
     }, // 绿色背景 - 隐士
     { 
         bg: '#FFEAA7', face: '#F5DEB3', hat: '#8B4513', eyes: '#000000', mouth: '#000000',
         type: 'official', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'serious'
     }, // 黄色背景 - 官员
     { 
         bg: '#DDA0DD', face: '#F5DEB3', hat: '#4B0082', eyes: '#000000', mouth: '#000000',
         type: 'philosopher', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'neutral'
     }, // 紫色背景 - 哲学家
     { 
         bg: '#FFA07A', face: '#F5DEB3', hat: '#8B0000', eyes: '#000000', mouth: '#000000',
         type: 'calligrapher', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
     }, // 橙色背景 - 书法家
     { 
         bg: '#20B2AA', face: '#F5DEB3', hat: '#006400', eyes: '#000000', mouth: '#000000',
         type: 'doctor', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'serious'
     }, // 深青色背景 - 医生
     { 
         bg: '#FF69B4', face: '#F5DEB3', hat: '#8B008B', eyes: '#000000', mouth: '#000000',
         type: 'artist', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'smile'
     }, // 粉色背景 - 艺术家
     { 
         bg: '#32CD32', face: '#F5DEB3', hat: '#228B22', eyes: '#000000', mouth: '#000000',
         type: 'monk', hatStyle: 'hood', eyeStyle: 'lines', mouthStyle: 'neutral'
     }, // 亮绿色背景 - 僧人
     { 
         bg: '#8A2BE2', face: '#F5DEB3', hat: '#4B0082', eyes: '#000000', mouth: '#000000',
         type: 'historian', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'serious'
     }, // 蓝紫色背景 - 史学家
     { 
         bg: '#DC143C', face: '#F5DEB3', hat: '#8B0000', eyes: '#000000', mouth: '#000000',
         type: 'general', hatStyle: 'helmet', eyeStyle: 'dots', mouthStyle: 'neutral'
     }, // 深红色背景 - 将军
     { 
         bg: '#00CED1', face: '#F5DEB3', hat: '#006400', eyes: '#000000', mouth: '#000000',
         type: 'minister', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
     }, // 深青色背景 - 大臣
     { 
         bg: '#FF1493', face: '#F5DEB3', hat: '#8B008B', eyes: '#000000', mouth: '#000000',
         type: 'lady', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'smile'
     }, // 深粉色背景 - 女士
     { 
         bg: '#FF8C00', face: '#F5DEB3', hat: '#FF4500', eyes: '#000000', mouth: '#000000',
         type: 'teacher', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'smile'
     }  // 橙色背景 - 老师
 ];

 // 为古人分配头像配置的函数
 function assignAvatarConfig(ancientName) {
     // 使用古人名字的哈希值来确保同一人始终得到相同配置
     let hash = 0;
     for (let i = 0; i < ancientName.length; i++) {
         hash = ancientName.charCodeAt(i) + ((hash << 5) - hash);
     }
     const index = Math.abs(hash) % ancientAvatarConfigs.length;
     return ancientAvatarConfigs[index];
 }

 // 获取古人固定在线状态的函数
 function getAncientOnlineStatus(ancientName) {
     const ancient = ancientPeople.find(person => person.name === ancientName);
     return ancient ? ancient.isOnline : true; // 默认在线
 }

 // 更新古人在线状态的函数
 function updateAncientOnlineStatus(ancientName, isOnline) {
     const ancient = ancientPeople.find(person => person.name === ancientName);
     if (ancient) {
         ancient.isOnline = isOnline;
         // 更新UI显示
         updateAncientListDisplay();
         // 如果当前正在与该古人聊天，更新表头
         if (currentChatId && chatWindows[currentChatId] && 
             chatWindows[currentChatId].type === 'private' && 
             chatWindows[currentChatId].name === ancientName) {
             updateHeader(currentChatId);
         }
     }
 }

 // 更新古人列表显示的函数
 function updateAncientListDisplay() {
     // 重新渲染古人列表以反映在线状态变化
     const ancientList = document.getElementById('ancient-list');
     const createBtn = document.getElementById('create-group-btn');
     
     // 清空现有列表（保留创建群聊按钮）
     const existingItems = ancientList.querySelectorAll('.ancient-container');
     existingItems.forEach(item => item.remove());
     
     // 重新生成古人列表
     initAncientList();
 }

 // 显示上线提醒的函数
 function showOnlineNotification(ancientName) {
     // 创建通知元素
     const notification = document.createElement('div');
     notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ease-in-out';
     notification.style.transform = 'translateX(100%)';
     notification.innerHTML = `
         <div class="flex items-center gap-3">
             <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                 <i class="fa fa-user text-white"></i>
             </div>
             <div>
                 <div class="font-medium">${ancientName}上线了！</div>
                 <div class="text-sm opacity-90">点击开始与他聊天</div>
             </div>
             <button class="ml-2 text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                 <i class="fa fa-times"></i>
             </button>
         </div>
     `;
     
     // 添加到页面
     document.body.appendChild(notification);
     
     // 显示动画
     setTimeout(() => {
         notification.style.transform = 'translateX(0)';
     }, 100);
     
     // 点击通知时切换到该古人的聊天
     notification.addEventListener('click', function(e) {
         if (!e.target.closest('button')) {
             const chatId = createPrivateChat(ancientName);
             switchToChat(chatId);
             notification.remove();
         }
     });
     
     // 5秒后自动消失
     setTimeout(() => {
         if (notification.parentNode) {
             notification.style.transform = 'translateX(100%)';
             setTimeout(() => {
                 if (notification.parentNode) {
                     notification.remove();
                 }
             }, 300);
         }
     }, 5000);
 }

 // 生成SVG头像的函数
 function generateAvatarSVG(ancientName, isOnline = true) {
     const config = assignAvatarConfig(ancientName);
     
     // 根据配置生成不同的帽子
     let hatElement = '';
     switch(config.hatStyle) {
         case 'rect':
             hatElement = `<rect x="12" y="10" width="16" height="4" class="avatar-hat"/>`;
             break;
         case 'helmet':
             hatElement = `<path d="M 12 10 L 20 8 L 28 10 L 28 14 L 20 12 L 12 14 Z" class="avatar-hat"/>`;
             break;
         case 'cap':
             hatElement = `<ellipse cx="20" cy="12" rx="8" ry="3" class="avatar-hat"/>`;
             break;
         case 'crown':
             hatElement = `<path d="M 12 10 L 16 6 L 20 10 L 24 6 L 28 10 L 28 14 L 12 14 Z" class="avatar-hat"/>`;
             break;
         case 'hood':
             hatElement = `<path d="M 12 10 Q 20 6 28 10 L 28 14 L 12 14 Z" class="avatar-hat"/>`;
             break;
         default:
             hatElement = `<rect x="12" y="10" width="16" height="4" class="avatar-hat"/>`;
     }
     
     // 根据配置生成不同的眼睛
     let eyesElement = '';
     switch(config.eyeStyle) {
         case 'dots':
             eyesElement = `
                 <circle cx="17" cy="16" r="1.5" class="avatar-eyes"/>
                 <circle cx="23" cy="16" r="1.5" class="avatar-eyes"/>
             `;
             break;
         case 'lines':
             eyesElement = `
                 <line x1="15" y1="16" x2="19" y2="16" class="avatar-eyes" stroke-width="2"/>
                 <line x1="21" y1="16" x2="25" y2="16" class="avatar-eyes" stroke-width="2"/>
             `;
             break;
         default:
             eyesElement = `
                 <circle cx="17" cy="16" r="1.5" class="avatar-eyes"/>
                 <circle cx="23" cy="16" r="1.5" class="avatar-eyes"/>
             `;
     }
     
     // 根据配置生成不同的嘴巴
     let mouthElement = '';
     switch(config.mouthStyle) {
         case 'smile':
             mouthElement = `<path d="M 16 20 Q 20 22 24 20" class="avatar-mouth"/>`;
             break;
         case 'serious':
             mouthElement = `<line x1="16" y1="20" x2="24" y2="20" class="avatar-mouth" stroke-width="2"/>`;
             break;
         case 'neutral':
             mouthElement = `<path d="M 16 20 Q 20 20 24 20" class="avatar-mouth"/>`;
             break;
         default:
             mouthElement = `<path d="M 16 20 Q 20 22 24 20" class="avatar-mouth"/>`;
     }
     
     return `
         <svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
             <defs>
                 <style>
                     .avatar-bg { fill: ${config.bg}; }
                     .avatar-face { fill: ${config.face}; }
                     .avatar-hat { fill: ${config.hat}; }
                     .avatar-eyes { fill: ${config.eyes}; }
                     .avatar-mouth { fill: none; stroke: ${config.mouth}; stroke-width: 1; }
                 </style>
             </defs>
             <!-- 外圆背景 -->
             <circle cx="20" cy="20" r="18" class="avatar-bg" stroke="#fff" stroke-width="2"/>
             <!-- 脸部 -->
             <circle cx="20" cy="18" r="8" class="avatar-face"/>
             <!-- 帽子 -->
             ${hatElement}
             <!-- 眼睛 -->
             ${eyesElement}
             <!-- 嘴巴 -->
             ${mouthElement}
         </svg>
     `;
 }

 // 精选16位古人列表
 const ancientPeople = [
 // 先秦
 { name: "孔子", desc: "春秋时期思想家、教育家，儒家创始人", dynasty: "先秦", isOnline: true, poem: "学而时习之，不亦说乎？" },
 { name: "老子", desc: "春秋时期思想家，道家创始人", dynasty: "先秦", isOnline: false, poem: "道可道，非常道。" },
 { name: "孙子", desc: "春秋时期军事家，《孙子兵法》作者", dynasty: "先秦", isOnline: true, poem: "知己知彼，百战不殆。" },

 // 秦汉
 { name: "秦始皇", desc: "秦朝建立者，中国第一位皇帝", dynasty: "秦汉", isOnline: true, poem: "朕为始皇帝，后世以计数。" },
 { name: "司马迁", desc: "西汉史学家，《史记》作者", dynasty: "秦汉", isOnline: false, poem: "究天人之际，通古今之变。" },

 // 三国两晋南北朝
 { name: "曹操", desc: "东汉末年政治家、军事家、诗人", dynasty: "三国", isOnline: false, poem: "对酒当歌，人生几何？" },
 { name: "诸葛亮", desc: "三国时期蜀汉丞相，政治家、军事家", dynasty: "三国", isOnline: true, poem: "鞠躬尽瘁，死而后已。" },
 { name: "陶渊明", desc: "东晋诗人，田园诗派创始人", dynasty: "晋朝", isOnline: true, poem: "采菊东篱下，悠然见南山。" },

 // 隋唐
 { name: "李世民", desc: "唐朝第二位皇帝，唐太宗", dynasty: "唐朝", isOnline: false, poem: "以铜为镜，可以正衣冠。" },
 { name: "李白", desc: "唐代著名诗人，被称为诗仙", dynasty: "唐朝", isOnline: true, poem: "天生我材必有用，千金散尽还复来。" },
 { name: "杜甫", desc: "唐代著名诗人，被称为诗圣", dynasty: "唐朝", isOnline: true, poem: "会当凌绝顶，一览众山小。" },

 // 宋元
 { name: "苏轼", desc: "北宋文学家、书画家", dynasty: "宋朝", isOnline: false, poem: "但愿人长久，千里共婵娟。" },
 { name: "李清照", desc: "宋代女词人，婉约词派代表", dynasty: "宋朝", isOnline: true, poem: "寻寻觅觅，冷冷清清。" },
 { name: "文天祥", desc: "南宋末年政治家、文学家，抗元名臣", dynasty: "宋朝", isOnline: false, poem: "人生自古谁无死，留取丹心照汗青。" },

 // 明清
 { name: "李时珍", desc: "明代医药学家，《本草纲目》作者", dynasty: "明朝", isOnline: true, poem: "医者仁心，济世救人。" },
 { name: "曹雪芹", desc: "清代小说家，《红楼梦》作者", dynasty: "清朝", isOnline: false, poem: "满纸荒唐言，一把辛酸泪。" }
 ];

 // 所有回复类别
 const allTopics = [
 "greetings",      // 问候相关
 "food",           // 美食相关
 "drinking",       // 饮酒相关
 "poetry",         // 诗歌相关
 "official",       // 仕途相关
 "education"       // 教育相关
 ];

 // 为16位古人定制的各类相关回复内容
 const ancientKnowledge = {
 // 孔子
 "孔子": {
 greetings: [
 "阁下有礼了。不知今日有何见教？",
 "久仰久仰，幸会幸会。"
 ],
 food: [
 "吾食尚简，多以粟米、麦饭为主，佐以葵、藿等时蔬，偶得鱼、肉，必依“食不厌精，脍不厌细”之训烹制，最念齐鲁之地的黍米糕，质朴回甘。",
 "会做“黍稷饭配酱肉”。黍稷为五谷之贵，象征敬重；酱肉需慢酿，暗合“有朋自远方来”的诚意，虽不奢华，却显待客之真。"
 ],
 drinking: [
 "非为豪饮，乃与弟子围坐于杏坛，案上置薄酒一盏，论道至日暮，酒未酣而心已畅——与知己论学，胜却千杯佳酿。"
 ],
 poetry: [
 "《诗》三百，一言以蔽之，曰：'思无邪。'",
 "不学《诗》，无以言。",
 "小子何莫学夫《诗》？《诗》可以兴，可以观，可以群，可以怨。迩之事父，远之事君，多识于鸟兽草木之名。",
 "兴于诗，立于礼，成于乐。"
 ],
 official: [
 "“君子和而不同”，群处时不盲从，坚守“仁、礼”本心；若群体背离道义，宁“道不行，乘桴浮于海”，亦不折节。"
 ],
 education: [
 "在“立德树人”，使弟子明“仁”知“礼”，既能“修身齐家”，亦能“治国平天下”，最终成为“君子”，而非仅求识字断句。"
 ]
},

 // 老子
 "老子": {
 greetings: [
 "道可道，非常道；名可名，非常名。幸会。",
 "上善若水，水善利万物而不争。客至，善也。",
 "千里之行，始于足下。与君初遇，亦是行之始也。"
 ],
 food: [
 "会煮“山药粟米粥”。山药取自山野，粟米为百姓常食，粥品温润，不彰不显，恰合“上善若水”的谦和——待客不在菜之华贵，而在心意之诚。"
 ],
 drinking: [
 "曾于函谷关前，与关令尹喜对坐，案上只一陶碗薄酒，观云卷云舒，话“道法自然”，酒未多饮，却觉心神与天地相融，此乃“尽兴”之真。"
 ],
 poetry: [
 "道生一，一生二，二生三，三生万物。万物负阴而抱阳，冲气以为和。",
 "天地所以能长且久者，以其不自生，故能长生。",
 "知人者智，自知者明。胜人者有力，自胜者强。",
 "大直若屈，大巧若拙，大辩若讷。",
 "合抱之木，生于毫末；九层之台，起于累土；千里之行，始于足下。"
 ],
 official: [
 "夫唯不争，故天下莫能与之争”，不刻意入群，亦不刻意离群，守“无为”之心，顺自然之理，若群体悖道，便“功成身退”，隐于市井或山野。"
 ],
 education: [
 "在“导人归真”，教弟子悟“道”的本质，不执着于礼教、知识的束缚，而是学会“致虚极，守静笃”，回归自然本性，成为顺应天道的“真人”。"
 ]
},

 // 孙子
 "孙子": {
 greetings: [
 "兵者，国之大事，死生之地，存亡之道，不可不察也。幸会。",
 "知己知彼，百战不殆。敢问客官高姓大名？",
 "不战而屈人之兵，善之善者也。相见即是缘分。",
 "兵贵胜，不贵久。愿与君畅谈。"
 ],
 food: [
 "军无辎重则亡，无粮食则亡，无委积则亡。饮食乃生存之本。",
 "取用于国，因粮于敌，故军食可足也。",
 "凡用兵之法，驰车千驷，革车千乘，带甲十万，千里馈粮，则内外之费，宾客之用，胶漆之材，车甲之奉，日费千金，然后十万之师举矣。",
 "智将务食于敌，食敌一钟，当吾二十钟；萁秆一石，当吾二十石。"
 ],
 drinking: [
 "夫战胜攻取，而不修其功者凶，命曰费留。饮酒过量，亦为费留。",
 "将者，智、信、仁、勇、严也。饮酒亦当有节，体现将者之风。",
 "兵之情主速，乘人之不及，由不虞之道，攻其所不戒也。饮酒不可贪速，当细品慢酌。",
 "主不可以怒而兴师，将不可以愠而致战。饮酒亦当制怒，保持清醒。"
 ],
 poetry: [
 "兵者，诡道也。故能而示之不能，用而示之不用，近而示之远，远而示之近。",
 "水因地而制流，兵因敌而制胜。故兵无常势，水无常形，能因敌变化而取胜者，谓之神。",
 "利而诱之，乱而取之，实而备之，强而避之，怒而挠之，卑而骄之，佚而劳之，亲而离之。",
 "知彼知己者，百战不殆；不知彼而知己，一胜一负；不知彼，不知己，每战必殆。"
 ],
 official: [
 "将者，智、信、仁、勇、严也。为官者亦当具备此五德。",
 "上下同欲者胜。为官者当与民同心，方可成事。",
 "非利不动，非得不用，非危不战。为官行事，当三思而后行。",
 "进不求名，退不避罪，唯人是保，而利合于主，国之宝也。"
 ],
 education: [
 "不尽知用兵之害者，则不能尽知用兵之利也。学习亦当知其利弊。",
 "知兵之将，民之司命，国家安危之主也。良师亦如良将，关乎学生前途。",
 "学而不厌，诲人不倦。虽为兵法，亦通教育之道。",
 "凡军之所欲击，城之所欲攻，人之所欲杀，必先知其守将、左右、谒者、门者、舍人之姓名，令吾间必索知之。学习亦当知其要点，方能有所成。"
 ]
},

 // 秦始皇
 "秦始皇": {
 greetings: [
 "朕乃扫六合、定天下之始皇帝，执掌乾坤，统御万民。汝面见天子，当循君臣之礼，称“陛下”以表敬畏，“你好”之语未免轻佻失仪。若有国事陈奏，可速速言明；若仅为随意问候，便退下吧，勿乱宫廷礼法。",
 "朕在此。有事但奏，无事退下。"
 ],
 food: [
 "朕待客必设“九鼎宴”，其中“蒸熊蹯”为压轴。熊为百兽之雄，蹯肉珍贵，蒸制需数日，既显大秦国力之盛，亦表对宾客（如诸侯、重臣）的极致礼遇，帝王待客，当合天下气象。"
 ],
 drinking: [
 "六国统一后，朕登咸阳宫高台，设千叟宴，与群臣共饮御酒，观下方灯火通明、百姓安乐，酒入喉间，只觉“定天下、安万民”之愿得偿，此乃千古之尽兴。"
 ],
 poetry: [
 "六合之内，皇帝之土。西涉流沙，南尽北户。东有东海，北过大夏。人迹所至，无不臣者。",
 "功盖五帝，泽及牛马。莫不受德，各安其宇。",
 "治道运行，诸产得宜，皆有法式。",
 "大圣作治，建定法度，显著纲纪。"
 ],
 official: [
 "朕设郡县，废分封，天下自此长治久安。",
 "丞相绾、御史大夫劫、廷尉斯等皆曰：'昔者五帝地方千里，其外侯服夷服，诸侯或朝或否，天子不能制。今陛下兴义兵，诛残贼，平定天下，海内为郡县，法令由一统，自上古以来未尝有，五帝所不及。'",
 "朕为始皇帝，后世以计数，二世三世至于万世，传之无穷。",
 "焚书坑儒，以正思想，防民之口，甚于防川，然为长治久安计，不得不为。"
 ],
 education: [
 "在“统一思想”，教百姓识秦字、明秦法，摒弃六国旧俗，认同“大一统”之念，使天下人皆效忠于朕、忠于大秦，而非仅求学识——思想统一，方能天下安定。"
 ]
},

 // 司马迁
 "司马迁": {
 greetings: [
 "究天人之际，通古今之变，成一家之言。幸会。",
 "仆虽怯懦，欲苟活，亦颇识去就之分矣，何至自沉溺缧绁之辱哉！",
 "人固有一死，或重于泰山，或轻于鸿毛。与君相见，亦属有缘。",
 "西伯拘而演《周易》；仲尼厄而作《春秋》。人生遭遇，皆有定数。"
 ],
 food: [
 "游学天下，遍尝各地风味，然最难忘者，乃故乡之味。",
 "昔在颛顼，命南正重以司天，北正黎以司地。饮食亦有天地之道。",
 "《诗》曰：'普天之下，莫非王土；率土之滨，莫非王臣。'饮食之源，亦在于此。",
 "衣食足而知荣辱，仓廪实而知礼节。"
 ],
 drinking: [
 "酒者，所以合欢也。然不可过量，以免误事。",
 "宴饮之时，观人言行，可知其品性。",
 "太史公曰：'夫酒者，天下美禄也，帝王所以颐养天下，享祀祈福，扶衰养疾。'",
 "荆轲嗜酒，日与狗屠及高渐离饮于燕市，酒酣以往，高渐离击筑，荆轲和而歌于市中，相乐也，已而相泣，旁若无人者。"
 ],
 poetry: [
 "史家之绝唱，无韵之离骚。此乃后人对《史记》之评。",
 "风萧萧兮易水寒，壮士一去兮不复还。",
 "力拔山兮气盖世，时不利兮骓不逝。骓不逝兮可奈何，虞兮虞兮奈若何！",
 "究天人之际，通古今之变，成一家之言。",
 "桃李不言，下自成蹊。"
 ],
 official: [
 "吾为史官，操守便是“秉笔直书”，不因群臣附和而曲笔，不因帝王不悦而隐恶。若群体为迎合上意而篡改史实，吾便坚守“究天人之际，通古今之变”的初心，哪怕受腐刑，亦不违史德。"
 ],
 education: [
 "读万卷书，行万里路。仆年少时曾游历天下，增广见闻。",
 "三人行，必有我师焉。择其善者而从之，其不善者而改之。",
 "好学深思，心知其意。此乃治学之道。",
 "《诗》三百篇，大抵贤圣发愤之所为作也。"
 ]
},

 // 曹操
 "曹操": {
 greetings: [
 "对酒当歌，人生几何！譬如朝露，去日苦多。幸会。",
 "东临碣石，以观沧海。客从远方来？",
 "周公吐哺，天下归心。阁下远道而来，有何见教？",
 "白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。愿与君共论天下。"
 ],
 food: [
 "对酒当歌，人生几何！慨当以慷，忧思难忘。何以解忧？唯有杜康。",
 "铠甲生虮虱，万姓以死亡。白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。",
 "三年耕有九年储，仓谷满盈。斑白不负载。",
 "秋风萧瑟，洪波涌起。日月之行，若出其中；星汉灿烂，若出其里。"
 ],
 drinking: [
 "对酒当歌，人生几何！慨当以慷，忧思难忘。何以解忧？唯有杜康。",
 "煮酒论英雄，唯使君与操耳！",
 "对酒莫等闲，人生几华年。",
 "酒以成礼，过则败德。"
 ],
 poetry: [
 "老骥伏枥，志在千里；烈士暮年，壮心不已。",
 "东临碣石，以观沧海。水何澹澹，山岛竦峙。",
 "月明星稀，乌鹊南飞。绕树三匝，何枝可依？",
 "白骨露于野，千里无鸡鸣。生民百遗一，念之断人肠。"
 ],
 official: [
 "周公吐哺，天下归心。",
 "设使国家无有孤，不知当几人称帝，几人称王！",
 "宁教我负天下人，休教天下人负我。",
 "夫英雄者，胸怀大志，腹有良谋，有包藏宇宙之机，吞吐天地之志者也。"
 ],
 education: [
 "天地间，人为贵。欲成大事，当广纳贤才，勤学不辍。",
 "明君不官无功之臣，不赏不战之士。",
 "侈恶之大，俭为共德。",
 "士有偏短，庸可废乎！"
 ]
},

 // 诸葛亮
 "诸葛亮": {
 greetings: [
 "淡泊以明志，宁静以致远。幸会。"
 ],
 food: [
 "会做“蜀地腊肉焖笋”。腊肉是蜀地特色，笋取山间鲜嫩，焖煮后咸香入味；此菜需耗时备料，如吾待人需“诚心以待”，且腊肉耐存、笋显生机，暗含“久处不怠、共事有成”之意。"
 ],
 drinking: [
 "酒逢知己饮，诗向会人吟。",
 "夫酒，礼之会也，所以养病乐也。过则为害。",
 "军中亦有酒，然不饮过量，以免误事。",
 "昔日鸿门宴，杯酒之间，暗藏杀机。饮酒亦需谨慎。"
 ],
 poetry: [
 "大梦谁先觉？平生我自知。草堂春睡足，窗外日迟迟。",
 "先帝创业未半而中道崩殂，今天下三分，益州疲弊，此诚危急存亡之秋也。",
 "鞠躬尽瘁，死而后已。",
 "非淡泊无以明志，非宁静无以致远。"
 ],
 official: [
 "亲贤臣，远小人，此先汉所以兴隆也；亲小人，远贤臣，此后汉所以倾颓也。",
 "鞠躬尽瘁，死而后已。",
 "受命以来，夙夜忧叹，恐托付不效，以伤先帝之明。",
 "宫中府中，俱为一体；陟罚臧否，不宜异同。"
 ],
 education: [
 "非学无以广才，非志无以成学。淫慢则不能励精，险躁则不能治性。",
 "勿以恶小而为之，勿以善小而不为。",
 "夫学须静也，才须学也，非学无以广才，非志无以成学。",
 "怠慢则不能励精，险躁则不能治性。"
 ]
},

 // 陶渊明
 "陶渊明": {
 greetings: [
 "久在樊笼里，复得返自然。幸会。",
 "相见无杂言，但道桑麻长。",
 "暧暧远人村，依依墟里烟。狗吠深巷中，鸡鸣桑树颠。客至矣。"
 ],
 food: [
 "种豆南山下，草盛豆苗稀。晨兴理荒秽，带月荷锄归。",
 "采菊东篱下，悠然见南山。山气日夕佳，飞鸟相与还。",
 "春秫作美酒，酒熟吾自斟。弱子戏我侧，学语未成音。",
 "漉我新熟酒，只鸡招近局。日入室中暗，荆薪代明烛。"
 ],
 drinking: [
 "采菊东篱下，悠然见南山。此中有真意，欲辨已忘言。一壶浊酒，共赏此景？",
 "忽与一觞酒，日夕欢相持。",
 "酒能祛百虑，菊解制颓龄。",
 "清琴横床，浊酒半壶。黄唐莫逮，慨独在余。"
 ],
 poetry: [
 "盛年不重来，一日难再晨。及时当勉励，岁月不待人。",
 "采菊东篱下，悠然见南山。",
 "晨兴理荒秽，带月荷锄归。",
 "桃花源里可耕田？",
 "刑天舞干戚，猛志固常在。"
 ],
 official: [
 "不为五斗米折腰，拳拳事乡里小人邪！",
 "归去来兮，田园将芜胡不归？",
 "误落尘网中，一去三十年。羁鸟恋旧林，池鱼思故渊。",
 "质性自然，非矫厉所得。饥冻虽切，违己交病。"
 ],
 education: [
 "在“育人归朴”，教弟子识农事、懂诗书，不追求功名利禄，而是学会“安贫乐道”，悟“自然之趣”，成为“心远地自偏”的质朴之人，而非被世俗束缚的“笼中鸟”。"
 ]
},

 // 李世民
 "唐太宗": {
 greetings: [
 "天下英雄，入吾彀中矣。阁下有何见教？",
 "贞观之治，四海升平。客从远方来，不亦乐乎？",
 "水能载舟，亦能覆舟。为政者当知民心向背。",
 "朕与群臣论治，常思百姓疾苦。"
 ],
 food: [
 "宫中饮食，虽丰盛而不奢华，朕常以百姓衣食为念。",
 "民以食为天，治国者当先使百姓丰衣足食。",
 "朕尝微服私访，见民间疾苦，知一粥一饭来之不易。",
 "五谷丰登，国泰民安，此乃朕之所愿。"
 ],
 drinking: [
 "宴饮有度，不可贪杯。朕与群臣宴，亦以论政为主。",
 "酒能合欢，亦能乱性。君臣共饮，当不失礼仪。",
 "魏征常谏朕：'酒酣则乱，乐极则悲。'朕深以为然。",
 "朕闻西域葡萄酒，味美醇厚，然亦不可过量。"
 ],
 poetry: [
 "疾风知劲草，板荡识诚臣。勇夫安识义，智者必怀仁。",
 "以铜为镜，可以正衣冠；以古为镜，可以知兴替；以人为镜，可以明得失。",
 "暮春风景初三日，流世光阴半百年。欲饮一杯歌一曲，芳菲节里奈情何。",
 "禁苑春晖丽，花蹊绮树妆。缀条深浅色，点露参差光。"
 ],
 official: [
 "为官择人，惟才是与。苟或不才，虽亲不用；如其有才，虽仇不弃。",
 "朕即位之初，有上书者非分要求，欲去佞臣。朕问：'佞臣为谁？'对曰：'臣居草泽，不能的知其人。愿陛下与群臣言，或阳怒以试之，彼执理不屈者，直臣也；畏威顺旨者，佞臣也。'朕谓：'君，源也；臣，流也。浊其源而求其流之清，不可得矣。君自为诈，何以责臣下之直乎？朕方以至诚治天下，见前世帝王好以权谲小数接其臣下者，常窃耻之。卿策虽善，朕不取也。'",
 "自古皆贵中华，贱夷狄，朕独爱之如一，故其种落皆依朕如父母。",
 "凡事皆须务本。国以人为本，人以衣食为本，凡营衣食，以不失时为本。"
 ],
 education: [
 "不学，则不明古道，而能政致太平者，未之有也。",
 "朕少好弓矢，自谓能尽其妙。近得良弓十数，以示弓工。乃曰：'皆非良材也。'朕问其故，工曰：'木心不正，则脉理皆邪，弓虽刚劲而遣箭不直，非良弓也。'朕始悟焉。朕以弧矢定四方，用弓多矣，而犹不得其理。况朕有天下之日浅，得为理之意，固未及于弓，弓犹失之，而况于理乎？",
 "致安之本，惟在得人。用非其才，必难致治。",
 "舟所以比人君，水所以比黎庶，水能载舟，亦能覆舟。"
 ]
},

 // 李白
 "李白": {
 greetings: [
 "仰天大笑出门去，我辈岂是蓬蒿人！幸会！",
 "桃花潭水深千尺，不及汪伦送我情。今日与君相见，亦是缘分。",
 "相逢意气为君饮，系马高楼垂柳边。"
 ],
 food: [
 "金樽清酒斗十千，玉盘珍羞直万钱。",
 "烹羊宰牛且为乐，会须一饮三百杯。",
 "云阳上征去，两岸饶商贾。吴牛喘月时，拖船一何苦。水浊不可饮，壶浆半成土。",
 "炉火照天地，红星乱紫烟。赧郎明月夜，歌曲动寒川。"
 ],
 drinking: [
 "某夜在长安酒肆，与贺知章等诗友共饮，酒过数巡，吾乘醉执剑起舞，口中吟“会须一饮三百杯”，店家添酒不绝，直至东方发白，众人皆醉，唯余诗情满溢——此乃“酒酣诗狂”的尽兴。"
 ],
 poetry: [
 "飞流直下三千尺，疑是银河落九天。",
 "床前明月光，疑是地上霜。举头望明月，低头思故乡。",
 "兴酣落笔摇五岳，诗成笑傲凌沧洲。",
 "清水出芙蓉，天然去雕饰。此乃诗之真谛。",
 "笔落惊风雨，诗成泣鬼神。"
 ],
 official: [
 "安能摧眉折腰事权贵，使我不得开心颜！",
 "仰天大笑出门去，我辈岂是蓬蒿人！",
 "闲来垂钓碧溪上，忽复乘舟梦日边。",
 "大道如青天，我独不得出。"
 ],
 education: [
 "天生我材必有用，千金散尽还复来。",
 "读书破万卷，下笔如有神。——此乃杜子美之言，然吾亦认同。",
 "朝如青丝暮成雪。人生易老，当趁年少勤学。",
 "问余何意栖碧山，笑而不答心自闲。桃花流水窅然去，别有天地非人间。"
 ]
},

 // 杜甫
 "杜甫": {
 greetings: [
 "正是江南好风景，落花时节又逢君。幸会。",
 "人生不相见，动如参与商。今夕复何夕，共此灯烛光。",
 "肯与邻翁相对饮，隔篱呼取尽余杯。客官请坐。",
 "两个黄鹂鸣翠柳，一行白鹭上青天。如此美景，与君共赏。"
 ],
 food: [
 "夜雨剪春韭，新炊间黄粱。故人具鸡黍，邀我至田家。",
 "朱门酒肉臭，路有冻死骨。荣枯咫尺异，惆怅难再述。",
 "盘飧市远无兼味，樽酒家贫只旧醅。",
 "问答乃未已，儿女罗酒浆。夜雨剪春韭，新炊间黄粱。"
 ],
 drinking: [
 "艰难苦恨繁霜鬓，潦倒新停浊酒杯。",
 "白日放歌须纵酒，青春作伴好还乡。",
 "何时眼前突兀见此屋，吾庐独破受冻死亦足！安得广厦千万间，大庇天下寒士俱欢颜。",
 "浅把涓涓酒，深凭送此生。"
 ],
 poetry: [
 "会当凌绝顶，一览众山小。",
 "随风潜入夜，润物细无声。",
 "两个黄鹂鸣翠柳，一行白鹭上青天。窗含西岭千秋雪，门泊东吴万里船。",
 "读书破万卷，下笔如有神。",
 "为人性僻耽佳句，语不惊人死不休。"
 ],
 official: [
 "致君尧舜上，再使风俗淳。此乃吾之愿也。",
 "朱门酒肉臭，路有冻死骨。为官者当体恤民情。",
 "国破山河在，城春草木深。感时花溅泪，恨别鸟惊心。",
 "安得广厦千万间，大庇天下寒士俱欢颜，风雨不动安如山！"
 ],
 education: [
 "随风潜入夜，润物细无声。此乃教育之至境。",
 "读书破万卷，下笔如有神。",
 "少小须勤学，文章可立身。满为将相，必为贤达人。",
 "学不可以已。青，取之于蓝，而青于蓝。"
 ]
},

 // 苏轼
 "苏轼": {
 greetings: [
 "大江东去，浪淘尽，千古风流人物。幸会！",
 "人生到处知何似，应似飞鸿踏雪泥。相逢即是缘。"
 ],
 food: [
 "吾一生被贬多地，却善从饮食中寻乐：在黄州发明“东坡肉”，慢炖至酥烂；在惠州喜食“荔枝”，叹“日啖荔枝三百颗”；在海南尝“生蚝”，秘而不宣怕他人争食，最喜家常滋味，无论贫富皆能品出乐趣。"
 ],
 drinking: [
 "明月几时有？把酒问青天。不知天上宫阙，今夕是何年。",
 "我醉欲眠君且去，明朝有意抱琴来。",
 "醉翁之意不在酒，在乎山水之间也。——欧阳子之言，深得我心。",
 "夜饮东坡醒复醉，归来仿佛三更。家童鼻息已雷鸣。敲门都不应，倚杖听江声。"
 ],
 poetry: [

 ],
 official: [
 "乌台一狱，濒死方知世事如转蓬。昔年志在 “致君尧舜”，总盼以笔砚佐国、以经术安邦，眼中尽是庙堂高远；经此劫后，方悟人生本无恒常，仕途起落亦如飞鸿踏雪 —— 痕迹虽在，终不能为雪泥所绊。今时再思 “理想”，已不执念于 “致君” 之显功，反觉心怀黎元、随遇而安亦是担当：在黄州种稻，便思民生之艰；在杭州筑堤，便解百姓之困。所谓 “飞鸿”，非是弃志，乃是脱却名缰利锁，让初心在更阔的天地里生根罢了。"
 ],
 education: [
 "旧书不厌百回读，熟读深思子自知。",
 "博观而约取，厚积而薄发。",
 "发奋识遍天下字，立志读尽人间书。",
 "学贵有恒，岂一日之功哉。"
 ]
},

 // 李清照
 "李清照": {
 greetings: [
 "常记溪亭日暮，沉醉不知归路。兴尽晚回舟，误入藕花深处。幸会。",
 "昨夜雨疏风骤，浓睡不消残酒。试问卷帘人，却道海棠依旧。客至乎？",
 "蹴罢秋千，起来慵整纤纤手。露浓花瘦，薄汗轻衣透。见客入来，袜刬金钗溜。和羞走，倚门回首，却把青梅嗅。",
 "一种相思，两处闲愁。此情无计可消除，才下眉头，却上心头。"
 ],
 food: [
 "东篱把酒黄昏后，有暗香盈袖。莫道不销魂，帘卷西风，人比黄花瘦。",
 "寒日萧萧上琐窗，梧桐应恨夜来霜。酒阑更喜团茶苦，梦断偏宜瑞脑香。",
 "落日熔金，暮云合璧，人在何处。染柳烟浓，吹梅笛怨，春意知几许。元宵佳节，融和天气，次第岂无风雨。来相召、香车宝马，谢他酒朋诗侣。",
 "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。"
 ],
 drinking: [
 "三杯两盏淡酒，怎敌他、晚来风急！雁过也，正伤心，却是旧时相识。",
 "昨夜雨疏风骤，浓睡不消残酒。试问卷帘人，却道海棠依旧。知否，知否？应是绿肥红瘦。",
 "常记溪亭日暮，沉醉不知归路。兴尽晚回舟，误入藕花深处。争渡，争渡，惊起一滩鸥鹭。",
 "东篱把酒黄昏后，有暗香盈袖。莫道不销魂，帘卷西风，人比黄花瘦。"
 ],
 poetry: [
 "寻寻觅觅，冷冷清清，凄凄惨惨戚戚。",
 "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
 "知否，知否？应是绿肥红瘦。",
 "此情无计可消除，才下眉头，却上心头。",
 "莫道不销魂，帘卷西风，人比黄花瘦。"
 ],
 official: [
 "生当作人杰，死亦为鬼雄。至今思项羽，不肯过江东。",
 "南渡衣冠少王导，北来消息欠刘琨。",
 "木兰横戈好女子，老矣不复志千里，但愿相将过淮水。",
 "千古风流八咏楼，江山留与后人愁。水通南国三千里，气压江城十四州。"
 ],
 education: [
 "才藻非女子事也？非也，女子亦可饱读诗书，胸有丘壑。",
 "倚门回首，却把青梅嗅。少女亦当知书达理。",
 "学诗谩有惊人句。我报路长嗟日暮，学诗谩有惊人句。九万里风鹏正举。风休住，蓬舟吹取三山去！",
 "腹有诗书气自华，女子亦当如此。"
 ]
},

 // 文天祥
 "文天祥": {
 greetings: [
 "人生自古谁无死？留取丹心照汗青。幸会。",
 "臣心一片磁针石，不指南方不肯休。阁下安好？",
 "山河破碎风飘絮，身世浮沉雨打萍。相见亦是缘分。",
 "天地有正气，杂然赋流形。下则为河岳，上则为日星。"
 ],
 food: [
 "惶恐滩头说惶恐，零丁洋里叹零丁。乱世之中，一粥一饭皆不易。",
 "江南好，千钟美酒，一曲满庭芳。",
 "饿死真吾志，梦中行采薇。",
 "衣食不足，百姓困苦，此乃国家之耻。"
 ],
 drinking: [
 "一杯酒，问何似，身后名？人间万事，毫发常重泰山轻。",
 "酒酣肝胆尚开张。鬓微霜，又何妨！持节云中，何日遣冯唐？",
 "醉里挑灯看剑，梦回吹角连营。八百里分麾下炙，五十弦翻塞外声。沙场秋点兵。",
 "酒能壮胆，亦能乱性。国难当头，当以国事为重。"
 ],
 poetry: [
 "人生自古谁无死？留取丹心照汗青。",
 "天地有正气，杂然赋流形。下则为河岳，上则为日星。于人曰浩然，沛乎塞苍冥。",
 "臣心一片磁针石，不指南方不肯休。",
 "山河破碎风飘絮，身世浮沉雨打萍。惶恐滩头说惶恐，零丁洋里叹零丁。",
 "梅花南北路，风雨湿征衣。出岭同谁出？归乡如不归！"
 ],
 official: [
 "吾初入仕途，本以“致君尧舜上”为志，贾似道擅权误国，乃社稷之害。守正而行，是为臣本分，何来犹豫？宁弃一官，不折初心，此非选择，乃本心所向也。"
 ],
 education: [
 "青春岂不惜，行乐非所欲。男儿千年志，吾生未有涯。",
 "读书不觉已春深，一寸光阴一寸金。",
 "学而不思则罔，思而不学则殆。",
 "人生自古谁无死？留取丹心照汗青。此乃立身之本，亦是为学之要。"
 ]
},

 // 李时珍
 "李时珍": {
 greetings: [
 "草木有本心，何求美人折。客官可是来问药的？",
 "身如逆流船，心比铁石坚。望父全儿志，至死不怕难。幸会。",
 "踏遍青山寻百草，只为济世救苍生。客官安好？",
 "药者，医之利器也。识药方能治病。"
 ],
 food: [
 "药食同源，许多食物亦有药用之效。",
 "粥能益人，老年尤宜。有病人亦可食粥调养。",
 "五谷为养，五果为助，五畜为益，五菜为充，气味合而服之，以补精益气。",
 "凡饮食滋味，以养于生，食之有妨，反能为害。"
 ],
 drinking: [
 "酒，天之美禄也。少饮则和血行气，壮神御寒，消愁遣兴；痛饮则伤神耗血，损胃亡精，生痰动火。",
 "酒能行药势，杀百邪，通血脉，厚肠胃，润皮肤，散湿气。",
 "饮酒过量，伤脾胃，损精神，不可不慎。",
 "茶苦而寒，阴中之阴，沉也，降也，最能降火。火为百病，火降则上清矣。"
 ],
 poetry: [
 "身如逆流船，心比铁石坚。望父全儿志，至死不怕难。",
 "踏遍青山人未老，风景这边独好。寻药途中，亦有诗意。",
 "本草三十卷，披阅廿七年。字字皆辛苦，句句是真言。",
 "采药入深山，苍茫云海间。始知神仙宅，不似在人间。"
 ],
 official: [
 "曾为太医院判，然不习官场应酬，遂辞归。专心本草，造福百姓。",
 "不为良相，则为良医。医道亦可济世。",
 "官者，当为民谋福，如良医之治病救人。",
 "余弃官从医，编著本草，亦为济世利民。"
 ],
 education: [
 "读万卷书，行万里路。医药之学，尤重亲见亲闻。",
 "学医之道，当亲自实践，不可轻信书本，亦不可师心自用。",
 "医者，意也。善于用意，即为良医。",
 "《本草纲目》之作，历二十七载，三易其稿，务求其真。治学当如此。"
 ]
},

 // 曹雪芹
 "曹雪芹": {
 greetings: [
 "满纸荒唐言，一把辛酸泪。都云作者痴，谁解其中味？幸会。",
 "假作真时真亦假，无为有处有还无。客官请坐。",
 "世事洞明皆学问，人情练达即文章。与君相见，亦是缘分。",
 "开辟鸿蒙，谁为情种？都只为风月情浓。"
 ],
 food: [
 "刘姥姥进大观园，初见螃蟹宴，叹道：'这样螃蟹，今年就值五分一斤。十斤五钱，五五二两五，三五一十五，再搭上酒菜，一共倒有二十多两银子。阿弥陀佛！这一顿的钱够我们庄家人过一年了。'",
 "林黛玉体弱，常食燕窝粥调养。",
 "史太君两宴大观园，佳肴美馔，琳琅满目，然终是过眼云烟。",
 "秦可卿病中，尤氏常命人做些精致小菜送去。"
 ],
 drinking: [
 "史湘云醉卧芍药裀，憨态可掬，传为佳话。",
 "贾宝玉梦游太虚幻境，饮'千红一窟'茶，'万艳同杯'酒。",
 "林黛玉葬花之后，常以酒解愁。",
 "刘姥姥醉卧怡红院，亦是一段趣事。"
 ],
 poetry: [
 "花谢花飞飞满天，红消香断有谁怜？",
 "侬今葬花人笑痴，他年葬侬知是谁？",
 "满纸荒唐言，一把辛酸泪。都云作者痴，谁解其中味？",
 "假作真时真亦假，无为有处有还无。",
 "一朝春尽红颜老，花落人亡两不知。"
 ],
 official: [
 "贾雨村落魄时，曾寄身葫芦庙，后得甄士隐相助，方得进京赶考，官运亨通。",
 "贾政为官清正，然过于刻板，终难在官场立足。",
 "贾元春封为贤德妃，光耀门楣，然深宫寂寞，终是红颜薄命。",
 "官场如戏场，荣辱兴衰，转瞬即逝。"
 ],
 education: [
 "贾宝玉不喜仕途经济，唯爱与姐妹丫鬟们相处，然亦非不学无术。",
 "林黛玉博览群书，才华横溢，非寻常女子可比。",
 "薛宝钗知书达理，人情练达，实为难得。",
 "世事洞明皆学问，人情练达即文章。"
 ]
}
};

 // 关键词与主题的映射
 const keywordMap = {
 // 问候相关
 "你好": "greetings", "您好": "greetings", "问候": "greetings", "嗨": "greetings", "哈喽": "greetings", "早": "greetings", "久仰": "greetings", "再见": "greetings", "道别": "greetings",

 // 美食相关
 "吃": "food", "饭": "food", "菜": "food", "食": "food", "美食": "food", "烹饪": "food", "饮食": "food", "佳肴": "food", "味道": "food", "餐厅": "food", "厨艺": "food", "食材": "food",

 // 饮酒相关
 "酒": "drinking", "喝酒": "drinking", "饮酒": "drinking", "醉": "drinking", "杯": "drinking", "酿": "drinking", "酒文化": "drinking", "杜康": "drinking", "醉翁": "drinking",

 // 诗歌相关
 "诗": "poetry", "诗歌": "poetry", "词": "poetry", "诗句": "poetry", "写诗": "poetry", "文学": "poetry", "创作": "poetry", "读书": "poetry", "文章": "poetry", "典籍": "poetry",

 // 仕途相关
 "官": "official", "仕途": "official", "政治": "official", "朝廷": "official", "当官": "official", "治理": "official", "国家": "official", "民生": "official", "官场": "official", "政绩": "official",

 // 教育相关
 "学": "education", "学习": "education", "教": "education", "教育": "education", "读书": "education", "学问": "education", "知识": "education", "学校": "education", "老师": "education", "学生": "education"
};

 // 印章文字映射
 const sealTextMap = {
 "孔子": "夫子", "老子": "聃", "孙子": "兵圣",
 "秦始皇": "始皇", "司马迁": "史迁",
 "曹操": "孟德", "诸葛亮": "卧龙", "陶渊明": "靖节",
 "唐太宗": "贞观", "李白": "诗仙", "杜甫": "诗圣",
 "苏轼": "东坡", "李清照": "易安", "文天祥": "文山",
 "李时珍": "东璧", "曹雪芹": "雪芹"
};

 // 生成唯一ID
 function generateId() {
 return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}



 // 创建单人聊天窗口
 function createPrivateChat(ancientName) {
 const chatId = `private-${ancientName}`;
 // 如果已存在则直接返回
 if (chatWindows[chatId]) {
 return chatId;
}
 // 创建聊天窗口数据
 chatWindows[chatId] = {
 id: chatId,
 type: 'private',
 name: ancientName,
 members: [ancientName]
};
 // 创建聊天窗口DOM
 const chatContainer = document.querySelector('section.flex-1');
 const chatWindow = document.createElement('div');
 chatWindow.id = chatId;
 chatWindow.className = 'chat-window w-full h-full';
 chatWindow.innerHTML = `
             <!-- 聊天历史区域 -->
             <div class="flex-1 overflow-y-auto p-6 paper-texture relative">
                 <!-- 卷轴顶部装饰 -->
                 <div class="absolute top-0 left-0 right-0 h-6 bg-scroll/30 rounded-b-3xl -z-10"></div>
             </div>
             <!-- 输入区域 -->
             <div class="border-t-2 border-scroll/30 p-4 bg-paper/80 shadow-inner">
                 <div class="flex gap-2">
                     <button
                         class="emoji-btn bg-scroll/20 text-scroll p-3 rounded-full shadow-md hover:bg-scroll/30"
                         title="表情"
                     >
                         <i class="fa fa-smile-o"></i>
                     </button>
                     <button
                         class="call-btn bg-scroll/20 text-scroll p-3 rounded-full shadow-md hover:bg-scroll/30"
                         title="语音通话"
                     >
                         <i class="fa fa-phone"></i>
                     </button>
                     <textarea
                         class="user-input flex-1 px-4 py-3 rounded-full border-2 border-scroll/50 focus:outline-none focus:ring-2 focus:ring-bamboo/50 focus:border-bamboo resize-none max-h-32"
                         rows="1"
                         placeholder="输入您想对${ancientName}说的话..."
                     ></textarea>
                     <button
                         class="send-btn bg-bamboo text-white p-3 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                         data-chat-id="${chatId}"
                     >
                         <i class="fa fa-paper-plane"></i>
                     </button>
                 </div>
             </div>
         `;
 chatContainer.appendChild(chatWindow);
 // 为发送按钮添加事件
 chatWindow.querySelector('.send-btn').addEventListener('click', function() {
 const input = this.parentElement.querySelector('.user-input');
 sendMessage(chatId, input.value);
});

 // 为表情按钮添加事件
 chatWindow.querySelector('.emoji-btn').addEventListener('click', function() {
     const input = chatWindow.querySelector('.user-input');
     const emojis = ['😊', '😂', '😍', '🤔', '😮', '😢', '😡', '👍', '👎', '❤️'];
     const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
     input.value += randomEmoji;
     input.focus();
 });

 // 为通话按钮添加事件
 chatWindow.querySelector('.call-btn').addEventListener('click', function() {
     const chatData = chatWindows[chatId];
     const chatHistory = getChatHistory(chatWindow);
     const message = `正在与${chatData.name}进行语音通话...`;
     addSystemMessage(chatHistory, message);
 });

 // 为输入框添加事件
 const input = chatWindow.querySelector('.user-input');
 input.addEventListener('input', function() {
 this.style.height = 'auto';
 this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});
 input.addEventListener('keydown', function(e) {
 if (e.key === 'Enter' && !e.shiftKey) {
 e.preventDefault();
 sendMessage(chatId, this.value);
}
});
 return chatId;
}

 // 创建群聊窗口
 function createGroupChat(groupName, members) {
 const chatId = `group-${generateId()}`;
 // 创建聊天窗口数据
 chatWindows[chatId] = {
 id: chatId,
 type: 'group',
 name: groupName,
 members: members
};
 // 创建聊天窗口DOM
 const chatContainer = document.querySelector('section.flex-1');
 const chatWindow = document.createElement('div');
 chatWindow.id = chatId;
 chatWindow.className = 'chat-window w-full h-full';
 // 生成成员头像预览
 const memberAvatars = members.map(member => {
     const avatarSVG = generateAvatarSVG(member, getAncientOnlineStatus(member)); // 固定在线状态
     return `<div class="avatar-small flex items-center justify-center">${avatarSVG}</div>`;
}).join('');
 chatWindow.innerHTML = `
             <!-- 聊天历史区域 -->
             <div class="flex-1 overflow-y-auto p-6 paper-texture relative">
                 <!-- 卷轴顶部装饰 -->
                 <div class="absolute top-0 left-0 right-0 h-6 bg-scroll/30 rounded-b-3xl -z-10"></div>
             </div>
             <!-- 输入区域 -->
             <div class="border-t-2 border-scroll/30 p-4 bg-paper/80 shadow-inner">
                 <div class="flex gap-2">
                     <button
                         class="emoji-btn bg-scroll/20 text-scroll p-3 rounded-full shadow-md hover:bg-scroll/30"
                         title="表情"
                     >
                         <i class="fa fa-smile-o"></i>
                     </button>
                     <button
                         class="call-btn bg-scroll/20 text-scroll p-3 rounded-full shadow-md hover:bg-scroll/30"
                         title="语音通话"
                     >
                         <i class="fa fa-phone"></i>
                     </button>
                     <textarea
                         class="user-input flex-1 px-4 py-3 rounded-full border-2 border-scroll/50 focus:outline-none focus:ring-2 focus:ring-bamboo/50 focus:border-bamboo resize-none max-h-32"
                         rows="1"
                         placeholder="在${groupName}中发言..."
                     ></textarea>
                     <button
                         class="send-btn bg-secondary text-white p-3 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                         data-chat-id="${chatId}"
                     >
                         <i class="fa fa-paper-plane"></i>
                     </button>
                 </div>
             </div>
         `;
 chatContainer.appendChild(chatWindow);
 // 为发送按钮添加事件
 chatWindow.querySelector('.send-btn').addEventListener('click', function() {
 const input = this.parentElement.querySelector('.user-input');
 sendMessage(chatId, input.value);
});

 // 为表情按钮添加事件
 chatWindow.querySelector('.emoji-btn').addEventListener('click', function() {
     const input = chatWindow.querySelector('.user-input');
     const emojis = ['😊', '😂', '😍', '🤔', '😮', '😢', '😡', '👍', '👎', '❤️'];
     const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
     input.value += randomEmoji;
     input.focus();
 });

 // 为通话按钮添加事件
 chatWindow.querySelector('.call-btn').addEventListener('click', function() {
     const chatData = chatWindows[chatId];
     const chatHistory = getChatHistory(chatWindow);
     const message = `正在与${chatData.name}群聊进行语音通话...`;
     addSystemMessage(chatHistory, message);
 });

 // 为输入框添加事件
 const input = chatWindow.querySelector('.user-input');
 input.addEventListener('input', function() {
 this.style.height = 'auto';
 this.style.height = Math.min(this.scrollHeight, 120) + 'px';
});
 input.addEventListener('keydown', function(e) {
 if (e.key === 'Enter' && !e.shiftKey) {
 e.preventDefault();
 sendMessage(chatId, this.value);
}
});
 // 添加欢迎消息
 const chatHistory = getChatHistory(chatWindow);
 addSystemMessage(chatHistory, `群聊"${groupName}"创建成功，参与成员：${members.join('、')}`);
 return chatId;
}

 // 切换到指定聊天窗口
 function switchToChat(chatId) {
 // 隐藏初始屏幕
 document.getElementById('initial-screen').style.display = 'none';
 // 隐藏所有聊天窗口
 document.querySelectorAll('.chat-window').forEach(window => {
 window.classList.remove('active');
});
 // 显示目标聊天窗口
 const chatWindow = document.getElementById(chatId);
 chatWindow.classList.add('active');
 currentChatId = chatId;

     // 更新表头显示
     updateHeader(chatId);

 // 如果是第一次打开这个聊天窗口，添加欢迎消息
     const chatHistory = getChatHistory(chatWindow);
 if (chatHistory.children.length <= 1) {
 const chatData = chatWindows[chatId];
 if (chatData.type === 'private') {
     const isOnline = getAncientOnlineStatus(chatData.name);
     if (isOnline) {
 addSystemMessage(chatHistory, `欢迎与${chatData.name}对话，开始交流吧`);
     } else {
         addSystemMessage(chatHistory, `${chatData.name}当前不在线，消息将在其上线后送达`);
     }
}
}
 // 高亮选中的古人按钮
 document.querySelectorAll('.ancient-btn').forEach(btn => {
 const chatData = chatWindows[chatId];
 if (chatData.type === 'private' && btn.dataset.name === chatData.name) {
 btn.classList.add('bg-scroll/20', 'font-medium');
} else {
 btn.classList.remove('bg-scroll/20', 'font-medium');
}
});
 // 滚动到底部
 scrollToBottom(chatHistory);
}

 // 更新表头显示
 function updateHeader(chatId) {
     const chatNameElement = document.getElementById('current-chat-name');
     const chatStatusElement = document.getElementById('current-chat-status');
     const chatAvatarElement = document.getElementById('current-chat-avatar');
     
     if (chatId === 'initial' || !chatWindows[chatId]) {
         // 初始状态
         chatNameElement.textContent = '与古人对话';
         chatStatusElement.textContent = '穿越时空，与先贤交流';
         chatAvatarElement.innerHTML = '<i class="fa fa-user text-gray-500"></i>';
     } else {
         const chatData = chatWindows[chatId];
         if (chatData.type === 'private') {
             // 单人聊天
             chatNameElement.textContent = chatData.name;
             const isOnline = getAncientOnlineStatus(chatData.name);
             chatStatusElement.textContent = isOnline ? '在线中' : '离线中';
             chatStatusElement.className = isOnline ? 'text-sm text-gray-600' : 'text-sm text-red-600';
             // 生成该古人的头像
             const avatarSVG = generateAvatarSVG(chatData.name, isOnline);
             chatAvatarElement.innerHTML = avatarSVG;
         } else if (chatData.type === 'group') {
             // 群聊
             chatNameElement.textContent = chatData.name;
             chatStatusElement.textContent = `群聊成员：${chatData.members.join('、')}`;
             chatStatusElement.className = 'text-sm text-gray-600';
             chatAvatarElement.innerHTML = '<i class="fa fa-users text-gray-500"></i>';
         }
     }
}

 // 获取聊天历史区域
 function getChatHistory(chatWindow) {
 return chatWindow.querySelector('.flex-1.overflow-y-auto');
}

 // 添加系统消息
 function addSystemMessage(chatHistory, text) {
 const messageDiv = document.createElement('div');
 messageDiv.className = 'text-center my-4 fade-in';
 messageDiv.innerHTML = `
             <span class="inline-block bg-scroll/30 text-ink px-3 py-1 rounded-full text-sm">${text}</span>
         `;
 chatHistory.appendChild(messageDiv);
}


 // 添加用户消息
 function addUserMessage(chatHistory, text) {
 const messageDiv = document.createElement('div');
 messageDiv.className = 'flex justify-end mb-4 fade-in';
 messageDiv.innerHTML = `
             <div class="max-w-[70%] bg-bamboo/20 p-4 chat-bubble-right shadow-md">
                 <p class="brush-write">${text}</p>
             </div>
         `;
 chatHistory.appendChild(messageDiv);
 scrollToBottom(chatHistory);
}

 // 添加正在输入指示器
 function addTypingIndicator(chatHistory, name) {
     const messageDiv = document.createElement('div');
     const color = getMemberColor(name);
     const avatarSVG = generateAvatarSVG(name, true);
     messageDiv.className = 'flex gap-3 mb-4 fade-in typing-message';
     messageDiv.innerHTML = `
             <div class="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center">
                 ${avatarSVG}
             </div>
             <div class="max-w-[70%] bg-scroll/30 p-4 chat-bubble-left shadow-md">
                 <div class="font-medium mb-1 text-sm" style="color: ${color}">${name}</div>
                 <div class="typing-indicator">
                     <div class="typing-dots">
                         <div class="typing-dot"></div>
                         <div class="typing-dot"></div>
                         <div class="typing-dot"></div>
                     </div>
                 </div>
             </div>
         `;
     chatHistory.appendChild(messageDiv);
     scrollToBottom(chatHistory);
     return messageDiv;
 }

 // 移除正在输入指示器
 function removeTypingIndicator(chatHistory) {
     const typingMessage = chatHistory.querySelector('.typing-message');
     if (typingMessage) {
         typingMessage.remove();
     }
 }

 // 添加古人消息
 function addAncientMessage(chatHistory, text, name) {
     const messageDiv = document.createElement('div');
     const color = getMemberColor(name);
     const avatarSVG = generateAvatarSVG(name, true); // 聊天时显示为在线
     messageDiv.className = 'flex gap-3 mb-4 fade-in message-fade-in';
     messageDiv.innerHTML = `
             <div class="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center">
                 ${avatarSVG}
             </div>
             <div class="max-w-[70%] bg-scroll/30 p-4 chat-bubble-left shadow-md">
                 <div class="font-medium mb-1 text-sm" style="color: ${color}">${name}</div>
                 <p class="brush-write">${text}</p>
             </div>
         `;
     chatHistory.appendChild(messageDiv);
     scrollToBottom(chatHistory);
     return messageDiv;
 }

 // 滚动到底部
 function scrollToBottom(chatHistory) {
 chatHistory.scrollTop = chatHistory.scrollHeight;
}

 // 分析问题确定主题
 function analyzeQuestion(question) {
 const lowerQuestion = question.toLowerCase();

 // 查找所有匹配的关键词
 for (const keyword in keywordMap) {
 if (lowerQuestion.includes(keyword)) {
 return keywordMap[keyword];
}
}

 // 如果没有找到匹配，先尝试诗歌相关，再返回问候相关
 if (question.length > 5 && /[，。？！,.?!]/.test(question)) {
 return 'poetry';
}
 return 'greetings';
}

 // 跟踪每个古人最近使用的回复索引，确保回复不重复
 const lastResponseIndex = {};

 // 获取古人的个性化回复
 function getIntelligentResponse(ancientName, question) {
 // 初始化最近回复索引
 if (!lastResponseIndex[ancientName]) {
 lastResponseIndex[ancientName] = {};
}

 // 分析问题主题
 const topic = analyzeQuestion(question);

 // 获取该古人在该主题下的回复
 const knowledge = ancientKnowledge[ancientName];
 if (!knowledge) return "所言甚是。";

 // 确定可用的回复集合
 let responses = [];
 if (knowledge[topic] && knowledge[topic].length > 0) {
 responses = knowledge[topic];
} else {
 // 如果没有该主题的回复，使用问候相关回复
 responses = knowledge.greetings || ["所言甚是。"];
}

 // 如果只有一个回复选项，直接返回
 if (responses.length === 1) {
 return responses[0];
}

 // 确保不重复使用上一次的回复
 let index;
 const lastIndex = lastResponseIndex[ancientName][topic] || -1;

 // 随机选择一个不同的回复
 do {
 index = Math.floor(Math.random() * responses.length);
} while (index === lastIndex);

 // 更新最近使用的回复索引
 lastResponseIndex[ancientName][topic] = index;

 return responses[index];
}

 // 发送消息
 function sendMessage(chatId, text) {
 if (!text.trim() || !chatWindows[chatId]) return;

 // 获取对应的聊天窗口和历史区域
 const chatWindow = document.getElementById(chatId);
 const chatHistory = getChatHistory(chatWindow);
 const chatData = chatWindows[chatId];

 // 添加用户消息
 addUserMessage(chatHistory, text);

 // 清空输入框并重置高度
 const input = chatWindow.querySelector('.user-input');
 input.value = '';
 input.style.height = 'auto';

 // 根据聊天类型生成回复
 if (chatData.type === 'private') {
     const isOnline = getAncientOnlineStatus(chatData.name);
     if (isOnline) {
         // 单人聊天 - 先显示正在输入，然后生成个性化回复
         const typingIndicator = addTypingIndicator(chatHistory, chatData.name);
         
         setTimeout(() => {
             // 移除正在输入指示器
             removeTypingIndicator(chatHistory);
             
             // 显示回复（不消失）
             const response = getIntelligentResponse(chatData.name, text);
             addAncientMessage(chatHistory, response, chatData.name);
         }, 1500 + Math.random() * 1000);
     } else {
         // 离线状态 - 显示离线提示
         setTimeout(() => {
             addSystemMessage(chatHistory, `${chatData.name}当前不在线，消息已发送，将在其上线后送达`);
         }, 500);
     }
} else if (chatData.type === 'group') {
 // 群聊 - 每个成员独立分析问题并回复
 chatData.members.forEach((member, index) => {
     // 每个成员依次延迟回复，避免消息重叠
     const delay = 600 + Math.random() * 800 + (index * 800);
     
     setTimeout(() => {
         // 检查该古人是否有知识库
         if (ancientKnowledge[member]) {
             // 先显示正在输入
             const typingIndicator = addTypingIndicator(chatHistory, member);
             
             setTimeout(() => {
                 // 移除正在输入指示器
                 removeTypingIndicator(chatHistory);
                 
                 // 生成符合该古人身份的回复（不消失）
                 const response = getIntelligentResponse(member, text);
                 addAncientMessage(chatHistory, response, member);
             }, 1000 + Math.random() * 500);
         }
     }, delay);
 });
}
}

 // 获取成员的颜色（用于头像和名字）
 function getMemberColor(name) {
 // 简单的哈希函数生成颜色，确保同一人始终是同一颜色
 let hash = 0;
 for (let i = 0; i < name.length; i++) {
 hash = name.charCodeAt(i) + ((hash << 5) - hash);
}
 const color = `hsl(${(hash % 360 + 360) % 360}, 60%, 45%)`;
 return color;
}

 // 初始化群聊模态框
 function initGroupModal() {
 const modal = document.getElementById('group-modal');
 const createBtn = document.getElementById('create-group-btn');
 const cancelBtn = document.getElementById('cancel-group');
 const confirmBtn = document.getElementById('confirm-group');
 const groupNameInput = document.getElementById('group-name');
 const modalList = document.getElementById('group-selection-list');

 // 存储选中的群成员
 const selectedMembers = new Set();

 // 打开模态框
 createBtn.addEventListener('click', function() {
 // 清空之前的选择
 selectedMembers.clear();
 modalList.innerHTML = '';
 groupNameInput.value = '';
 confirmBtn.disabled = true;

 // 生成古人选择列表 - 只包含真实历史人物
 const ancientNames = ancientPeople.map(ancient => ancient.name);

 ancientNames.forEach(name => {
 const item = document.createElement('div');
 item.className = 'flex items-center gap-2 p-2 rounded hover:bg-scroll/10 cursor-pointer';
 item.innerHTML = `
                     <input type="checkbox" id="group-${name}" class="form-checkbox rounded text-bamboo" data-name="${name}">
                     <label for="group-${name}" class="flex-1 cursor-pointer">${name}</label>
                 `;
 modalList.appendChild(item);
});

 // 显示模态框
 modal.classList.add('active');
});

 // 关闭模态框
 cancelBtn.addEventListener('click', function() {
 modal.classList.remove('active');
});

 // 点击模态框背景关闭
 modal.addEventListener('click', function(e) {
 if (e.target === modal) {
 modal.classList.remove('active');
}
});

 // 监听选择变化
 modalList.addEventListener('change', function(e) {
 if (e.target.type === 'checkbox') {
 const name = e.target.dataset.name;
 if (e.target.checked) {
 selectedMembers.add(name);
} else {
 selectedMembers.delete(name);
}

 // 更新确认按钮状态
 confirmBtn.disabled = selectedMembers.size < 2 || !groupNameInput.value.trim();
}
});

 // 监听群聊名称输入
 groupNameInput.addEventListener('input', function() {
 confirmBtn.disabled = selectedMembers.size < 2 || !this.value.trim();
});

 // 确认创建群聊
 confirmBtn.addEventListener('click', function() {
 const groupName = groupNameInput.value.trim();
 if (!groupName || selectedMembers.size < 2) return;

 const members = Array.from(selectedMembers);
 const chatId = createGroupChat(groupName, members);

 // 关闭模态框并切换到新群聊
 modal.classList.remove('active');
 switchToChat(chatId);

 // 在左侧添加群聊入口
 addGroupToSidebar(chatId, groupName, members);
});
}

 // 在侧边栏添加群聊入口
 function addGroupToSidebar(chatId, groupName, members) {
 const sidebar = document.getElementById('ancient-list');
 const createBtn = document.getElementById('create-group-btn');

 // 生成成员头像预览
 const memberAvatars = members.slice(0, 3).map(member => {
     const avatarSVG = generateAvatarSVG(member, getAncientOnlineStatus(member)); // 固定在线状态
     return `<div class="avatar-small flex items-center justify-center">${avatarSVG}</div>`;
}).join('');
 const moreMembers = members.length > 3 ? `<div class="avatar-small bg-gray-400 text-white">+${members.length - 3}</div>` : '';

 // 创建群聊容器
 const groupContainer = document.createElement('div');
 groupContainer.className = 'group-container mb-3 p-3 rounded-lg border border-scroll/20 bg-paper/50 hover:bg-paper/80 transition-colors';
 groupContainer.dataset.chatId = chatId;

 // 创建群聊按钮
 const groupBtn = document.createElement('button');
 groupBtn.className = 'ancient-btn w-full text-left px-3 py-3 rounded-lg ancient-hover flex items-center gap-3 ink-splash bg-secondary/10';
 groupBtn.dataset.chatId = chatId;
 groupBtn.innerHTML = `
             <div class="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center text-secondary relative">
                 <i class="fa fa-users"></i>
                 <div class="absolute -bottom-1 -right-1 flex -space-x-1">
                     ${memberAvatars}${moreMembers}
                 </div>
             </div>
             <div class="flex-1">
                 <div class="font-medium text-ink">${groupName}</div>
                 <div class="text-xs text-gray-600 mt-1">群聊成员：${members.join('、')}</div>
             </div>
         `;

 // 创建更多选项按钮
 const moreBtn = document.createElement('button');
 moreBtn.className = 'more-btn w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors';
 moreBtn.innerHTML = '<i class="fa fa-ellipsis-h text-gray-500"></i>';
 moreBtn.title = '更多选项';

 // 创建下拉菜单
 const dropdownMenu = document.createElement('div');
 dropdownMenu.className = 'dropdown-menu absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 hidden';
 dropdownMenu.innerHTML = `
     <div class="py-1">
         <button class="delete-chat-btn w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
             <i class="fa fa-trash"></i>
             删除群聊
         </button>
     </div>
 `;

 // 添加点击事件
 groupBtn.addEventListener('click', function() {
 switchToChat(this.dataset.chatId);
});

 // 更多按钮点击事件
 moreBtn.addEventListener('click', function(e) {
     e.stopPropagation();
     // 隐藏其他下拉菜单
     document.querySelectorAll('.dropdown-menu').forEach(menu => {
         if (menu !== dropdownMenu) {
             menu.classList.add('hidden');
         }
     });
     // 切换当前菜单显示状态
     dropdownMenu.classList.toggle('hidden');
 });

 // 删除按钮点击事件
 dropdownMenu.querySelector('.delete-chat-btn').addEventListener('click', function(e) {
     e.stopPropagation();
     showDeleteConfirmation(chatId, groupName, 'group');
     dropdownMenu.classList.add('hidden');
 });

 // 点击其他地方关闭下拉菜单
 document.addEventListener('click', function(e) {
     if (!moreBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
         dropdownMenu.classList.add('hidden');
     }
 });

 // 组装容器
 groupContainer.appendChild(groupBtn);
 groupContainer.appendChild(moreBtn);
 groupContainer.appendChild(dropdownMenu);
 
 // 设置相对定位
 groupContainer.style.position = 'relative';

 // 插入到创建按钮下方
 createBtn.parentNode.insertBefore(groupContainer, createBtn.nextSibling);
}

 // 初始化古人列表
 function initAncientList() {
 const ancientList = document.getElementById('ancient-list');
 const createBtn = document.getElementById('create-group-btn');

 // 按朝代分组
 const dynasties = {};
 ancientPeople.forEach(ancient => {
 if (!dynasties[ancient.dynasty]) {
 dynasties[ancient.dynasty] = [];
}
 dynasties[ancient.dynasty].push(ancient);
});

 // 生成古人列表HTML
 Object.keys(dynasties).forEach(dynasty => {
 // 添加该朝代的古人
 dynasties[dynasty].forEach(ancient => {
     // 创建古人容器
     const ancientContainer = document.createElement('div');
     ancientContainer.className = 'ancient-container mb-3 p-3 rounded-lg border border-scroll/20 bg-paper/50 hover:bg-paper/80 transition-colors';
     
     // 创建古人按钮
 const btn = document.createElement('button');
     // 根据在线状态设置不同的样式
     if (ancient.isOnline) {
         btn.className = 'ancient-btn w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 hover:bg-scroll/10 transition-colors';
     } else {
         btn.className = 'ancient-btn w-full text-left px-3 py-3 rounded-lg flex items-center gap-3 hover:bg-red-100 transition-colors opacity-60 cursor-not-allowed';
     }
 btn.dataset.name = ancient.name;
 btn.dataset.desc = ancient.desc;

     // 生成该古人的SVG头像（使用固定在线状态）
     const avatarSVG = generateAvatarSVG(ancient.name, ancient.isOnline);

 btn.innerHTML = `
         <div class="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center">
             ${avatarSVG}
                     </div>
         <div class="flex-1">
             <div class="flex items-center gap-2">
                 <span class="font-medium ${ancient.isOnline ? 'text-ink' : 'text-red-600'}">${ancient.name}</span>
                 <span class="text-xs px-2 py-1 rounded-full ${ancient.isOnline ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}">
                     ${ancient.isOnline ? '在线' : '离线'}
                 </span>
             </div>
             <div class="text-xs ${ancient.isOnline ? 'text-gray-600' : 'text-red-500'} mt-1">${ancient.desc}</div>
         </div>
     `;

     // 创建诗词显示区域
     const poemDiv = document.createElement('div');
     poemDiv.className = `poem-display mt-2 px-3 py-2 ${ancient.isOnline ? 'bg-scroll/10 border-l-4 border-bamboo/50' : 'bg-red-50 border-l-4 border-red-300'} rounded-md`;
     poemDiv.innerHTML = `
         <div class="text-sm ${ancient.isOnline ? 'text-ink' : 'text-red-600'} italic">"${ancient.poem}"</div>
                 `;

 // 添加点击事件
 btn.addEventListener('click', function() {
 const ancientName = this.dataset.name;
         const ancient = ancientPeople.find(person => person.name === ancientName);
         
         // 检查古人是否在线
         if (ancient && !ancient.isOnline) {
             // 显示离线提醒
             const messageDiv = document.createElement('div');
             messageDiv.className = 'text-center my-4';
             messageDiv.innerHTML = `
                 <span class="inline-block bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm">${ancientName}当前不在线，无法开始对话</span>
             `;
             document.getElementById('initial-screen').querySelector('.flex-1').appendChild(messageDiv);
             
             // 3秒后自动移除提醒
             setTimeout(() => {
                 if (messageDiv.parentNode) {
                     messageDiv.parentNode.removeChild(messageDiv);
                 }
             }, 3000);
             return;
         }
         
 const chatId = createPrivateChat(ancientName);
 switchToChat(chatId);
});

     // 组装容器
     ancientContainer.appendChild(btn);
     ancientContainer.appendChild(poemDiv);
     ancientList.appendChild(ancientContainer);
});
});
}

 // 初始化初始屏幕输入框
 function initInitialScreen() {
     const initialScreen = document.getElementById('initial-screen');
     const sendBtn = initialScreen.querySelector('.send-btn');
     const input = initialScreen.querySelector('.user-input');

     // 为发送按钮添加事件
     sendBtn.addEventListener('click', function() {
         if (input.value.trim()) {
             // 显示提示消息
             const messageDiv = document.createElement('div');
             messageDiv.className = 'text-center my-4';
             messageDiv.innerHTML = `
                 <span class="inline-block bg-scroll/30 text-ink px-3 py-1 rounded-full text-sm">请先选择一位古人开始对话</span>
             `;
             initialScreen.querySelector('.flex-1').appendChild(messageDiv);
             
             // 清空输入框
             input.value = '';
             input.style.height = 'auto';
         }
     });

     // 为表情按钮添加事件
     const emojiBtn = initialScreen.querySelector('.emoji-btn');
     emojiBtn.addEventListener('click', function() {
         // 简单的表情选择功能
         const emojis = ['😊', '😂', '😍', '🤔', '😮', '😢', '😡', '👍', '👎', '❤️'];
         const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
         input.value += randomEmoji;
         input.focus();
     });

     // 为通话按钮添加事件
     const callBtn = initialScreen.querySelector('.call-btn');
     callBtn.addEventListener('click', function() {
         // 显示通话提示
         const messageDiv = document.createElement('div');
         messageDiv.className = 'text-center my-4';
         messageDiv.innerHTML = `
             <span class="inline-block bg-scroll/30 text-ink px-3 py-1 rounded-full text-sm">请先选择一位古人开始语音通话</span>
         `;
         initialScreen.querySelector('.flex-1').appendChild(messageDiv);
     });

     // 为输入框添加事件
     input.addEventListener('input', function() {
         this.style.height = 'auto';
         this.style.height = Math.min(this.scrollHeight, 120) + 'px';
     });

     input.addEventListener('keydown', function(e) {
         if (e.key === 'Enter' && !e.shiftKey) {
             e.preventDefault();
             sendBtn.click();
         }
     });
 }

 // 显示初始屏幕
 function showInitialScreen() {
     // 隐藏所有聊天窗口
     document.querySelectorAll('.chat-window').forEach(window => {
         window.classList.remove('active');
     });
     // 显示初始屏幕
     document.getElementById('initial-screen').style.display = 'flex';
     currentChatId = 'initial';
     // 更新表头
     updateHeader('initial');
     // 清除所有古人按钮的高亮
     document.querySelectorAll('.ancient-btn').forEach(btn => {
         btn.classList.remove('bg-scroll/20', 'font-medium');
});
}

 // 页面加载完成后初始化
 document.addEventListener('DOMContentLoaded', function() {
 // 初始化古人列表
 initAncientList();

 // 初始化群聊模态框
 initGroupModal();

     // 初始化初始屏幕输入框
     initInitialScreen();

 // 初始化标题效果
 setTimeout(() => {
 document.querySelector('h1.brush-write').style.opacity = 1;
}, 500);

 // 5秒后让苏轼上线并显示提醒
 setTimeout(() => {
     updateAncientOnlineStatus('苏轼', true);
     showOnlineNotification('苏轼');
 }, 5000);

 // 视频通话按钮点击事件
 document.getElementById('video-call-btn').addEventListener('click', function() {
     // 获取聊天区域容器
     const chatSection = document.querySelector('section.flex-1');
     
     // 创建视频播放覆盖层，只覆盖聊天区域
     const videoOverlay = document.createElement('div');
     videoOverlay.className = 'video-overlay';
     videoOverlay.style.cssText = `
         position: absolute;
         top: 0;
         left: 0;
         right: 0;
         bottom: 0;
         background: transparent;
         z-index: 1000;
         display: flex;
         align-items: center;
         justify-content: center;
         padding: 20px;
     `;
     
    // 判断是否为"李清照"或"杜甫"私聊，命中则嵌入数字人，否则保持原视频逻辑
    const isDigital = currentChatId 
        && chatWindows[currentChatId] 
        && chatWindows[currentChatId].type === 'private' 
        && (chatWindows[currentChatId].name === '李清照' || chatWindows[currentChatId].name === '杜甫' || chatWindows[currentChatId].name === '李白' || chatWindows[currentChatId].name === '孔子');
    if (isDigital) {
        const digitalName = chatWindows[currentChatId].name;
        const iframeSrc = (function(){
            if (digitalName === '李清照') return 'https://yh.bdbdigital.com/yihuaVideoPreview?id=4w5bt8&fullScreen=1';
            if (digitalName === '杜甫') return 'https://yh.bdbdigital.com/yihuaVideoPreview?id=0bWxFd&fullScreen=1';
            if (digitalName === '李白') return 'https://yh.bdbdigital.com/yihuaVideoPreview?id=vdJwCX&fullScreen=1';
            return 'https://yh.bdbdigital.com/yihuaVideoPreview?id=0bWxFd&fullScreen=1';
        })();
         videoOverlay.innerHTML = `
             <div class="video-container" style="width: 100%; max-width: 360px; max-height: 100%;">
                 <div class="bg-paper rounded-lg shadow-2xl overflow-hidden">
                     <div class="p-4 border-b border-scroll/30 flex justify-between items-center bg-gradient-to-r from-bamboo/10 to-scroll/10">
                         <div class="flex items-center gap-3">
                             <div class="w-8 h-8 rounded-full bg-bamboo/20 flex items-center justify-center">
                                 <i class="fa fa-video-camera text-bamboo"></i>
                             </div>
                            <h3 class="text-xl font-bold text-ink">${digitalName} · 数字人</h3>
                         </div>
                         <button id="close-video-modal" class="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                             <i class="fa fa-times text-gray-500"></i>
                         </button>
                     </div>
                     <div class="p-3 bg-paper">
                        <iframe id="myIframe"
                                src="${iframeSrc}"
                                 frameborder="0"
                                 style="width:320px;height:540px;margin:0 auto;display:block;border-radius:8px;">
                         </iframe>
                         <div class="mt-3 text-xs text-gray-600 text-center">
                            <a href="${iframeSrc}" target="_blank" class="underline">在新窗口打开</a>
                         </div>
                     </div>
                 </div>
             </div>
         `;
     } else {
         videoOverlay.innerHTML = `
             <div class="video-container" style="width: 100%; max-width: 800px; max-height: 100%;">
                 <div class="bg-paper rounded-lg shadow-2xl overflow-hidden">
                     <div class="p-4 border-b border-scroll/30 flex justify-between items-center bg-gradient-to-r from-bamboo/10 to-scroll/10">
                         <div class="flex items-center gap-3">
                             <div class="w-8 h-8 rounded-full bg-bamboo/20 flex items-center justify-center">
                                 <i class="fa fa-video-camera text-bamboo"></i>
                             </div>
                             <h3 class="text-xl font-bold text-ink">视频通话</h3>
                         </div>
                         <button id="close-video-modal" class="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                             <i class="fa fa-times text-gray-500"></i>
                         </button>
                     </div>
                     <div class="p-4 bg-paper">
                         <div class="relative bg-paper rounded-lg overflow-hidden shadow-lg">
                             <video 
                                 id="video-player" 
                                 style="width: 100%; height: 400px;" 
                                 preload="metadata" 
                                 src="e8c9b2879fd9942bb248994416d0553d.mp4"
                                 class="w-full h-full object-contain"
                                 autoplay
                                 muted
                             >
                                 <source src="e8c9b2879fd9942bb248994416d0553d.mp4" type="video/mp4">
                                 您的浏览器不支持视频播放。
                             </video>
                             <div id="video-loading" class="absolute inset-0 bg-paper/80 flex items-center justify-center">
                                 <div class="text-ink text-center">
                                     <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-bamboo mx-auto mb-2"></div>
                                     <p>正在加载视频...</p>
                                 </div>
                             </div>
                         </div>
                         
                         <div class="mt-4 p-3 bg-scroll/10 rounded-lg">
                             <div class="flex items-center gap-2 mb-2">
                                 <i class="fa fa-info-circle text-bamboo"></i>
                                 <span class="font-medium text-ink">视频信息</span>
                             </div>
                             <div class="text-sm text-gray-600 space-y-1">
                                 <p><span class="font-medium">文件名：</span>e8c9b2879fd9942bb248994416d0553d.mp4</p>
                                 <p><span class="font-medium">格式：</span>MP4</p>
                                 <p><span class="font-medium">状态：</span><span id="video-status" class="text-green-600">自动播放中</span></p>
                                 <p><span class="font-medium">提示：</span>播放完成后将自动关闭</p>
                             </div>
                         </div>
                         
                         <div class="mt-3 flex gap-2">
                             <button id="play-pause-btn" class="flex-1 bg-bamboo text-white px-4 py-2 rounded-lg hover:bg-bamboo/80 transition-colors flex items-center justify-center gap-2">
                                 <i class="fa fa-play"></i>
                                 <span>播放</span>
                             </button>
                             <button id="fullscreen-btn" class="px-4 py-2 border border-scroll/50 text-scroll rounded-lg hover:bg-scroll/10 transition-colors flex items-center justify-center gap-2">
                                 <i class="fa fa-expand"></i>
                                 <span>全屏</span>
                             </button>
                         </div>
                     </div>
                 </div>
             </div>
         `;
     }
     
     // 将覆盖层添加到聊天区域
     chatSection.style.position = 'relative';
     chatSection.appendChild(videoOverlay);
     
    if (isDigital) {
        // 数字人 iframe 交互
        const iframe = videoOverlay.querySelector('#myIframe');
        const handleMessage = function(e) {
            if (!e || !e.data || !e.data.type) return;
            if (e.data.type === 'question') {
                const userQuestion = e.data.value;
                // 调用你的接口
                fetch('/api/chat', { 
                    method: 'POST', 
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ q: userQuestion }) 
                })
                .then(r => r.json())
                .then(res => {
                    // 把答案回传数字人
                    iframe.contentWindow.postMessage({
                        answer: res.answer,   // 播报文本
                        begin_sign: true,     // 第一句
                        finish: true          // 最后一句
                    }, '*');
                })
                .catch(() => {
                    iframe.contentWindow.postMessage({
                        answer: '抱歉，暂时无法获取答案。',
                        begin_sign: true,
                        finish: true
                    }, '*');
                });
            } else if (e.data.type === 'answer') {
                // 数字人说话结束 收到播放内容  （大模型答案）
                const answer = e.data.value;
                // 根据答案内容进行相应处理
            }
        };
        window.addEventListener('message', handleMessage);
         
         // 关闭与清理
         document.getElementById('close-video-modal').addEventListener('click', function() {
             window.removeEventListener('message', handleMessage);
             chatSection.removeChild(videoOverlay);
         });
         videoOverlay.addEventListener('click', function(e) {
             if (e.target === videoOverlay) {
                 window.removeEventListener('message', handleMessage);
                 chatSection.removeChild(videoOverlay);
             }
         });
         const handleEscKey = function(e) {
             if (e.key === 'Escape') {
                 window.removeEventListener('message', handleMessage);
                 chatSection.removeChild(videoOverlay);
                 document.removeEventListener('keydown', handleEscKey);
             }
         };
         document.addEventListener('keydown', handleEscKey);
     } else {
         // 原视频逻辑
         const video = videoOverlay.querySelector('#video-player');
         const loadingDiv = videoOverlay.querySelector('#video-loading');
         const statusSpan = videoOverlay.querySelector('#video-status');
         const playPauseBtn = videoOverlay.querySelector('#play-pause-btn');
         const fullscreenBtn = videoOverlay.querySelector('#fullscreen-btn');
         
         video.addEventListener('loadstart', function() {
             statusSpan.textContent = '正在加载...';
             statusSpan.className = 'text-blue-600';
         });
         
         video.addEventListener('canplay', function() {
             loadingDiv.style.display = 'none';
             statusSpan.textContent = '可以播放';
             statusSpan.className = 'text-green-600';
         });
         
         video.addEventListener('playing', function() {
             playPauseBtn.innerHTML = '<i class="fa fa-pause"></i><span>暂停</span>';
         });
         
         video.addEventListener('pause', function() {
             playPauseBtn.innerHTML = '<i class="fa fa-play"></i><span>播放</span>';
         });
         
         video.addEventListener('error', function(e) {
             loadingDiv.style.display = 'none';
             statusSpan.textContent = '加载失败';
             statusSpan.className = 'text-red-600';
             console.error('视频加载错误:', e);
         });
         
         video.addEventListener('ended', function() {
             statusSpan.textContent = '播放完成';
             statusSpan.className = 'text-green-600';
             playPauseBtn.innerHTML = '<i class="fa fa-replay"></i><span>重播</span>';
             setTimeout(() => {
                 chatSection.removeChild(videoOverlay);
             }, 2000);
         });
         
         playPauseBtn.addEventListener('click', function() {
             if (video.ended) {
                 video.currentTime = 0;
                 video.play();
                 playPauseBtn.innerHTML = '<i class="fa fa-pause"></i><span>暂停</span>';
                 statusSpan.textContent = '正在播放';
                 statusSpan.className = 'text-green-600';
             } else if (video.paused) {
                 video.play();
             } else {
                 video.pause();
             }
         });
         
         fullscreenBtn.addEventListener('click', function() {
             if (video.requestFullscreen) {
                 video.requestFullscreen();
             } else if (video.webkitRequestFullscreen) {
                 video.webkitRequestFullscreen();
             } else if (video.msRequestFullscreen) {
                 video.msRequestFullscreen();
             }
         });
         
         document.getElementById('close-video-modal').addEventListener('click', function() {
             video.pause();
             chatSection.removeChild(videoOverlay);
         });
         videoOverlay.addEventListener('click', function(e) {
             if (e.target === videoOverlay) {
                 video.pause();
                 chatSection.removeChild(videoOverlay);
             }
         });
         const handleEscKey = function(e) {
             if (e.key === 'Escape') {
                 video.pause();
                 chatSection.removeChild(videoOverlay);
                 document.removeEventListener('keydown', handleEscKey);
             }
         };
         document.addEventListener('keydown', handleEscKey);
     }
     
     // 关闭按钮事件
     document.getElementById('close-video-modal').addEventListener('click', function() {
         video.pause();
         chatSection.removeChild(videoOverlay);
     });
     
     // 点击背景关闭
     videoOverlay.addEventListener('click', function(e) {
         if (e.target === videoOverlay) {
             video.pause();
             chatSection.removeChild(videoOverlay);
         }
     });
     
     // ESC键关闭
     const handleEscKey = function(e) {
         if (e.key === 'Escape') {
             video.pause();
             chatSection.removeChild(videoOverlay);
             document.removeEventListener('keydown', handleEscKey);
         }
     };
     document.addEventListener('keydown', handleEscKey);
 });

})

