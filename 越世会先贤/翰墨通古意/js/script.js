
    // 存储所有聊天窗口数据
    const chatWindows = {};
    let currentChatId = null;

    // 古人头像配置库 - 统一背景颜色，保持其他样式差异
    const ancientAvatarConfigs = [
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
            type: 'scholar', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'smile'
        }, // 统一背景 - 学者
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B4513', eyes: '#000000', mouth: '#000000',
            type: 'warrior', hatStyle: 'helmet', eyeStyle: 'dots', mouthStyle: 'serious'
        }, // 统一背景 - 武将
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
            type: 'poet', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
        }, // 统一背景 - 诗人
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#FFD700', eyes: '#000000', mouth: '#000000',
            type: 'emperor', hatStyle: 'crown', eyeStyle: 'dots', mouthStyle: 'neutral'
        }, // 统一背景 - 皇帝
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#2C2C2C', eyes: '#000000', mouth: '#000000',
            type: 'hermit', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'smile'
        }, // 统一背景 - 隐士
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B4513', eyes: '#000000', mouth: '#000000',
            type: 'official', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'serious'
        }, // 统一背景 - 官员
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#4B0082', eyes: '#000000', mouth: '#000000',
            type: 'philosopher', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'neutral'
        }, // 统一背景 - 哲学家
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B0000', eyes: '#000000', mouth: '#000000',
            type: 'calligrapher', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
        }, // 统一背景 - 书法家
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#006400', eyes: '#000000', mouth: '#000000',
            type: 'doctor', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'serious'
        }, // 统一背景 - 医生
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B008B', eyes: '#000000', mouth: '#000000',
            type: 'artist', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'smile'
        }, // 统一背景 - 艺术家
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#228B22', eyes: '#000000', mouth: '#000000',
            type: 'monk', hatStyle: 'hood', eyeStyle: 'lines', mouthStyle: 'neutral'
        }, // 统一背景 - 僧人
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#4B0082', eyes: '#000000', mouth: '#000000',
            type: 'historian', hatStyle: 'rect', eyeStyle: 'dots', mouthStyle: 'serious'
        }, // 统一背景 - 史学家
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B0000', eyes: '#000000', mouth: '#000000',
            type: 'general', hatStyle: 'helmet', eyeStyle: 'dots', mouthStyle: 'neutral'
        }, // 统一背景 - 将军
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#006400', eyes: '#000000', mouth: '#000000',
            type: 'minister', hatStyle: 'cap', eyeStyle: 'lines', mouthStyle: 'smile'
        }, // 统一背景 - 大臣
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#8B008B', eyes: '#000000', mouth: '#000000',
            type: 'lady', hatStyle: 'hood', eyeStyle: 'dots', mouthStyle: 'smile'
        }, // 统一背景 - 女士
        { 
            bg: '#D4B57A', face: '#F5DEB3', hat: '#FF4500', eyes: '#000000', mouth: '#000000',
            type: 'teacher', hatStyle: 'cap', eyeStyle: 'dots', mouthStyle: 'smile'
        }  // 统一背景 - 老师
    ];

    // 头像配置缓存，确保每个古人只生成一次配置
    const avatarConfigCache = {};
    // SVG头像缓存，避免重复生成相同的SVG
    const avatarSVGCache = {};
    
    // 清除头像缓存，应用新的统一背景颜色
    function clearAvatarCache() {
        // 清空配置缓存
        Object.keys(avatarConfigCache).forEach(key => delete avatarConfigCache[key]);
        // 清空SVG缓存
        Object.keys(avatarSVGCache).forEach(key => delete avatarSVGCache[key]);
        console.log('头像缓存已清除，应用新的统一背景颜色');
    }

    // 为古人分配头像配置的函数
    function assignAvatarConfig(ancientName) {
        // 如果缓存中已有该古人的配置，直接返回
        if (avatarConfigCache[ancientName]) {
            return avatarConfigCache[ancientName];
        }
        
        // 使用古人名字的哈希值来确保同一人始终得到相同配置
        let hash = 0;
        for (let i = 0; i < ancientName.length; i++) {
            hash = ancientName.charCodeAt(i) + ((hash << 5) - hash);
        }
        const configIndex = Math.abs(hash) % ancientAvatarConfigs.length;
        
        // 直接使用配置（背景颜色已经统一）
        const config = ancientAvatarConfigs[configIndex];
        
        // 将配置缓存起来
        avatarConfigCache[ancientName] = config;
        
        return config;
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

    // 显示离线提醒的函数
    function showOfflineNotification(ancientName) {
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-gray-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 ease-in-out';
        notification.style.transform = 'translateX(100%)';
        notification.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                    <i class="fa fa-user text-white"></i>
                </div>
                <div>
                    <div class="font-medium">${ancientName}离线了</div>
                    <div class="text-sm opacity-90">暂时无法与他聊天</div>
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
        
        // 点击通知时关闭通知（离线状态不能聊天）
        notification.addEventListener('click', function(e) {
            if (!e.target.closest('button')) {
                notification.remove();
            }
        });
        
        // 3秒后自动消失
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.remove();
                    }
                }, 300);
            }
        }, 3000);
    }

    // 生成SVG头像的函数
    function generateAvatarSVG(ancientName, isOnline = true) {
        // 头像配置只基于古人名字，不受在线状态影响
        const config = assignAvatarConfig(ancientName);
        
        // 创建缓存键，只基于古人名字，确保背景颜色一致
        const cacheKey = ancientName;
        
        // 如果缓存中已有该古人的SVG，直接返回
        if (avatarSVGCache[cacheKey]) {
            return avatarSVGCache[cacheKey];
        }
        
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
        
        const svgContent = `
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
        
        // 将SVG内容缓存起来
        avatarSVGCache[cacheKey] = svgContent;
        
        return svgContent;
    }

    // 精选16位古人列表
    const ancientPeople = [
    // 先秦
    { name: "孔子", desc: "春秋时期思想家、教育家，儒家创始人", dynasty: "先秦", isOnline: Math.random() > 0.5, poem: "学而时习之，不亦说乎？" },
    { name: "老子", desc: "春秋时期思想家，道家创始人", dynasty: "先秦", isOnline: Math.random() > 0.5, poem: "道可道，非常道。" },
    { name: "孙子", desc: "春秋时期军事家，《孙子兵法》作者", dynasty: "先秦", isOnline: Math.random() > 0.5, poem: "知己知彼，百战不殆。" },

    // 秦汉
    { name: "秦始皇", desc: "秦朝建立者，中国第一位皇帝", dynasty: "秦汉", isOnline: Math.random() > 0.5, poem: "朕为始皇帝，后世以计数。" },
    { name: "司马迁", desc: "西汉史学家，《史记》作者", dynasty: "秦汉", isOnline: Math.random() > 0.5, poem: "究天人之际，通古今之变。" },

    // 三国两晋南北朝
    { name: "曹操", desc: "东汉末年政治家、军事家、诗人", dynasty: "三国", isOnline: Math.random() > 0.5, poem: "对酒当歌，人生几何？" },
    { name: "诸葛亮", desc: "三国时期蜀汉丞相，政治家、军事家", dynasty: "三国", isOnline: Math.random() > 0.5, poem: "鞠躬尽瘁，死而后已。" },
    { name: "陶渊明", desc: "东晋诗人，田园诗派创始人", dynasty: "晋朝", isOnline: Math.random() > 0.5, poem: "采菊东篱下，悠然见南山。" },

    // 隋唐
    { name: "李世民", desc: "唐朝第二位皇帝，唐太宗", dynasty: "唐朝", isOnline: Math.random() > 0.5, poem: "以铜为镜，可以正衣冠。" },
    { name: "李白", desc: "唐代著名诗人，被称为诗仙", dynasty: "唐朝", isOnline: Math.random() > 0.5, poem: "天生我材必有用，千金散尽还复来。" },
    { name: "杜甫", desc: "唐代著名诗人，被称为诗圣", dynasty: "唐朝", isOnline: Math.random() > 0.5, poem: "会当凌绝顶，一览众山小。" },

    // 宋元
    { name: "苏轼", desc: "北宋文学家、书画家", dynasty: "宋朝", isOnline: Math.random() > 0.5, poem: "但愿人长久，千里共婵娟。" },
    { name: "李清照", desc: "宋代女词人，婉约词派代表", dynasty: "宋朝", isOnline: Math.random() > 0.5, poem: "寻寻觅觅，冷冷清清。" },
    { name: "文天祥", desc: "南宋末年政治家、文学家，抗元名臣", dynasty: "宋朝", isOnline: Math.random() > 0.5, poem: "人生自古谁无死，留取丹心照汗青。" },

    // 明清
    { name: "李时珍", desc: "明代医药学家，《本草纲目》作者", dynasty: "明朝", isOnline: Math.random() > 0.5, poem: "医者仁心，济世救人。" },
    { name: "曹雪芹", desc: "清代小说家，《红楼梦》作者", dynasty: "清朝", isOnline: Math.random() > 0.5, poem: "满纸荒唐言，一把辛酸泪。" }
    ];

    // 动态在线状态管理
    const onlineStatusManager = {
        timers: {},
        activeConversations: new Set(), // 跟踪活跃的对话
        
        // 为每个古人设置随机上线/离线时间
        init() {
            ancientPeople.forEach(ancient => {
                this.setRandomStatusChange(ancient.name);
            });
        },
        
        // 添加活跃对话
        addActiveConversation(ancientName) {
            this.activeConversations.add(ancientName);
            console.log(`${ancientName} 开始活跃对话，将保持在线状态`);
        },
        
        // 移除活跃对话
        removeActiveConversation(ancientName) {
            this.activeConversations.delete(ancientName);
            console.log(`${ancientName} 结束活跃对话，恢复随机状态变化`);
        },
        
        // 检查是否在活跃对话中
        isInActiveConversation(ancientName) {
            return this.activeConversations.has(ancientName);
        },
        
        // 强制设置在线状态（用于活跃对话中的古人）
        forceOnline(ancientName) {
            const ancient = ancientPeople.find(person => person.name === ancientName);
            if (ancient && !ancient.isOnline) {
                ancient.isOnline = true;
                this.updateUIStatus(ancientName, true);
                console.log(`${ancientName} 被强制设置为在线状态（活跃对话保护）`);
            }
        },
        
        // 设置随机状态变化
        setRandomStatusChange(ancientName) {
            // 随机间隔时间：30秒到5分钟
            const minInterval = 30000; // 30秒
            const maxInterval = 300000; // 5分钟
            const randomInterval = Math.random() * (maxInterval - minInterval) + minInterval;
            
            setTimeout(() => {
                this.toggleStatus(ancientName);
                this.setRandomStatusChange(ancientName); // 递归设置下次变化
            }, randomInterval);
        },
        
        // 切换在线状态
        toggleStatus(ancientName) {
            const ancient = ancientPeople.find(person => person.name === ancientName);
            if (ancient) {
                // 如果古人在活跃对话中，不允许下线
                if (this.isInActiveConversation(ancientName) && !ancient.isOnline) {
                    console.log(`${ancientName} 正在活跃对话中，不允许下线`);
                    return;
                }
                
                const wasOnline = ancient.isOnline;
                ancient.isOnline = !ancient.isOnline;
                
                // 更新UI显示
                this.updateUIStatus(ancientName, ancient.isOnline);
                
                // 显示状态变化通知
                if (ancient.isOnline && !wasOnline) {
                    // 古人上线
                    showOnlineNotification(ancientName);
                } else if (!ancient.isOnline && wasOnline && !this.isInActiveConversation(ancientName)) {
                    // 古人离线（只有在非活跃对话时才显示）
                    showOfflineNotification(ancientName);
                }
                
                // 在控制台显示状态变化（可选）
                console.log(`${ancientName} ${ancient.isOnline ? '上线了' : '离线了'}`);
            }
        },
        
        // 更新UI显示
        updateUIStatus(ancientName, isOnline) {
            // 更新左侧列表中的状态显示
            const ancientElement = document.querySelector(`[data-ancient="${ancientName}"]`);
            if (ancientElement) {
                const statusElement = ancientElement.querySelector('.status-indicator');
                if (statusElement) {
                    statusElement.className = isOnline ? 'status-indicator online' : 'status-indicator offline';
                    statusElement.textContent = isOnline ? '在线' : '离线';
                }
            }
            
            // 检查是否在群聊中，显示状态变化通知
            if (currentChatId && chatWindows[currentChatId]) {
                const chatData = chatWindows[currentChatId];
                if (chatData.type === 'group' && chatData.members.includes(ancientName)) {
                    const chatHistory = getChatHistory(document.getElementById(currentChatId));
                    if (!isOnline) {
                        // 清理该成员的打字指示器
                        const typingMessages = chatHistory.querySelectorAll('.typing-message');
                        typingMessages.forEach(msg => {
                            const nameElement = msg.querySelector('.font-medium');
                            if (nameElement && nameElement.textContent === ancientName) {
                                msg.remove();
                            }
                        });
                        addSystemMessage(chatHistory, `${ancientName} 已下线，将不再参与群聊讨论。`);
                    } else {
                        addSystemMessage(chatHistory, `${ancientName} 已上线，可以参与群聊讨论。`);
                    }
                }
            }
            
            // 状态变化通知已由toggleStatus函数统一处理
        },
        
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
        members: [ancientName],
        messages: [] // 添加消息历史存储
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
        members: members,
        messages: [] // 添加消息历史存储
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

    // 标记为活跃对话，确保古人在对话期间保持在线
    const chatData = chatWindows[chatId];
    if (chatData && chatData.type === 'private') {
        onlineStatusManager.addActiveConversation(chatData.name);
        // 确保古人在对话开始时是在线状态
        updateAncientOnlineStatus(chatData.name, true);
    }

    // 高亮选中的古人按钮
    document.querySelectorAll('.ancient-btn').forEach(btn => {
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
    function addUserMessage(chatHistory, text, chatId) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex justify-end mb-4 fade-in';
    messageDiv.innerHTML = `
                <div class="max-w-[70%] bg-bamboo/20 p-4 chat-bubble-right shadow-md">
                    <p class="brush-write">${text}</p>
                </div>
            `;
    chatHistory.appendChild(messageDiv);
    
    // 保存到聊天历史
    if (chatId && chatWindows[chatId]) {
        chatWindows[chatId].messages.push({
            role: 'user',
            content: text,
            timestamp: new Date().toISOString()
        });
    }
    
    scrollToBottom(chatHistory);
}

    // 添加正在输入指示器
    function addTypingIndicator(chatHistory, name) {
        const messageDiv = document.createElement('div');
        const color = getMemberColor(name);
        const avatarSVG = generateAvatarSVG(name, true); // 聊天时显示为在线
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
    function addAncientMessage(chatHistory, text, name, chatId) {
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
        
        // 保存到聊天历史
        if (chatId && chatWindows[chatId]) {
            chatWindows[chatId].messages.push({
                role: 'assistant',
                content: text,
                name: name,
                timestamp: new Date().toISOString()
            });
        }
        
        scrollToBottom(chatHistory);
        return messageDiv;
    }

    // 滚动到底部
    function scrollToBottom(chatHistory) {
    chatHistory.scrollTop = chatHistory.scrollHeight;
}


    // 发送消息
    function sendMessage(chatId, text) {
    if (!text.trim() || !chatWindows[chatId]) return;

    // 获取对应的聊天窗口和历史区域
    const chatWindow = document.getElementById(chatId);
    const chatHistory = getChatHistory(chatWindow);
    const chatData = chatWindows[chatId];

    // 检查古人是否在线（单人聊天）
    if (chatData.type === 'private') {
        const isOnline = getAncientOnlineStatus(chatData.name);
        if (!isOnline) {
            // 如果古人在活跃对话中，强制设置为在线
            if (onlineStatusManager.isInActiveConversation(chatData.name)) {
                onlineStatusManager.forceOnline(chatData.name);
                console.log(`${chatData.name} 在活跃对话中，已强制上线`);
            } else {
                // 古人离线，显示离线提示
                addSystemMessage(chatHistory, `${chatData.name}当前不在线，无法回复消息。请等待其上线后再试。`);
                return;
            }
        }
    }

    // 添加用户消息
    addUserMessage(chatHistory, text, chatId);

    // 清空输入框并重置高度
    const input = chatWindow.querySelector('.user-input');
    input.value = '';
    input.style.height = 'auto';

		// 根据聊天类型生成回复
    if (chatData.type === 'private') {
        const isOnline = getAncientOnlineStatus(chatData.name);
        if (isOnline) {
				// 单人聊天 - 调用后端智能接口获取自动回复（不使用本地固定回答）
				const typingIndicator = addTypingIndicator(chatHistory, chatData.name);
				
				fetch('http://127.0.0.1:3000/api/xinghuo', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ 
						question: text,
						ancientName: chatData.name,
						chatHistory: chatData.messages
					})
				})
					.then(r => r.text())
					.then(reply => {
						removeTypingIndicator(chatHistory);
						let finalText = reply && typeof reply === 'string' ? reply : '抱歉，暂时无法获取答案。';
						
						// 检查回答是否完整
						if (finalText.length < 10) {
							finalText = '抱歉，回答似乎不完整，请重试。';
						} else if (finalText.includes('（回答可能不完整') || finalText.includes('抱歉，暂时无法获取完整回答')) {
							// 回答不完整的提示，建议重试
							finalText += '\n\n💡 建议：请重新发送问题以获得完整回答。';
						}
						
						addAncientMessage(chatHistory, finalText, chatData.name, chatId);
						manageChatHistory(chatId); // 管理聊天历史长度
					})
					.catch((error) => {
						removeTypingIndicator(chatHistory);
						console.error('API调用失败:', error);
						addAncientMessage(chatHistory, '抱歉，网络连接出现问题，请检查网络后重试。', chatData.name, chatId);
						manageChatHistory(chatId); // 管理聊天历史长度
					});
        } else {
            // 离线状态 - 显示离线提示
            setTimeout(() => {
                addSystemMessage(chatHistory, `${chatData.name}当前不在线，无法回复消息。请等待其上线后再试。`);
            }, 500);
        }
		} else if (chatData.type === 'group') {
			// 群聊 - 智能分析问题目标
			const onlineMembers = chatData.members.filter(member => getAncientOnlineStatus(member));
			const offlineMembers = chatData.members.filter(member => !getAncientOnlineStatus(member));
			
			// 分析问题是否针对特定成员
			let targetMember = analyzeQuestionTarget(text, chatData.members);
			
			// 如果是代词模式，需要进一步分析上下文
			if (targetMember === 'contextual') {
				targetMember = analyzeContextualTarget(text, chatData.messages, chatData.members);
			}
			
			// 显示离线成员提示
			if (offlineMembers.length > 0) {
				setTimeout(() => {
					addSystemMessage(chatHistory, `${offlineMembers.join('、')}当前不在线，无法参与讨论。`);
				}, 500);
			}
			
			// 确定回复成员
			let replyMembers = [];
			if (targetMember === 'collective') {
				// 集体名词问题，所有在线成员都可以回复
				replyMembers = onlineMembers;
				setTimeout(() => {
					addSystemMessage(chatHistory, `问题包含集体名词，所有在线成员都可以回复。`);
				}, 300);
			} else if (targetMember && onlineMembers.includes(targetMember)) {
				// 如果问题针对特定成员且该成员在线，只有该成员回复
				replyMembers = [targetMember];
				setTimeout(() => {
					addSystemMessage(chatHistory, `问题针对${targetMember}，只有${targetMember}回复。`);
				}, 300);
			} else if (targetMember && !onlineMembers.includes(targetMember)) {
				// 如果问题针对特定成员但该成员离线，显示提示
				setTimeout(() => {
					addSystemMessage(chatHistory, `问题针对${targetMember}，但${targetMember}当前不在线，无法回复。`);
				}, 300);
				return;
			} else {
				// 问题没有特定目标，所有在线成员都可以回复
				replyMembers = onlineMembers;
			}
			
			// 在线成员回复 - 双重检查确保离线成员不会回复
			replyMembers.forEach((member, index) => {
				const delay = 600 + Math.random() * 800 + (index * 800);
				setTimeout(() => {
					// 在发送回复前再次检查成员是否在线
					if (!getAncientOnlineStatus(member)) {
						console.log(`${member} 在回复过程中下线，取消回复`);
						return;
					}
					
					const typingIndicator = addTypingIndicator(chatHistory, member);
					fetch('http://127.0.0.1:3000/api/xinghuo', {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify({ 
							question: text,
							ancientName: member,
							chatHistory: chatData.messages
						})
					})
						.then(r => r.text())
						.then(reply => {
							// 在添加回复前最后检查一次在线状态
							if (!getAncientOnlineStatus(member)) {
								console.log(`${member} 在获取回复后下线，取消显示回复`);
								removeTypingIndicator(chatHistory);
								return;
							}
							
							removeTypingIndicator(chatHistory);
							let finalText = reply && typeof reply === 'string' ? reply : '抱歉，暂时无法获取答案。';
							
							// 检查回答是否完整
							if (finalText.length < 10) {
								finalText = '抱歉，回答似乎不完整，请重试。';
							} else if (finalText.includes('（回答可能不完整') || finalText.includes('抱歉，暂时无法获取完整回答')) {
								// 回答不完整的提示，建议重试
								finalText += '\n\n💡 建议：请重新发送问题以获得完整回答。';
							}
							
							addAncientMessage(chatHistory, finalText, member, chatId);
							manageChatHistory(chatId); // 管理聊天历史长度
						})
						.catch((error) => {
							// 错误处理时也要检查在线状态
							if (!getAncientOnlineStatus(member)) {
								console.log(`${member} 在错误处理时下线，取消显示错误消息`);
								removeTypingIndicator(chatHistory);
								return;
							}
							
							removeTypingIndicator(chatHistory);
							console.error('API调用失败:', error);
							addAncientMessage(chatHistory, '抱歉，网络连接出现问题，请检查网络后重试。', member, chatId);
							manageChatHistory(chatId); // 管理聊天历史长度
						});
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

    // 管理聊天历史长度，保持最近的消息
    function manageChatHistory(chatId, maxMessages = 50) {
        if (chatWindows[chatId] && chatWindows[chatId].messages) {
            const messages = chatWindows[chatId].messages;
            if (messages.length > maxMessages) {
                // 保留最近的消息，删除最老的消息
                chatWindows[chatId].messages = messages.slice(-maxMessages);
            }
        }
    }

    // 分析问题是否针对特定古人
    function analyzeQuestionTarget(question, groupMembers) {
        const questionLower = question.toLowerCase();
        
        // 优先检查集体名词模式 - 如果包含集体名词，所有人可以回答
        const collectiveNouns = [
            '大家', '诸位', '各位', '各位老师', '各位前辈', '各位先生',
            '你们', '您们', '你们大家', '诸位老师', '诸位前辈',
            '所有人', '每个人', '各位同仁', '各位朋友', '各位贤达',
            '群里的', '群里的各位', '在座的', '在座的各位'
        ];
        
        for (const collectiveNoun of collectiveNouns) {
            if (questionLower.includes(collectiveNoun.toLowerCase())) {
                return 'collective'; // 标记为集体问题
            }
        }
        
        // 直接点名模式
        for (const member of groupMembers) {
            const nameLower = member.toLowerCase();
            if (questionLower.includes(nameLower)) {
                return member;
            }
        }
        
        // 代词模式（你、他、她等）
        const pronounPatterns = [
            { pattern: /你的|你是|你|您/, type: 'direct' },
            { pattern: /他的|他是|他|她的|她是|她/, type: 'third_person' },
            { pattern: /这个|那位|这位/, type: 'demonstrative' }
        ];
        
        for (const pattern of pronounPatterns) {
            if (pattern.pattern.test(questionLower)) {
                // 如果是代词，需要结合上下文判断
                return 'contextual';
            }
        }
        
        // 特定身份或角色模式
        const rolePatterns = [
            { pattern: /诗人|诗仙|诗圣/, targets: ['李白', '杜甫'] },
            { pattern: /皇帝|陛下|皇上/, targets: ['秦始皇', '李世民'] },
            { pattern: /将军|武将/, targets: ['曹操', '诸葛亮'] },
            { pattern: /学者|夫子/, targets: ['孔子'] },
            { pattern: /道士|老子/, targets: ['老子'] },
            { pattern: /史学家|史官/, targets: ['司马迁'] }
        ];
        
        for (const rolePattern of rolePatterns) {
            if (rolePattern.pattern.test(questionLower)) {
                // 检查是否有匹配的群成员
                const matchingMembers = rolePattern.targets.filter(target => 
                    groupMembers.includes(target)
                );
                if (matchingMembers.length === 1) {
                    return matchingMembers[0];
                }
            }
        }
        
        return null; // 没有特定目标，所有人可以回答
    }

    // 根据上下文分析代词指向的具体人物
    function analyzeContextualTarget(question, chatHistory, groupMembers) {
        // 查找最近的对话中是否有明确的人物提及
        const recentMessages = chatHistory.slice(-6); // 最近3轮对话
        
        for (let i = recentMessages.length - 1; i >= 0; i--) {
            const message = recentMessages[i];
            if (message.role === 'user') {
                // 在用户消息中查找人物名称
                for (const member of groupMembers) {
                    if (message.content.includes(member)) {
                        return member;
                    }
                }
            } else if (message.role === 'assistant') {
                // 在AI回复中查找人物名称
                for (const member of groupMembers) {
                    if (message.content.includes(member)) {
                        return member;
                    }
                }
            }
        }
        
        return null; // 无法确定具体目标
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

    // 生成古人选择列表 - 只显示在线的古人
    const onlineAncientNames = ancientPeople
        .filter(ancient => ancient.isOnline)
        .map(ancient => ancient.name);
    
    if (onlineAncientNames.length < 2) {
        // 如果在线古人少于2个，显示提示
        modalList.innerHTML = `
            <div class="text-center p-6 text-gray-500">
                <p>当前在线的古人不足2位，无法创建群聊。</p>
                <p class="text-sm mt-2">请等待更多古人上线后再试。</p>
            </div>
        `;
        confirmBtn.disabled = true;
    } else {
        onlineAncientNames.forEach(name => {
            const item = document.createElement('div');
            item.className = 'flex items-center gap-2 p-2 rounded hover:bg-scroll/10 cursor-pointer';
            item.innerHTML = `
                            <input type="checkbox" id="group-${name}" class="form-checkbox rounded text-bamboo" data-name="${name}">
                            <label for="group-${name}" class="flex-1 cursor-pointer">${name}</label>
                            <span class="text-xs text-green-600">在线</span>
                        `;
            modalList.appendChild(item);
        });
    }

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
        // 结束当前活跃对话
        if (currentChatId && chatWindows[currentChatId]) {
            const chatData = chatWindows[currentChatId];
            if (chatData.type === 'private') {
                onlineStatusManager.removeActiveConversation(chatData.name);
            }
        }
        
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
    // 清除头像缓存，应用新的统一背景颜色
    clearAvatarCache();
    
    // 初始化古人列表
    initAncientList();

    // 初始化群聊模态框
    initGroupModal();

        // 初始化初始屏幕输入框
        initInitialScreen();
        
        // 启动动态在线状态管理器
        onlineStatusManager.init();
        console.log('动态在线状态管理器已启动');

    // 初始化标题效果
    setTimeout(() => {
    document.querySelector('h1.brush-write').style.opacity = 1;
}, 500);

    // 5秒后让苏轼上线并显示提醒
    setTimeout(() => {
        updateAncientOnlineStatus('苏轼', true);
        showOnlineNotification('苏轼');
    }, 5000);
    
    // 页面卸载时清理活跃对话
    window.addEventListener('beforeunload', function() {
        if (currentChatId && chatWindows[currentChatId]) {
            const chatData = chatWindows[currentChatId];
            if (chatData.type === 'private') {
                onlineStatusManager.removeActiveConversation(chatData.name);
            }
        }
    });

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
        
        // 判断是否为杜甫私聊，如果是则嵌入数字人，否则保持原视频逻辑
        const isDuFu = currentChatId && chatWindows[currentChatId] && chatWindows[currentChatId].type === 'private' && chatWindows[currentChatId].name === '杜甫';
        if (isDuFu) {
            videoOverlay.innerHTML = `
                <div class="video-container" style="width: 100%; max-width: 360px; max-height: 100%; margin-top: -150px;">
                    <div class="bg-paper rounded-lg shadow-2xl overflow-hidden">
                        <div class="p-4 border-b border-scroll/30 flex justify-between items-center bg-gradient-to-r from-bamboo/10 to-scroll/10">
                            <div class="flex items-center gap-3">
                                <div class="w-8 h-8 rounded-full bg-bamboo/20 flex items-center justify-center">
                                    <i class="fa fa-video-camera text-bamboo"></i>
                                </div>
                                <h3 class="text-xl font-bold text-ink">杜甫 · 数字人</h3>
                            </div>
                            <button id="close-video-modal" class="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors">
                                <i class="fa fa-times text-gray-500"></i>
                            </button>
                        </div>
                        <div class="p-3 bg-paper">
                            <iframe id="myIframe"
                                    src="https://yh.bdbdigital.com/yihuaVideoPreview?id=zdO2t2&fullScreen=1"
                                    frameborder="0"
                                    style="width:320px;height:540px;margin:0 auto;display:block;border-radius:8px;">
                            </iframe>
                            <div class="mt-3 text-xs text-gray-600 text-center">
                                <a href="https://yh.bdbdigital.com/yihuaVideoPreview?id=zdO2t2&fullScreen=1" target="_blank" class="underline">在新窗口打开</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            videoOverlay.innerHTML = `
                <div class="video-container" style="width: 100%; max-width: 800px; max-height: 100%; margin-top: -150px;">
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
        
        if (isDuFu) {
            // 数字人 iframe 交互
            const iframe = videoOverlay.querySelector('#myIframe');
            const handleMessage = function(e) {
                if (!e || !e.data || !e.data.type) return;
                if (e.data.type === 'question') {
                    const userQuestion = e.data.value;
                    fetch('/api/chat', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ q: userQuestion })
                    })
                    .then(r => r.json())
                    .then(res => {
                        iframe.contentWindow.postMessage({
                            answer: res.answer || '',
                            begin_sign: true,
                            finish: true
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
                    // 可在此处理数字人播报完成事件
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

