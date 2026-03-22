import service from './request'

// 会话相关接口
export const startSession = (data) => { 
    return service.post('/api/psychological-chat/session/start', data) }

export const getSessionList = (params) => {
    return service.get('/api/psychological-chat/sessions', { params })
}

// 用户登录接口
export const userLogin = (data) => {
    return service.post('/api/user/login', data)
}

// 用户注册接口
export const userRegister = (data) => {
    return service.post('/api/user/add', data)
}

export const getSessionDetail = (sessionId) => {
    return service.get(`/api/psychological-chat/sessions/${sessionId}/messages`)
}
    