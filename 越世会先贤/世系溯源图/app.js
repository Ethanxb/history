const express = require('express');
const app = express();
const port = 8080;
const bodyParser = require('body-parser');
const cors = require('cors');

// 跨域与请求解析配置
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('file')); // 静态资源托管

// Neo4j 驱动初始化
const neo4j = require('neo4j-driver');
const driver = neo4j.driver(
    'bolt://localhost:7687',
    neo4j.auth.basic('neo4j', 'ljw1234560+') // 替换为你的 Neo4j 账号密码
);

// 查询中心节点及其直接关联的节点/关系
const getGraphData = async (name) => {
    const session = driver.session();
    const query = `
    MATCH (n:Object {name: $name})
    OPTIONAL MATCH (n)-[r]-(m)
    RETURN n, 
           collect(DISTINCT r) as direct_relations, 
           collect(DISTINCT m) as direct_nodes
    `;
    const params = { name };

    try {
        const result = await session.run(query, params);
        const nodes = new Map();
        const links = new Map();

        if (result.records.length > 0) {
            const record = result.records[0];
            const centralNode = record.get('n');
            const directRelations = record.get('direct_relations');
            const directNodes = record.get('direct_nodes');

            // 添加中心节点
            nodes.set(centralNode.identity.toInt(), {
                id: centralNode.identity.toInt(),
                name: centralNode.properties.name,
                type: 'central'
            });

            // 添加直接关联节点
            directNodes.forEach(node => {
                if (node && !nodes.has(node.identity.toInt())) {
                    nodes.set(node.identity.toInt(), {
                        id: node.identity.toInt(),
                        name: node.properties.name,
                        type: 'direct'
                    });
                }
            });

            // 添加直接关联关系
            directRelations.forEach(rel => {
                if (rel) {
                    const linkId = `${rel.start.toInt()}-${rel.end.toInt()}`;
                    if (!links.has(linkId)) {
                        links.set(linkId, {
                            source: rel.start.toInt(),
                            target: rel.end.toInt(),
                            relation: rel.properties.type,
                            type: 'direct'
                        });
                    }
                }
            });
        }

        return {
            nodes: Array.from(nodes.values()),
            links: Array.from(links.values())
        };
    } catch (error) {
        console.error('查询错误:', error);
        throw error;
    } finally {
        await session.close();
    }
};

// 图谱数据接口：前端通过此接口查询
app.get('/getGraphData', async (req, res) => {
    const name = req.query.name;
    try {
        const graphData = await getGraphData(name);
        res.json(graphData);
    } catch (error) {
        res.status(500).send('查询出错');
    }
});

// 启动服务
app.listen(port, () => {
    console.log(`服务器运行在 http://localhost:${port}/demo.html`);
});