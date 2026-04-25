//导入请求工具类
import request from '@/utils/request.js'
import qs from 'qs'
import router from '@/router'

export const parseTokenServer = ()=>{
  return request.post('/user/parseToken')
}
export const login = (user)=>{

  return request.post('/user/login',user,{
  headers: {
      'Content-Type': 'application/json' // 覆盖全局 Content-Type
    }
  })
}
export const loginOut = ()=>{
  localStorage.removeItem('Authorization')
  router.push('/login')
  return
}
export const getUserInfo = ()=>{
  return request.post('/user/getUserInfo')
}

export const updateUserInfo = (user)=>{
  return request.post('/user/updateUserInfo',user,{
  headers: {
      'Content-Type': 'application/json' // 覆盖全局 Content-Type
    }
  })
}

export const uploadfileService = (id,file,method)=>{

  const formData = new FormData()
  formData.append('file', file)
  formData.append('id', id)
  formData.append('method', method)
  console.log("file" + file)
  console.log("id" + id)

  return request.post('/upload/file',formData,{
    headers: {
      'Content-Type': 'multipart/form-data'
      //'Content-Type': 'application/json' // 覆盖全局 Content-Type
    },
  })
}

  export const resetPasswordService = (passwordForm)=>{
    return request.post('/user/resetPassword',passwordForm,
      {
      headers: {
        //x-www-form-urlencoded
        'Content-Type': 'application/x-www-form-urlencoded'
        }
      }
    )
  }