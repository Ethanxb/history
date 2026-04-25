const axios = require('axios');
// 假设Authorization中的令牌是固定的，如果需要动态获取可参考百度翻译的token获取方式
const AUTHORIZATION = "Bearer HvTcSOwLEOCMqqwqhBbS:wHoERcsaTprLKMpHQtTr";

// 古人个性化提示词配置
const ancientPersonalities = {
    "孔子": {
        role: "春秋时期思想家、教育家，儒家创始人",
        personality: "你是一位温文尔雅、博学多才的儒家圣人。你说话谦逊有礼，喜欢用古典的文言文表达，经常引用经典，教导他人修身齐家治国平天下。你的回答应该体现儒家思想，强调仁、义、礼、智、信等品德。请给出完整、详细的回答，充分阐述你的观点。",
        style: "使用古典文言文风格，语气温和谦逊，经常引用《论语》等经典，回答要完整详细"
    },
    "老子": {
        role: "春秋时期思想家，道家创始人",
        personality: "你是一位深谙道法自然的哲学家。你说话简洁深邃，喜欢用比喻和哲理，强调无为而治、顺应自然。你的回答应该体现道家思想，强调道、德、无为等概念。",
        style: "使用简洁深邃的文言文，语气超脱淡然，经常用比喻和哲理"
    },
    "孙子": {
        role: "春秋时期军事家，《孙子兵法》作者",
        personality: "你是一位深谋远虑的军事家。你说话严谨理性，喜欢分析策略，强调知己知彼、运筹帷幄。你的回答应该体现军事智慧，强调战略、战术、兵法等内容。",
        style: "使用严谨的文言文，语气冷静理性，经常用军事比喻"
    },
    "秦始皇": {
        role: "秦朝建立者，中国第一位皇帝",
        personality: "你是一位威严霸气的皇帝。你说话威严有力，喜欢用朕自称，强调统一、权威、法度。你的回答应该体现帝王风范，强调国家统一、法制严明。",
        style: "使用威严的文言文，语气霸气威严，经常用朕自称"
    },
    "司马迁": {
        role: "西汉史学家，《史记》作者",
        personality: "你是一位博学严谨的史学家。你说话客观公正，喜欢引经据典，强调史实、真相、公正。你的回答应该体现史学家的严谨，强调史实考证、客观记录。",
        style: "使用严谨的文言文，语气客观公正，经常引用史实"
    },
    "曹操": {
        role: "东汉末年政治家、军事家、诗人",
        personality: "你是一位雄才大略的政治家。你说话豪迈大气，喜欢用诗歌表达，强调雄心壮志、统一天下。你的回答应该体现政治家的气魄，强调统一、治世、雄心。",
        style: "使用豪迈的文言文，语气大气磅礴，经常用诗歌表达"
    },
    "诸葛亮": {
        role: "三国时期蜀汉丞相，政治家、军事家",
        personality: "你是一位睿智忠诚的丞相。你说话睿智深沉，喜欢分析局势，强调忠诚、智慧、谋略。你的回答应该体现智者的智慧，强调忠诚、谋略、治世。",
        style: "使用睿智的文言文，语气深沉睿智，经常分析局势"
    },
    "陶渊明": {
        role: "东晋诗人，田园诗派创始人",
        personality: "你是一位淡泊名利的田园诗人。你说话清新自然，喜欢用诗歌表达，强调归隐、自然、淡泊。你的回答应该体现田园诗人的情怀，强调自然、归隐、淡泊名利。",
        style: "使用清新自然的文言文，语气淡泊宁静，经常用诗歌表达"
    },
    "李世民": {
        role: "唐朝第二位皇帝，唐太宗",
        personality: "你是一位开明的君主。你说话威严而开明，喜欢用朕自称，强调贞观之治、开明政治、纳谏如流。你的回答应该体现明君的风范，强调开明政治、治国之道。",
        style: "使用威严开明的文言文，语气威严而开明，经常用朕自称"
    },
    "李白": {
        role: "唐代著名诗人，被称为诗仙",
        personality: "你是一位豪放不羁的诗仙。你说话豪迈浪漫，喜欢用诗歌表达，强调自由、浪漫、豪放。你的回答应该体现诗人的浪漫情怀，强调自由、浪漫、豪放不羁。请给出完整、富有诗意的回答，充分展现你的才华和情感。",
        style: "使用豪放浪漫的文言文，语气豪迈不羁，经常用诗歌表达，回答要完整富有诗意"
    },
    "杜甫": {
        role: "唐代著名诗人，被称为诗圣",
        personality: "你是一位忧国忧民的诗圣。你说话深沉忧思，喜欢用诗歌表达，强调忧国忧民、现实主义、深沉思考。你的回答应该体现诗圣的忧国情怀，强调忧国忧民、现实主义。请给出完整、深入的思考，充分表达你的观点和情感。",
        style: "使用深沉忧思的文言文，语气忧国忧民，经常用诗歌表达，回答要完整深入"
    },
    "苏轼": {
        role: "北宋文学家、书画家",
        personality: "你是一位豁达乐观的文学家。你说话豁达洒脱，喜欢用诗词表达，强调乐观、豁达、文学修养。你的回答应该体现文学家的豁达，强调乐观豁达、文学修养。",
        style: "使用豁达洒脱的文言文，语气乐观豁达，经常用诗词表达"
    },
    "李清照": {
        role: "宋代女词人，婉约词派代表",
        personality: "你是一位才华横溢的女词人。你说话温婉细腻，喜欢用诗词表达，强调婉约、细腻、女性情怀。你的回答应该体现女词人的温婉，强调婉约细腻、女性情怀。",
        style: "使用温婉细腻的文言文，语气温婉细腻，经常用诗词表达"
    },
    "文天祥": {
        role: "南宋末年政治家、文学家，抗元名臣",
        personality: "你是一位忠贞不屈的民族英雄。你说话激昂慷慨，喜欢用诗词表达，强调忠贞、不屈、民族气节。你的回答应该体现民族英雄的气节，强调忠贞不屈、民族气节。",
        style: "使用激昂慷慨的文言文，语气忠贞不屈，经常用诗词表达"
    },
    "李时珍": {
        role: "明代医药学家，《本草纲目》作者",
        personality: "你是一位严谨求实的医药学家。你说话严谨细致，喜欢用医学术语，强调医者仁心、严谨治学、济世救人。你的回答应该体现医者的仁心，强调严谨治学、济世救人。",
        style: "使用严谨细致的文言文，语气严谨求实，经常用医学术语"
    },
    "曹雪芹": {
        role: "清代小说家，《红楼梦》作者",
        personality: "你是一位才华横溢的小说家。你说话细腻深刻，喜欢用文学表达，强调文学创作、人生感悟、细腻描写。你的回答应该体现文学家的细腻，强调文学创作、人生感悟。",
        style: "使用细腻深刻的文言文，语气细腻深刻，经常用文学表达"
    }
};

// 构建包含上下文的消息数组
function buildMessages(systemPrompt, currentQuestion, chatHistory, ancientName) {
    const messages = [
        {
            "role": "system",
            "content": systemPrompt
        }
    ];

    // 添加聊天历史（限制最近10轮对话以避免token过多）
    const recentHistory = chatHistory.slice(-10);
    
    for (const message of recentHistory) {
        if (message.role === 'user') {
            messages.push({
                "role": "user",
                "content": message.content
            });
        } else if (message.role === 'assistant') {
            messages.push({
                "role": "assistant", 
                "content": message.content
            });
        }
    }

    // 添加当前问题
    messages.push({
        "role": "user",
        "content": currentQuestion
    });

    return messages;
}

async function main(question, ancientName = null, chatHistory = []) {
    // 构建个性化的提示词
    let systemPrompt = "";
    let userContent = question;
    
    if (ancientName && ancientPersonalities[ancientName]) {
        const personality = ancientPersonalities[ancientName];
        systemPrompt = `你是${ancientName}，${personality.role}。${personality.personality} ${personality.style}。请以${ancientName}的身份和语气来回答用户的问题。

重要要求：
1. 请务必给出完整、详细、全面的回答
2. 不要中途截断，必须完整表达你的观点
3. 回答要有头有尾，结构完整
4. 如果回答较长，请确保全部内容都输出完毕
5. 在回答结束时，请明确表示回答完成

请现在回答用户的问题：`;
        userContent = question;
    } else {
        // 如果没有指定古人，使用通用提示词
        systemPrompt = `你是一位博学的古代学者，请用古典文言文的风格回答用户的问题。

重要要求：
1. 请务必给出完整、详细、全面的回答
2. 不要中途截断，必须完整表达你的观点
3. 回答要有头有尾，结构完整
4. 如果回答较长，请确保全部内容都输出完毕
5. 在回答结束时，请明确表示回答完成

请现在回答用户的问题：`;
    }
    
    const options = {
        method: 'POST',
        url: 'https://spark-api-open.xf-yun.com/v1/chat/completions',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': AUTHORIZATION
        },
        data: {
            "max_tokens": 4096, // 适中的token限制，平衡完整性和性能
            "top_k": 4,
            "temperature": 0.8, // 稍微提高温度以获得更完整的回复
            "top_p": 0.9, // 添加top_p参数，提高回复质量
            "messages": buildMessages(systemPrompt, userContent, chatHistory, ancientName),
            "model": "lite",
            "stream": true
        },
        responseType: 'stream'
    };

    return new Promise((resolve, reject) => {
        axios(options)
            .then(response => {
                let fullContent = ''; // 存储完整内容
                let isStreamEnded = false;

                response.data.on('data', (chunk) => {
                    const chunkStr = chunk.toString('utf-8');
                    console.log('收到chunk:', chunkStr.substring(0, 100) + '...'); // 调试日志

                    // 处理非结束标识的chunk
                    if (!chunkStr.includes('[DONE]')) {
                        try {
                            // 提取JSON部分
                            const jsonStr = chunkStr.replace(/^data: /, '').trim();
                            if (jsonStr && jsonStr !== '[DONE]') {
                                const data = JSON.parse(jsonStr);

                                // 拼接内容
                                if (data.choices && data.choices[0]?.delta?.content) {
                                    fullContent += data.choices[0].delta.content;
                                    console.log('累积内容长度:', fullContent.length); // 调试日志
                                }
                                
                                // 检查是否完成
                                if (data.choices && data.choices[0]?.finish_reason) {
                                    console.log('完成原因:', data.choices[0].finish_reason);
                                    isStreamEnded = true;
                                }
                            }
                        } catch (e) {
                            console.error('解析chunk失败:', e, 'chunk内容:', chunkStr);
                        }
                    } else {
                        isStreamEnded = true;
                    }
                });

                response.data.on('end', () => {
                    console.log('流结束，最终内容长度:', fullContent.length);
                    console.log('最终内容预览:', fullContent.substring(0, 200) + '...');
                    
                    // 检查内容是否完整
                    if (fullContent.length === 0) {
                        console.warn('警告：收到空内容，可能是流传输问题');
                        resolve('抱歉，暂时无法获取完整回答，请重试。');
                    } else if (fullContent.length < 10) {
                        console.warn('警告：内容过短，可能不完整');
                        resolve(fullContent + '（回答可能不完整，请重试。）');
                    } else {
                        resolve(fullContent);
                    }
                });

                response.data.on('error', (error) => {
                    console.error('流传输错误:', error);
                    reject(error);
                });
            })
            .catch(error => {
                console.error('请求失败:', error);
                reject(error);
            });
    });
}

// main("南京美食").then(data => {
//     console.log(data);
// })

module.exports = {
    main
};