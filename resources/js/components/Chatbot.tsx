import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, ThumbsUp, ThumbsDown } from 'lucide-react';
import axios from 'axios';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
    sessionId?: string;
    feedback?: 'positive' | 'negative' | null;
    showFeedback?: boolean;
}

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: 'Halo! Saya asisten virtual Portal Investasi Balikpapan. Ada yang bisa saya bantu terkait investasi di Balikpapan?',
            timestamp: new Date(),
            showFeedback: false, // Welcome message doesn't need feedback
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Prevent body scroll when chat is open on mobile
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const handleSendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        const userMessage: Message = {
            role: 'user',
            content: inputMessage,
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);

        try {
            // Prepare history for API (exclude first welcome message)
            const history = messages.slice(1).map((msg) => ({
                role: msg.role,
                content: msg.content,
            }));

            const response = await axios.post('/api/chat', {
                message: inputMessage,
                history: history,
            }, {
                timeout: 30000, // 30 seconds timeout
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                }
            });

            // Check if response is successful and has data
            if (response.data && response.data.success && response.data.response) {
                const assistantMessage: Message = {
                    role: 'assistant',
                    content: response.data.response,
                    timestamp: new Date(),
                    sessionId: response.data.session_id,
                    showFeedback: true, // Show feedback buttons for AI responses
                    feedback: null,
                };
                setMessages((prev) => [...prev, assistantMessage]);
            } else {
                throw new Error('Invalid response format');
            }
        } catch (error: any) {
            console.error('Error sending message:', error);

            let errorContent = 'Maaf, terjadi kesalahan. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.';

            // Handle different types of errors
            if (error.response) {
                // Server responded with error status
                const status = error.response.status;
                const errorData = error.response.data;

                if (errorData?.message) {
                    errorContent = errorData.message;
                } else if (status === 429) {
                    errorContent = 'Sistem sedang sibuk. Silakan tunggu beberapa saat dan coba lagi.';
                } else if (status === 400) {
                    errorContent = 'Permintaan tidak valid. Silakan coba dengan pertanyaan yang berbeda.';
                } else if (status === 403) {
                    errorContent = 'Akses ditolak. Silakan hubungi administrator atau DPMPTSP di 0542-8512311.';
                } else if (status >= 500) {
                    errorContent = 'Terjadi kesalahan server. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.';
                } else {
                    errorContent = 'Terjadi kesalahan. Silakan coba lagi atau hubungi DPMPTSP di 0542-8512311.';
                }
            } else if (error.request) {
                // Request was made but no response received
                errorContent = 'Tidak dapat terhubung ke server. Silakan periksa koneksi internet Anda.';
            } else if (error.code === 'ECONNABORTED') {
                // Request timeout
                errorContent = 'Permintaan timeout. Silakan coba lagi.';
            }

            const errorMessage: Message = {
                role: 'assistant',
                content: errorContent,
                timestamp: new Date(),
            };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleFeedback = async (messageIndex: number, isHelpful: boolean) => {
        const message = messages[messageIndex];
        if (!message.sessionId) return;

        try {
            await axios.post('/api/chat/feedback', {
                conversation_id: message.sessionId,
                is_helpful: isHelpful,
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                }
            });

            // Update message feedback state
            setMessages((prev) =>
                prev.map((msg, index) =>
                    index === messageIndex
                        ? { ...msg, feedback: isHelpful ? 'positive' : 'negative' }
                        : msg
                )
            );
        } catch (error) {
            console.error('Error sending feedback:', error);
            // Silently fail - don't show error to user for feedback
        }
    };

    return (
        <>
            {/* Floating Chat Button */}
            {!isOpen && (
                <button
                    onClick={() => setIsOpen(true)}
                    className="fixed bottom-4 right-4 z-50 flex h-12 w-12 sm:h-14 sm:w-14 sm:bottom-6 sm:right-6 items-center justify-center rounded-full bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] text-white shadow-lg transition-all hover:scale-110 hover:shadow-xl"
                    aria-label="Open chat"
                >
                    <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                </button>
            )}

            {/* Chat Window */}
            {isOpen && (
                <>
                    {/* Mobile Backdrop */}
                    <div
                        className="fixed inset-0 z-40 bg-black/20 sm:hidden"
                        onClick={() => setIsOpen(false)}
                    />

                    <div className="chatbot-window chatbot-mobile fixed inset-4 z-50 flex flex-col rounded-2xl bg-white shadow-2xl sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[400px] md:w-[450px] max-h-[calc(100vh-2rem)] sm:max-h-[600px]">
                        {/* Header */}
                        <div className="flex items-center justify-between rounded-t-2xl bg-gradient-to-r from-[#0ea5e9] to-[#0284c7] px-4 py-3 sm:px-6 sm:py-4 text-white">
                            <div className="flex items-center gap-2 sm:gap-3">
                                <div className="flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-white/20">
                                    <Bot className="h-4 w-4 sm:h-6 sm:w-6" />
                                </div>
                                <div>
                                    <h3 className="text-sm sm:text-base font-semibold">Asisten Investasi</h3>
                                    <p className="text-xs text-white/80">Online</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="rounded-full p-1 transition-colors hover:bg-white/20"
                                aria-label="Close chat"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="chatbot-messages flex-1 overflow-y-auto bg-slate-50 p-3 sm:p-4">
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`mb-4 flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                                        }`}
                                >
                                    <div
                                        className={`flex max-w-[85%] sm:max-w-[80%] gap-2 ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                                            }`}
                                    >
                                        {/* Avatar */}
                                        <div
                                            className={`flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full ${message.role === 'user'
                                                ? 'bg-[#0ea5e9]'
                                                : 'bg-slate-200'
                                                }`}
                                        >
                                            {message.role === 'user' ? (
                                                <User className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                                            ) : (
                                                <Bot className="h-3 w-3 sm:h-4 sm:w-4 text-slate-600" />
                                            )}
                                        </div>

                                        {/* Message Bubble */}
                                        <div className={`flex flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                                            <div
                                                className={`rounded-2xl px-3 py-2 sm:px-4 ${message.role === 'user'
                                                    ? 'bg-[#0ea5e9] text-white'
                                                    : 'bg-white text-slate-900 shadow-sm'
                                                    }`}
                                                style={{
                                                    maxHeight: 'none',
                                                    overflow: 'visible',
                                                    height: 'auto'
                                                }}
                                            >
                                                <p className="whitespace-pre-wrap text-sm leading-relaxed break-words" style={{ overflowWrap: 'anywhere' }}>
                                                    {message.content}
                                                </p>
                                                <p
                                                    className={`mt-1 text-xs ${message.role === 'user'
                                                        ? 'text-white/70'
                                                        : 'text-slate-400'
                                                        }`}
                                                >
                                                    {message.timestamp.toLocaleTimeString('id-ID', {
                                                        hour: '2-digit',
                                                        minute: '2-digit',
                                                    })}
                                                </p>
                                            </div>

                                            {/* Feedback Buttons - Only for assistant messages */}
                                            {message.role === 'assistant' && message.showFeedback && (
                                                <div className="flex items-center gap-1 mt-2">
                                                    <span className="text-xs text-slate-500 mr-2">Apakah ini membantu?</span>
                                                    <button
                                                        onClick={() => handleFeedback(index, true)}
                                                        disabled={message.feedback !== null}
                                                        className={`p-1 rounded-full transition-colors ${message.feedback === 'positive'
                                                            ? 'bg-green-100 text-green-600'
                                                            : message.feedback === null
                                                                ? 'hover:bg-green-50 text-slate-400 hover:text-green-600'
                                                                : 'text-slate-300 cursor-not-allowed'
                                                            }`}
                                                        title="Helpful"
                                                    >
                                                        <ThumbsUp className="h-3 w-3" />
                                                    </button>
                                                    <button
                                                        onClick={() => handleFeedback(index, false)}
                                                        disabled={message.feedback !== null}
                                                        className={`p-1 rounded-full transition-colors ${message.feedback === 'negative'
                                                            ? 'bg-red-100 text-red-600'
                                                            : message.feedback === null
                                                                ? 'hover:bg-red-50 text-slate-400 hover:text-red-600'
                                                                : 'text-slate-300 cursor-not-allowed'
                                                            }`}
                                                        title="Not helpful"
                                                    >
                                                        <ThumbsDown className="h-3 w-3" />
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Loading Indicator */}
                            {isLoading && (
                                <div className="mb-4 flex justify-start">
                                    <div className="flex gap-2">
                                        <div className="flex h-7 w-7 sm:h-8 sm:w-8 flex-shrink-0 items-center justify-center rounded-full bg-slate-200">
                                            <Bot className="h-3 w-3 sm:h-4 sm:w-4 text-slate-600" />
                                        </div>
                                        <div className="flex items-center gap-1 rounded-2xl bg-white px-3 py-2 sm:px-4 shadow-sm">
                                            <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.3s]"></div>
                                            <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:-0.15s]"></div>
                                            <div className="h-2 w-2 animate-bounce rounded-full bg-slate-400"></div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <div className="border-t border-slate-200 bg-white p-3 sm:p-4 rounded-b-2xl">
                            <div className="flex gap-2">
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ketik pertanyaan Anda..."
                                    className="chatbot-input flex-1 rounded-full border border-slate-300 px-3 py-2 sm:px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0ea5e9] focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]/20 min-w-0"
                                    disabled={isLoading}
                                    autoComplete="off"
                                    autoCapitalize="sentences"
                                />
                                <button
                                    onClick={handleSendMessage}
                                    disabled={!inputMessage.trim() || isLoading}
                                    className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#0ea5e9] text-white transition-all hover:bg-[#0284c7] disabled:cursor-not-allowed disabled:opacity-50"
                                    aria-label="Send message"
                                >
                                    <Send className="h-4 w-4" />
                                </button>
                            </div>
                            <p className="mt-2 text-center text-xs text-slate-400">
                                Powered by Gemini AI
                            </p>
                        </div>
                    </div>
                </>
            )}
        </>
    );
}
