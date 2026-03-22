<template>
    <div class="consultations-container">
        <div class="sidebar">
            <!--AI助手信息-->
            <div class="ai-assistant-info">
                <div class="breathing-circle">
                    <el-image style="width: 25px; height: 25px;" :src="iconURL" alt="AI助手" />
                </div>
                <h3 class="assistant-name">超暖心AI助手</h3>
                <div class="online-status">
                    <span class="status-dot"></span>
                    <span>在线服务中</span>
                </div>
            </div>
            
            <!--情绪花园-->
            <div class="emotion-garden">
                <div class="garden-header">
                    <span class="garden-title">情绪花园</span>
                </div>
                <div class="emotion-info">
                    <span class="emotion-name">中性</span>
                    <span class="emotion-score">50</span>
                </div>
                <div class="warm-tips">
                    <div class="emotion-status-text">
                        <span class="status-label">今天感觉</span>
                        <span class="status-emotion">很不错</span>
                    </div>
                    <div class="emotion-intensity">
                        <div class="intensity-dots">
                            <span class="dot active"></span>
                            <span class="dot active"></span>
                            <span class="dot"></span>
                        </div>
                        <span class="intensity-text">一般</span>
                    </div>
                    <div class="warm-suggestion">
                        <span class="suggestion-icon">💝</span>
                        <div class="suggestion-content">
                            <div class="suggestion-title">给你的小建议</div>
                            <div class="suggestion-text">情绪状态平稳</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!--会话历史-->
            <div class="session-history">
                <div class="section-title">会话历史</div>
                <div class="session-list">
                    <div v-for="session in sessionList" :key="session.id" @click="handleSessionClick(session)" class="session-item">
                        <div class="session-info">
                            <div class="session-main">
                                <div class="session-title">{{ session.sessionTitle }}</div>
                                <div class="session-meta">
                                    <span class="session-time">{{ session.startedAt }}</span>
                                </div>
                                <div class="session-preview">
                                    {{ session.lastMessageContent }}
                                </div>
                                <div class="session-status">
                                    <span>
                                        <el-icon><ChatRound /></el-icon>
                                        {{ session.messageCount || 0 }}
                                    </span>
                                    <span>
                                        <el-icon><Clock /></el-icon>
                                        {{ session.durationMinutes || 0 }}分钟
                                    </span>
                                </div>
                            </div>
                            <div class="session-actions">
                                <el-button class="action-button" text size="small" @click.stop="handleDeleteSession(session.id)">
                                    <el-icon style="color: red;"><DeleteFilled /></el-icon>
                                </el-button>
                            </div>
                        </div>
                    </div>
                    <div v-if="sessionList.length === 0" class="no-sessions-text">暂无会话记录</div>
                </div>
            </div>
        </div>
        
        <!--右侧聊天区域-->
        <div class="chat-main">
            <!--聊天头部-->
            <div class="chat-header">
                <div class="header-left">
                    <div class="chat-avatar">
                        <el-image style="width: 32px; height: 32px;" :src="iconURL" alt="AI助手" />
                    </div>
                    <div class="chat-info">
                        <h2>宁波AI助手</h2>
                        <p>您的贴心AI心理健康助手</p>
                    </div>
                </div>
                <div class="header-right">
                    <button class="new-chat-btn" @click="createNewSession" title="开始新会话">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <!--聊天消息区域-->
            <div class="chat-messages">
                <div class="message-item ai-message">
                    <div class="message-avatar">
                        <el-image style="width: 20px; height: 20px;" :src="iconURL" alt="AI助手" />
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            您好！我是小暖，您的AI心理健康助手。很高兴陪伴您，为您提供温暖的心理支持。请告诉我，今天您感觉怎么样？有什么想要分享的吗？
                        </div>
                        <div class="message-time">刚刚</div>
                    </div>
                </div>
                <!--消息列表-->
                <div v-for="message in messages" :key="message.id" :class="['message-item', message.senderType === '1' ? 'user-message' : 'ai-message']">
                    <div class="message-avatar">
                        <el-image v-if="message.senderType === '1'" :src="iconUserURL" style="width: 32px; height: 32px; border-radius: 50%;" alt="用户" />
                        <el-image v-else :src="iconAiURL" style="width: 32px; height: 32px; border-radius: 50%;" alt="AI助手" />
                    </div>
                    <div class="message-content">
                        <div class="message-bubble">
                            <!--思考时显示三个点-->
                            <div v-if="(message.senderType === '2' || message.senderType === 2) && isAiTyping && message.content === '正在思考...'" class="typing-indicator">
                                <div class="typing-dot"></div>
                                <div class="typing-dot"></div>
                                <div class="typing-dot"></div>
                            </div>
                            <!--AI错误处理-->
                            <div v-else-if="message.isError" class="error-message">
                                <p>{{ message.content }}</p>
                            </div>
                            <!--AI正常的-->
                            <MarkdownRenderer v-else-if="message.senderType === '2' || message.senderType === 2" :content="message.content" :is-ai-message="true" />
                            <p v-else-if="message.content" v-html="formatMessageContent(message.content)"></p>
                        </div>
                        <div class="message-time">{{ message.senderType === '2' && isAiTyping ? '正在输入中' : message.createdAt }}</div>
                    </div>
                </div>
            </div>
            
            <!--输入区域-->
            <div class="chat-input">
                <div class="input-container">
                    <el-input
                        v-model="userMessage"
                        type="textarea"
                        :rows="3"
                        placeholder="请输入您想要分享的内容..."
                        resize="none"
                        :disabled="isAiTyping"
                        @keydown.enter.prevent="handleKeyDown"
                        class="message-input"
                        clearable
                    />
                    <div class="input-footer">
                        <span class="input-hint">按Enter发送，Shift+Enter换行</span>
                        <span class="char-count">{{ userMessage.length }}/500</span>
                    </div>
                </div>
                <el-button class="send-btn" type="primary" @click="sendMessage">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
                    </svg>
                </el-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { startSession, getSessionList ,getSessionDetail} from '../api/frontend'
import { API_BASE_URL } from '../api/request'
import { ChatRound, Clock, DeleteFilled } from '@element-plus/icons-vue'
// 流式请求
import { fetchEventSource } from '@microsoft/fetch-event-source'
import MarkdownRenderer from './MarkdownRenderer.vue'
// 定义AI助手是否正在输入
const isAiTyping = ref(false)
const iconURL = new URL('@/assets/images/robot-fill.png', import.meta.url).href
const iconUserURL = new URL('@/assets/images/users.png', import.meta.url).href
const iconAiURL = new URL('@/assets/images/robot-fill.png', import.meta.url).href
// 定义用户输入消息
const userMessage = ref('')


// 定义当前会话
const currentSession = ref(null)
const sessionList = ref([])

// 定义消息列表
const messages = ref([])

// 键盘输入事件处理
const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault()
        sendMessage()
    }
}
// 新建对话
const createNewSession = () => {
    const newSession = {
        sessionId: `temp_${Date.now()}`,
        status: 'TEMP',
        sessionTitle: '新对话'
    }
    currentSession.value = newSession
    // 清空消息列表
    messages.value = []
    ElMessage.success('已开始新会话')
}
// 开始新会话
const startNewSession = (initialMessage) => {
    const sessionParam = {
        initialMessage: initialMessage
    }
    if (currentSession.value.sessionTitle === '新对话') {
        sessionParam.sessionTitle = `AI助手-${new Date().toLocaleString()}`
    } else {
        sessionParam.sessionTitle = currentSession.value.sessionTitle
    }
    //调用后端接口创建新对象
    startSession(sessionParam).then(res => {
        console.log('创建会话响应:', res)
        // 从 res.data 中读取数据（拦截器返回的是 response.data）
        const responseData = res.data || res
        const sessionId = responseData.sessionId || responseData.id
        
        if (!sessionId) {
            console.error('创建会话失败: 未返回sessionId', res)
            ElMessage.error('创建会话失败，请重试')
            isAiTyping.value = false
            return
        }
        
        //将后端返回的数据转为会话对象
        const sessionData = {
            sessionID: sessionId,
            status: responseData.status || 'ACTIVE',
            sessionTitle: sessionParam.sessionTitle
        }

        //如果是临时会话，更新数据
        if (currentSession.value && currentSession.value.status === 'TEMP') {
            //更新为正式会话
            Object.assign(currentSession.value, sessionData)
        }else{
            //否则创建新会话
            currentSession.value = sessionData
        }
        
        //更新会话列表
        getSessionPage()
        //开始AI响应 - 使用后端返回的sessionId（用户消息已在sendMessage中添加）
        startAIResponse(sessionId, initialMessage)
    }).catch(err => {
        console.error('创建会话失败:', err)
        ElMessage.error('创建会话失败，请重试')
        isAiTyping.value = false
    })
}

// 用户发送消息
const sendMessage = () => {
    if (!userMessage.value.trim()) return
    if (isAiTyping.value) {
        ElMessage.warning('请等待AI助手完成当前输入')
        return
    }
    
    const message = userMessage.value.trim()
    
    // 添加用户消息到列表
    messages.value.push({
        id: `user_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
        senderType: '1',
        content: message,
        createdAt: new Date().toLocaleTimeString()
    })
    
    userMessage.value = ''
    
    // 如果没有会话记录，则新建会话
    if (currentSession.value.status === 'TEMP') {
        startNewSession(message)
    } else {
        // 已有会话，直接调用流式接口
        const sessionId = currentSession.value.sessionID || currentSession.value.sessionId
        if (!sessionId) {
            ElMessage.error('会话ID不存在，请新建会话')
            return
        }
        startAIResponse(sessionId, message)
    }
}

const getSessionPage = () => {
    getSessionList({
        pageNum: 1,
        pageSize: 10
    }).then(res => {
        console.log('会话列表响应:', res)
        // 根据后端返回格式，数据在 res.data.records 中
        sessionList.value = res.data?.records || res.records || []
    }).catch(err => {
        console.error('获取会话列表失败:', err)
    })
}

// 点击会话
const handleSessionClick = (session) => {
    //更新当前会话对象数据 - 直接使用session.id，不要加前缀
    const sessionData = {
        sessionID: session.id,
        status: "ACTIVE",
        sessionTitle: session.sessionTitle
    }
    currentSession.value = sessionData
    
    // 获取会话消息详情
    getSessionDetail(session.id).then(res => {
        console.log('会话消息:', res)
        // 根据后端返回格式调整
        messages.value = res.data?.records || res.data || []
    }).catch(err => {
        console.error('获取会话消息失败:', err)
        ElMessage.error('获取会话消息失败')
    })
}

const startAIResponse = (sessionId,userMessage) => {
    console.log('startAIResponse 被调用, sessionId:', sessionId, 'userMessage:', userMessage)
    if(isAiTyping.value){
        ElMessage.error('请等待AI助手完成当前输入')
        return
    }

    isAiTyping.value = true
    const aiMessage = {
        id:`ai_${Date.now()}_${Math.random().toString(36).substring(2,9)}`,
        senderType: '2',
        content: '正在思考...',
        createdAt: new Date().toLocaleTimeString()
    }
    messages.value.push(aiMessage)
    const lastIndex = messages.value.length - 1
    console.log('已添加AI消息, 索引:', lastIndex)
    
    //调用流式接口
    const ctrl = new AbortController()
    console.log('开始调用流式接口, sessionId:', String(sessionId), 'userMessage:', userMessage)
    
    // 流式接口完整URL - 生产环境需要完整地址
    const streamUrl = `${API_BASE_URL}/api/psychological-chat/stream`
    console.log('流式接口URL:', streamUrl)
    
    fetchEventSource(streamUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'token': localStorage.getItem('token'),
            'Accept': 'text/event-stream'
        },
        body: JSON.stringify({
            sessionId: String(sessionId),
            userMessage: userMessage || ''
        }),
        signal: ctrl.signal,
        openWhenHidden: true, // 页面隐藏时也保持连接
        async onopen(response) {
            console.log('流式接口 onopen, status:', response.status)
            if (response.ok) {
                console.log('连接成功建立')
                return // 正常连接
            }
            // 连接失败
            console.error('连接失败:', response.status)
            throw new Error(`连接失败: ${response.status}`)
        },
        onmessage(event) {
            console.log('onmessage 收到:', event.data, 'event.event:', event.event)
            
            // 处理 done 事件
            if (event.event === 'done' || event.data === '[DONE]') {
                console.log('收到结束信号')
                isAiTyping.value = false
                return
            }
            
            const raw = event.data?.trim()
            if (!raw) return
            
            let payload
            try {
                payload = JSON.parse(raw)
            } catch(e) {
                console.log('非JSON数据，直接作为文本处理:', raw)
                // 如果不是JSON，直接当作文本内容追加
                const currentContent = messages.value[lastIndex].content
                if (currentContent === '正在思考...') {
                    messages.value[lastIndex].content = raw
                } else {
                    messages.value[lastIndex].content = currentContent + raw
                }
                return
            }
            
            console.log('解析后的payload:', payload)
            const code = String(payload.code)
            
            if (code === '200' && payload.data) {
                const newContent = payload.data.content || ''
                const currentContent = messages.value[lastIndex].content
                console.log('更新内容, 新:', newContent, '旧:', currentContent)
                
                if (currentContent === '正在思考...') {
                    messages.value[lastIndex].content = newContent
                } else {
                    // 判断是增量还是全量（如果新内容包含旧内容则是全量）
                    if (newContent.startsWith(currentContent)) {
                        messages.value[lastIndex].content = newContent
                    } else {
                        messages.value[lastIndex].content = currentContent + newContent
                    }
                }
            } else if (code === '-1') {
                console.log('收到错误码 -1')
                messages.value[lastIndex].content = payload.msg || '服务器繁忙，请稍后再试'
                isAiTyping.value = false
                ctrl.abort()
                ElMessage.warning(payload.msg || '服务器繁忙，请稍后再试')
            }
        },
        onerror(err) {
            console.error('流式接口 onerror:', err)
            isAiTyping.value = false
            messages.value[lastIndex].content = 'AI助手遇到了问题，请稍后再试'
            ElMessage.error('连接出错')
            throw err // 抛出错误停止重试
        },
        onclose() {
            console.log('流式接口 onclose')
            isAiTyping.value = false
        }
    })
}

//错误处理函数
const handleError = (error) => {
    const lastIndex = messages.value.length - 1
    if (lastIndex >= 0 && messages.value[lastIndex]) {
        messages.value[lastIndex].content = 'AI助手遇到了问题，请稍后再试'
    }
    isAiTyping.value = false
    ElMessage.error('获取AI消息失败')
}
const handleDeleteSession = (sessionId) => {
    // TODO: 这里可以调用删除接口，暂时仅做前端删除
    sessionList.value = sessionList.value.filter(item => item.id !== sessionId)
    ElMessage.success('删除会话成功')
}

const formatMessageContent = (content) => {
    return content.replace(/\n/g, '<br>')
}

onMounted(() => {
    createNewSession()
    getSessionPage()
})
</script>

<style scoped lang="scss">
.consultations-container {
    margin: 0 auto;
    width: 1200px;
    display: flex;
    gap: 20px;
    padding: 20px;
    .sidebar {
        width: 320px;
        .ai-assistant-info {
            margin-bottom: 20px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 8px 32px rgba(251, 146, 60, 0.06), 0 2px 8px rgba(0, 0, 0, 0.04);
            border: 1px solid rgba(251, 146, 60, 0.08);
            backdrop-filter: blur(10px);
            transition: all 0.3s ease;
            .breathing-circle {
                width: 60px;
                height: 60px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 12px;
                animation: breathing 4s ease-in-out infinite;
                box-shadow: 0 6px 24px rgba(251, 146, 60, 0.25);
                position: relative;
            }
            .assistant-name {
                font-size: 16px;
                font-weight: 700;
                background: linear-gradient(135deg, #fb923c, #f59e0b);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-align: center;
                background-clip: text;
                margin: 0 0 12px;
            }
            .online-status {
                display: flex;
                align-items: center;
                justify-content: center;
                color: #059669;
                font-size: 12px;
                font-weight: 600;
                .status-dot {
                    width: 8px;
                    height: 8px;
                    background: #059669;
                    border-radius: 50%;
                    margin-right: 8px;
                    animation: pulse 2s infinite;
                    box-shadow: 0 0 8px rgba(5, 150, 105, 0.4);
                }
            }
        }
        .session-history {
            background: white;
            border-radius: 16px;
            padding: 16px;
            box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
            margin-bottom: 20px;
            min-height: 250px;
            display: flex;
            flex-direction: column;
            .section-title {
                font-size: 16px;
                font-weight: 600;
                color: #333;
                margin: 0 0 16px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                
            }
            .session-list {
                overflow-y: auto;
                max-height: 200px;
                scrollbar-width: thin;
                scrollbar-color: rgba(64, 150, 255, 0.3) transparent;
                .session-item {
                    position: relative;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    padding: 12px;
                    margin-bottom: 8px;
                    border-radius: 12px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    border: 2px solid transparent;
                    &:hover {
                        background: #f8f9ff;
                        border-color: #e6f0ff;
                    }
                    &.active {
                        background: #e6f0ff;
                        border-color: #4096ff;
                    }
                    .session-info {
                        flex: 1;
                        display: flex;
                        align-items: flex-start;
                        justify-content: space-between;
                        gap: 8px;
                        
                        .session-main {
                            flex: 1;
                            min-width: 0;
                            
                            .session-title {
                                font-weight: 500;
                                font-size: 14px;
                                color: #333;
                                margin-bottom: 4px;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }
                            .session-meta {
                                display: flex;
                                align-items: center;
                                gap: 8px;
                                margin-bottom: 6px;
                                .session-time {
                                    font-size: 12px;
                                    color: #999;
                                }
                            }
                            .session-preview {
                                font-size: 12px;
                                color: #666;
                                margin-bottom: 6px;
                                white-space: nowrap;
                                overflow: hidden;
                                text-overflow: ellipsis;
                            }
                            .session-status {
                                display: flex;
                                align-items: center;
                                gap: 12px;
                                span {
                                    font-size: 12px;
                                    color: #999;
                                    display: flex;
                                    align-items: center;
                                    gap: 4px;
                                }
                            }
                        }
                        .session-actions {
                            flex-shrink: 0;
                            .action-button {
                                color: #999;
                                &:hover {
                                    color: #f56c6c;
                                }
                            }
                        }
                    }
                }
                .no-sessions-text {
                    text-align: center;
                    font-size: 14px;
                    color: #999;
                }
            }
        }
        .emotion-garden {
            background: linear-gradient(135deg, #fef9e7 0%, #fcf4e6 50%, #f6f0e8 100%);
            border-radius: 20px;
            padding: 16px;
            margin-bottom: 20px;
            box-shadow: 0 8px 32px rgba(252, 244, 230, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.2);
            position: relative;
            overflow: hidden;
            min-height: 300px;
            
            .garden-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                margin-bottom: 20px;
                position: relative;
                z-index: 2;
                .garden-title {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    font-size: 16px;
                    font-weight: 600;
                    color: #8b4513;
                }
            }
            .emotion-info {
                margin: 0 auto;
                width: 80px;
                height: 80px;
                border-radius: 50%;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 10;
                box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.8);
                background: linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%);
                color: #fff;
                .emotion-name {
                    font-size: 15px;
                    font-weight: 600;
                    line-height: 1;
                    margin-bottom: 2px;
                }
                .emotion-score {
                    font-size: 14px;
                    font-weight: 700;
                    opacity: 0.9;
                }
            }
            .warm-tips {
                text-align: center;
                margin-bottom: 16px;
                .emotion-status-text {
                    margin-bottom: 12px;
                    .status-label {
                        font-size: 14px;
                        color: #8b7355;
                        margin-right: 8px;
                    }
                    .status-emotion {
                        font-size: 16px;
                        font-weight: 600;
                        padding: 4px 12px;
                        border-radius: 16px;
                        display: inline-block;
                    }
                }
                .emotion-intensity {
                    margin-bottom: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    .intensity-dots {
                        display: flex;
                        gap: 4px;
                        .dot {
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                            background: #e0e0e0;
                            transition: all 0.3s ease;
                            &.active {
                                background: linear-gradient(135deg, #ff9a9e, #fecfef);
                                transform: scale(1.2);
                                box-shadow: 0 2px 8px rgba(255, 154, 158, 0.4);
                            }
                        }
                    }
                    .intensity-text {
                        font-size: 12px;
                        color: #8b7355;
                        font-weight: 500;
                    }
                }
                .warm-suggestion {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.8));
                    border-radius: 16px;
                    padding: 12px;
                    margin-bottom: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 10px;
                    border: 1px solid rgba(255, 255, 255, 0.6);
                    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
                    .suggestion-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .suggestion-content {
                        text-align: left;
                        flex: 1;
                        .suggestion-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #8b7355;
                            margin-bottom: 6px;
                        }
                        .suggestion-text {
                            font-size: 13px;
                            color: #6b5b47;
                            line-height: 1.5;
                        }
                    }
                }
                .healing-actions {
                    margin-bottom: 16px;
                    .actions-title {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        font-size: 14px;
                        font-weight: 600;
                        color: #8b7355;
                        margin-bottom: 16px;
                    }
                    .actions-list {
                        display: flex;
                        flex-direction: column;
                        gap: 10px;
                        .action-item {
                            background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
                            border-radius: 12px;
                            padding: 12px;
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            border: 1px solid rgba(255, 255, 255, 0.5);
                            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
                            text-align: left;
                            .action-icon {
                                font-size: 14px;
                                color: #ffd700;
                                flex-shrink: 0;
                            }
                            .action-text {
                                font-size: 12px;
                                color: #6b5b47;
                                line-height: 1.4;
                                flex: 1;
                            }
                        }
                    }
                }
                .risk-notice {
                    background: linear-gradient(135deg, #fff9e6, #ffeaa7);
                    border-radius: 16px;
                    padding: 16px;
                    display: flex;
                    align-items: flex-start;
                    gap: 12px;
                    border: 1px solid rgba(255, 234, 167, 0.6);
                    box-shadow: 0 6px 20px rgba(255, 234, 167, 0.3);
                    .notice-icon {
                        font-size: 20px;
                        flex-shrink: 0;
                        margin-top: 2px;
                    }
                    .notice-content {
                        flex: 1;
                        .notice-title {
                            font-size: 14px;
                            font-weight: 600;
                            color: #d4840f;
                            margin-bottom: 6px;
                        }
                        .notice-text {
                            font-size: 13px;
                            color: #b8740c;
                            line-height: 1.5;
                        }
                    }
                }
            }
        }
    }
    .chat-main {
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 252, 250, 0.98) 100%);
        border-radius: 20px;
        box-shadow: 0 12px 40px rgba(251, 146, 60, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04);
        border: 1px solid rgba(251, 146, 60, 0.1);
        backdrop-filter: blur(10px);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        flex: 1;
        .chat-header {
            background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%);
            color: white;
            padding: 20px 24px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            position: relative;
            flex-shrink: 0;
            .header-left {
                display: flex;
                align-items: center;
                .chat-avatar {
                    width: 48px;
                    height: 48px;
                    background: rgba(255, 255, 255, 0.25);
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-right: 16px;
                    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                    position: relative;
                    z-index: 1;
                }
                .chat-info {
                    h2 {
                        font-size: 20px;
                        font-weight: 700;
                        margin-bottom: 4px;
                    }
                    p {
                        font-size: 14px;
                        opacity: 0.9;
                    }
                }
            }
            .header-right {
                .new-chat-btn {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: white;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: all 0.3s ease;
                    &:hover {
                        background: rgba(255, 255, 255, 0.3);
                        transform: scale(1.05);
                    }
                }
            }
        }
        .chat-messages {
            flex: 1;
            overflow-y: auto;
            padding: 24px;
            display: flex;
            flex-direction: column;
            gap: 16px;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 252, 248, 0.05) 100%);
            min-height: 0;
            max-height: calc(100vh - 200px);
            scrollbar-width: thin;
            scrollbar-color: rgba(251, 146, 60, 0.3) transparent;
            .message-item {
                display: flex;
                align-items: flex-start;
                gap: 12px;
                .message-avatar {
                    width: 32px;
                    height: 32px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 14px;
                    color: white;
                    flex-shrink: 0;
                }
                &.ai-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #fb923c, #f59e0b);
                        box-shadow: 0 4px 12px rgba(251, 146, 60, 0.3);
                    }
                }
                &.user-message {
                    .message-avatar {
                        background: linear-gradient(135deg, #6b7280, #4b5563);
                        box-shadow: 0 4px 12px rgba(107, 114, 128, 0.3);
                    }
                }
                .message-content {
                    max-width: 70%;
                    .message-bubble {
                        background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 252, 248, 0.95) 100%);
                        border-radius: 16px;
                        padding: 12px 16px;
                        position: relative;
                        animation: fadeInUp 0.4s ease-out;
                        border: 1px solid rgba(251, 146, 60, 0.1);
                        box-shadow: 0 4px 16px rgba(251, 146, 60, 0.05);
                        .typing-indicator {
                            display: flex;
                            gap: 4px;
                            padding: 8px 0;
                            .typing-dot {
                                width: 8px;
                                height: 8px;
                                background: #ccc;
                                border-radius: 50%;
                                animation: typing 1.5s ease-in-out infinite;
                                &:nth-child(2) {
                                    animation-delay: 0.2s;
                                }
                                &:nth-child(3) {
                                    animation-delay: 0.4s;
                                }   
                            }
                        }
                        /* 错误消息样式 */
                        .error-message {
                            background: linear-gradient(135deg, #FEF2F2 0%, #FECACA 100%);
                            border: 1px solid #F87171;
                            border-radius: 12px;
                            padding: 12px 16px;
                            color: #991B1B;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        }
                    }
                    .message-time {
                        font-size: 12px;
                        color: #999;
                        margin-top: 4px;
                    }
                }
            }
        }
        .chat-input {
            border-top: 1px solid rgba(251, 146, 60, 0.1);
            padding: 20px 24px;
            display: flex;
            gap: 12px;
            align-items: flex-end;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 252, 248, 0.7) 100%);
            backdrop-filter: blur(10px);
            flex-shrink: 0;
            .input-container {
                flex: 1;
            }
            .input-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                font-size: 12px;
                color: #78716c;
                font-weight: 500;
            }
            .send-btn {
                height: 60px;
                width: 60px;
                border-radius: 16px;
                background: linear-gradient(135deg, #fb923c 0%, #f59e0b 100%) !important;
                border: none !important;
                box-shadow: 0 6px 20px rgba(251, 146, 60, 0.25);
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
                &:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(251, 146, 60, 0.35);
                }
            }

        }

    }
}

// 动画关键帧
@keyframes breathing {
    0%, 100% {
        transform: scale(1);
        box-shadow: 0 6px 24px rgba(251, 146, 60, 0.25);
    }
    50% {
        transform: scale(1.05);
        box-shadow: 0 8px 32px rgba(251, 146, 60, 0.35);
    }
}

@keyframes pulse {
    0%, 100% {
        opacity: 1;
        transform: scale(1);
    }
    50% {
        opacity: 0.7;
        transform: scale(1.1);
    }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes typing {
    0%, 100% {
        transform: translateY(0);
        opacity: 0.5;
    }
    50% {
        transform: translateY(-5px);
        opacity: 1;
    }
}
</style>