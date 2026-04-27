import service from "@/utils/request"

// 获取用户token
export function login(data) {
  return service.post('/user/login', data)
}

// 退出登录
export function logout() {
  return service.post('/user/logout')
}