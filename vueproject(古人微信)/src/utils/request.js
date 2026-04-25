//定制请求的实例

//导入axios  npm install axios
import axios from 'axios';
//定义一个变量,记录公共的前缀  ,  baseURL
//const baseURL = 'http://118.31.66.126:9990';
const baseURL = 'http://localhost:7000';
const instance = axios.create({baseURL})


// 请求拦截器
instance.interceptors.request.use(
    config => {
      // 从localStorage获取token
      const token = localStorage.getItem('Authorization')

      if (token) {
        // 将token添加到请求头（Bearer是常见认证方案前缀）
        config.headers['Authorization'] = `Bearer ${token}`
      }
      return config
    },
    error => {
      return Promise.reject(error)
    }
  )


//添加响应拦截器
instance.interceptors.response.use(
    result => {
        console.log(result.data);
        //如果业务状态码为0，代表本次操作成功
        if (result.data.code == 0) {
            return result.data;
        }

        //代码走到这里，代表业务状态码不是0，本次操作失败
        // alert(result.data.message || '服务异常,状态码不是0');
        // return Promise.reject(result.data);//异步的状态转化成失败的状态
        return result.data;
    },
    err => {
        alert('服务异常,请求出错');
        // return Promise.reject(err);//异步的状态转化成失败的状态
        return result.data;
    }
)


export default instance;