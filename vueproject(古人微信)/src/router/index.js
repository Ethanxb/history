//导入vue-router
import { createRouter, createWebHistory } from 'vue-router'
// //导入组件
// import LoginVue from '@/views/Login.vue'
// import LayoutVue from '@/views/Layout.vue'

import IndexVue from '@/views/index.vue'
import baseVue from '@/views/user/baseInfo.vue'
import loginVue from '@/views/login.vue'
import poetVue from '@/views/friend/poet.vue'
import poemVue from '@/views/poems/poem.vue'
import lifeVue from '@/views/lifes/life.vue'

// //定义路由关系
// const routes = [
//     { path: '/login', component: LoginVue },
//     { path: '/', component: LayoutVue }
// ]
const routes = [
    {
        path: '/', component: IndexVue,
        //重定向
        // redirect: '/index',
        //子路由
        children: [
            { path: '/baseInfo', component: baseVue },
            { path: '/poet',component: poetVue},
            { path: '/poem', component: poemVue },
            { path: '/life', component: lifeVue },

        ]
    },
    {
        path: '/login', component: loginVue
    },

]

//创建路由器
const router = createRouter({
    history: createWebHistory(),
    routes: routes
});



router.beforeEach((to, from, next) => {
    const isAuthenticated = localStorage.getItem('Authorization')

    // 不需要认证的白名单路径
    const whiteList = ['/login']

    if (!isAuthenticated) {
        // 未登录时访问需要权限的页面
        if (!whiteList.includes(to.path)) {
            localStorage.removeItem('Authorization')
            next('/login')
        } else {
            // 允许访问白名单页面
            next()
        }
    } else if (to.path === '/login') {
        // 已登录时重复访问登录页，重定向到首页
        next('/')
    } else {
        // 正常放行其他需要权限的页面
        next()
    }
})



export default router