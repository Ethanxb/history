const axios = require('axios');
// 假设Authorization中的令牌是固定的，如果需要动态获取可参考百度翻译的token获取方式
const AUTHORIZATION = "Bearer HvTcSOwLEOCMqqwqhBbS:wHoERcsaTprLKMpHQtTr";

async function main(question) {
    const options = {
        method: 'POST',
        url: 'https://spark-api-open.xf-yun.com/v1/chat/completions',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': AUTHORIZATION
        },
        data: {
            "max_tokens": 4096,
            "top_k": 4,
            "temperature": 0.5,
            "messages": [
                {
                    "role": "user",
                    "content": question
                }
            ],
            "model": "lite",
            "stream": true
        },
        responseType: 'stream'
    };

    return new Promise((resolve, reject) => {
        axios(options)
            .then(response => {
                let fullContent = ''; // 仅存储完整内容

                response.data.on('data', (chunk) => {
                    const chunkStr = chunk.toString('utf-8');

                    // 处理非结束标识的chunk
                    if (!chunkStr.includes('[DONE]')) {
                        try {
                            // 提取JSON部分
                            const jsonStr = chunkStr.replace(/^data: /, '').trim();
                            const data = JSON.parse(jsonStr);

                            // 拼接内容
                            if (data.choices && data.choices[0]?.delta?.content) {
                                fullContent += data.choices[0].delta.content;
                            }
                        } catch (e) {
                            console.error('解析chunk失败:', e);
                        }
                    }
                });

                response.data.on('end', () => {
                    // 直接返回拼接后的content
                    resolve(fullContent);
                });
            })
            .catch(error => {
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