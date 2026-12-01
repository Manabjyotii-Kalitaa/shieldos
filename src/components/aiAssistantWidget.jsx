import { useState } from 'react'
import { Bot, X, Send } from 'lucide-react'
import { useSendAiChatMutation } from '../features/ai/aiApiSlice.jsx'

const AiAssistantWidget = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [input, setInput] = useState('')
    const [messages, setMessages] = useState([
        { role: 'ai', text: 'Hi! Ask me to list open tasks, summarize reports, or assign a new task.' },
    ])

    const [sendAiChat, { isLoading }] = useSendAiChatMutation()

    const handleSend = async (e) => {
        e.preventDefault()
        if (!input.trim() || isLoading) return

        const userMsg = input.trim()
        setMessages((prev) => [...prev, { role: 'user', text: userMsg }])
        setInput('')

        try {
            const res = await sendAiChat(userMsg).unwrap()
            setMessages((prev) => [...prev, { role: 'ai', text: res.reply }])
        } catch (err) {
            const safeText =
                typeof err?.data?.message === 'string' && !err.data.message.startsWith('{')
                    ? err.data.message
                    : 'Assistant is temporarily unavailable. Please try again in a moment.'

            setMessages((prev) => [...prev, { sender: 'ai', text: safeText }])
        }
    }

    return (
        <div className="ai-widget">
            {isOpen && (
                <div className="ai-widget__panel">
                    <div className="ai-widget__header">
                        <span>SheildOS assistant</span>
                        <button type="button" onClick={() => setIsOpen(false)} aria-label="Close">
                            <X size={18} />
                        </button>
                    </div>

                    <div className="ai-widget__messages">
                        {messages.map((m, idx) => (
                            <div key={idx} className={`ai-widget__msg ai-widget__msg--${m.role}`}>
                                {m.text}
                            </div>
                        ))}
                        {isLoading && <div className="ai-widget__msg ai-widget__msg--ai">Thinking...</div>}
                    </div>

                    <form className="ai-widget__form" onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Ask about tasks or reports..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                        />
                        <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send">
                            <Send size={16} />
                        </button>
                    </form>
                </div>
            )}

            <button
                type="button"
                className="ai-widget__fab"
                onClick={() => setIsOpen((prev) => !prev)}
                title="AI Assistant"
                aria-label="Toggle AI Assistant"
            >
                <Bot size={24} />
            </button>
        </div>
    )
}

export default AiAssistantWidget