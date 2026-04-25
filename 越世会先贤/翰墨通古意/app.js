//导入express 模块
const express = require('express');
//2.创建app
const app = express();
//3.创建路由


//添加解析post请求的中间件，需拓展参数容量
app.use(express.json({limit: '50mb'}));
app.use(express.urlencoded({limit: '50mb'}));

//加载cors模块
const cors = require('cors');
app.use(cors());



//4.智能问答接口
const xinghuoRouter = require('./router/XinghuoRouter');
app.post('/api/xinghuo',(req,res) => {
    //获取页面上送的问题和古人身份
    let question = req.body.question;
    let ancientName = req.body.ancientName || null;
    let chatHistory = req.body.chatHistory || []; // 接收聊天历史
    xinghuoRouter.main(question, ancientName, chatHistory).then(result => {
        res.send(result);
    }).catch(error => {
        console.error('AI接口调用失败:', error);
        res.status(500).send('抱歉，暂时无法获取答案。');
    })
})


//4.启动服务器
app.listen(3000, () => {
    console.log('server running at http://127.0.0.1:3000');
})