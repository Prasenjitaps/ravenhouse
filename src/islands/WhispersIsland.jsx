/**
 * Raven House - Whispers Direct Messaging Island (Preact)
 * Reactive interactive conversation thread, reply quotes, quick hearts, and composer
 */

import { render } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import { getSessionUser } from '../core/state.js';
import { useStore, islandStore } from './store.js';

export function WhispersIsland() {
    const [user] = useStore(s => s.user);
    const [activePartner] = useStore(s => s.activeChatPartner);
    const [replyTarget, setReplyTarget] = useState(null);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [loading, setLoading] = useState(false);
    const [partnerInfo, setPartnerInfo] = useState({ name: 'Loading...', avatarId: 'avatar-raven' });
    const messagesEndRef = useRef(null);
    const textareaRef = useRef(null);

    // Fetch conversation messages
    const fetchMessages = async () => {
        if (!user || !activePartner) return;
        try {
            const headers = {
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.passwordHash
            };
            const res = await fetch(`/api/messages?username=${encodeURIComponent(activePartner)}`, { headers });
            if (res.ok) {
                const data = await res.json();
                setMessages(data.messages || []);
                if (data.partner) {
                    setPartnerInfo({
                        name: data.partner.displayName || data.partner.username,
                        avatarId: data.partner.avatarId || 'avatar-raven'
                    });
                }
            }
        } catch (err) {
            console.error("Failed to fetch whispers:", err);
        }
    };

    useEffect(() => {
        const chatLayout = document.querySelector('.chat-layout');
        if (activePartner) {
            document.body.classList.add('in-active-chat');
            if (chatLayout) chatLayout.classList.add('has-active-chat');
            setLoading(true);
            fetchMessages().finally(() => setLoading(false));
            const timer = setInterval(fetchMessages, 6000);
            return () => {
                clearInterval(timer);
                document.body.classList.remove('in-active-chat');
                if (chatLayout) chatLayout.classList.remove('has-active-chat');
            };
        } else {
            document.body.classList.remove('in-active-chat');
            if (chatLayout) chatLayout.classList.remove('has-active-chat');
        }
    }, [activePartner]);

    // Scroll to bottom on new messages
    useEffect(() => {
        if (messagesEndRef.current) {
            messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages.length]);

    const handleSend = async (forcedText = null, isHeart = false) => {
        const textToSend = forcedText || inputText.trim();
        if (!textToSend || !user || !activePartner) return;

        let finalBody = textToSend;
        if (isHeart) {
            finalBody = JSON.stringify({ text: 'heart', isHeart: true, replyTo: replyTarget });
        } else if (replyTarget) {
            finalBody = JSON.stringify({ text: textToSend, replyTo: replyTarget });
        }

        // Optimistic UI update
        const optimisticId = 'temp-' + Date.now();
        const optimisticMsg = {
            id: optimisticId,
            senderUsername: user.username,
            recipientUsername: activePartner,
            body: finalBody,
            createdAt: Date.now()
        };

        setMessages(prev => [...prev, optimisticMsg]);
        setInputText('');
        setReplyTarget(null);

        if (textareaRef.current) {
            textareaRef.current.style.height = '24px';
        }

        try {
            const res = await fetch('/api/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.passwordHash
                },
                body: JSON.stringify({
                    recipientUsername: activePartner,
                    messageText: finalBody
                })
            });

            if (res.ok) {
                if (window.triggerHaptic) window.triggerHaptic('light');
                fetchMessages();
                if (typeof window.loadInbox === 'function') window.loadInbox();
            }
        } catch (err) {
            console.error("Error sending whisper:", err);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleTextareaInput = (e) => {
        setInputText(e.target.value);
        e.target.style.height = 'auto';
        e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
    };

    if (!activePartner) {
        return (
            <div className="chat-empty-state">
                <div className="empty-state-card glass">
                    <div className="empty-state-illustration">
                        <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.2">
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                        </svg>
                    </div>
                    <h3>The Solitary Desk</h3>
                    <p>Select a kindred soul from the correspondence list to whisper across the quiet rooms.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="chat-pane-reactive glass">
            {/* Header */}
            <div className="chat-header-bar">
                <div className="chat-partner-info">
                    <button 
                        className="btn-chat-back-mobile" 
                        onClick={() => islandStore.setState({ activeChatPartner: null })}
                        aria-label="Back to inbox"
                    >
                        ←
                    </button>
                    <div className="chat-partner-avatar">
                        {window.getAvatarHtml ? (
                            <div dangerouslySetInnerHTML={{ __html: window.getAvatarHtml(partnerInfo.avatarId) }} />
                        ) : (
                            <span>{activePartner.substring(0, 2).toUpperCase()}</span>
                        )}
                        <span className="presence-dot"></span>
                    </div>
                    <div>
                        <h4 className="chat-partner-name">{partnerInfo.name}</h4>
                        <span className="chat-partner-username">@{activePartner}</span>
                    </div>
                </div>
                <div className="chat-header-actions">
                    <button 
                        className="btn-chat-dossier" 
                        onClick={() => typeof window.viewPartnerProfile === 'function' && window.viewPartnerProfile()}
                        title="View Soul Dossier"
                    >
                        Dossier
                    </button>
                </div>
            </div>

            {/* Message Thread */}
            <div className="chat-messages-scroll">
                {loading && messages.length === 0 ? (
                    <div className="chat-loading-notice">Gathering whispers from the breeze...</div>
                ) : messages.length === 0 ? (
                    <div className="chat-empty-notice">No words have been exchanged yet. Release the first whisper below.</div>
                ) : (
                    messages.map((msg) => {
                        const isOwn = msg.senderUsername === user?.username;
                        let parsedBody = { text: msg.body, isHeart: false, replyTo: null };
                        try {
                            const parsed = JSON.parse(msg.body);
                            if (typeof parsed === 'object' && parsed !== null) {
                                parsedBody = parsed;
                            }
                        } catch (_) {}

                        return (
                            <div 
                                key={msg.id} 
                                className={`chat-bubble-row ${isOwn ? 'own-row' : 'partner-row'}`}
                            >
                                <div className={`chat-bubble ${isOwn ? 'own-bubble' : 'partner-bubble'}`}>
                                    {parsedBody.replyTo && (
                                        <div className="chat-reply-quote">
                                            <span>Quoting whisper:</span>
                                            <p>{parsedBody.replyTo.text || parsedBody.replyTo}</p>
                                        </div>
                                    )}

                                    {parsedBody.isHeart || parsedBody.text === 'heart' ? (
                                        <div className="chat-heart-transmission" title="Tender Heart">
                                            <svg viewBox="0 0 24 24" width="28" height="28" fill="var(--peach)" stroke="var(--peach)" stroke-width="1.5">
                                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                                            </svg>
                                        </div>
                                    ) : (
                                        <p className="chat-bubble-text">{parsedBody.text}</p>
                                    )}

                                    <div className="chat-bubble-meta">
                                        <span className="chat-time-tag">
                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                        {!isOwn && (
                                            <button 
                                                className="btn-reply-whisper" 
                                                onClick={() => setReplyTarget(parsedBody.text)}
                                                title="Reply to whisper"
                                            >
                                                Quote
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Reply Target Bar */}
            {replyTarget && (
                <div className="chat-reply-bar">
                    <div className="reply-preview-text">
                        <span className="reply-label">Replying:</span>
                        <p>{replyTarget}</p>
                    </div>
                    <button className="btn-cancel-reply" onClick={() => setReplyTarget(null)}>✕</button>
                </div>
            )}

            {/* Composer */}
            <div className="chat-composer-bar">
                <textarea
                    ref={textareaRef}
                    className="chat-composer-textarea"
                    placeholder="Whisper your thoughts gently..."
                    value={inputText}
                    onInput={handleTextareaInput}
                    onKeyDown={handleKeyDown}
                    rows="1"
                />

                {inputText.trim().length > 0 ? (
                    <button 
                        className="btn-chat-send-active" 
                        onClick={() => handleSend()}
                        aria-label="Send whisper"
                    >
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="22" y1="2" x2="11" y2="13"/>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                    </button>
                ) : (
                    <button 
                        className="btn-quick-heart" 
                        onClick={() => handleSend('heart', true)}
                        title="Send heart transmission"
                        aria-label="Send heart"
                    >
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

// Mount function into specified container
export function mountWhispersIsland(targetId = 'reactive-whispers-root') {
    const el = document.getElementById(targetId);
    if (!el) return;
    render(<WhispersIsland />, el);
}

if (typeof window !== 'undefined') {
    window.mountWhispersIsland = mountWhispersIsland;
}
