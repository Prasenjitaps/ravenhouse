/**
 * Raven House - Echoes & Reverberations Island (Preact)
 * Reactive comments thread, optimistic echo submission, and instant deletion
 */

import { render } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { getSessionUser } from '../core/state.js';

export function EchoesIsland({ postId }) {
    const user = getSessionUser();
    const [echoes, setEchoes] = useState([]);
    const [inputBody, setInputBody] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);

    const fetchEchoes = async () => {
        if (!postId) return;
        try {
            const res = await fetch(`/api/comments?postId=${encodeURIComponent(postId)}`);
            if (res.ok) {
                const data = await res.json();
                setEchoes(data.comments || []);
            }
        } catch (e) {
            console.error("Error fetching echoes:", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchEchoes();
    }, [postId]);

    const handleSubmit = async (e) => {
        e?.preventDefault();
        const text = inputBody.trim();
        if (!text || !user || !postId || submitting) return;

        setSubmitting(true);
        // Optimistic addition
        const tempId = 'temp-' + Date.now();
        const optimisticEcho = {
            id: tempId,
            postId,
            authorUsername: user.username,
            authorDisplayName: user.displayName || user.username,
            avatarId: user.avatarId || 'avatar-raven',
            body: text,
            createdAt: Date.now()
        };

        setEchoes(prev => [...prev, optimisticEcho]);
        setInputBody('');

        try {
            const res = await fetch('/api/comments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.passwordHash
                },
                body: JSON.stringify({
                    postId,
                    body: text
                })
            });

            if (res.ok) {
                if (window.triggerHaptic) window.triggerHaptic('light');
                fetchEchoes();
            } else {
                const err = await res.json().catch(() => ({}));
                alert(err.error || "Could not leave echo.");
                fetchEchoes(); // rollback
            }
        } catch (err) {
            console.error("Error submitting echo:", err);
            fetchEchoes(); // rollback
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (commentId) => {
        if (!user) return;
        // Optimistic removal
        setEchoes(prev => prev.filter(c => c.id !== commentId));

        try {
            const res = await fetch(`/api/comments?id=${encodeURIComponent(commentId)}`, {
                method: 'DELETE',
                headers: {
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.passwordHash
                }
            });

            if (res.ok) {
                if (window.triggerHaptic) window.triggerHaptic('selection');
            } else {
                fetchEchoes(); // rollback
            }
        } catch (e) {
            fetchEchoes(); // rollback
        }
    };

    return (
        <div className="echoes-island-container">
            <div className="echoes-header">
                <h4>Echoes of the Soul ({echoes.length})</h4>
            </div>

            {/* Echoes List */}
            <div className="echoes-list-scroll">
                {loading ? (
                    <div className="echoes-loading">Listening for reverberations...</div>
                ) : echoes.length === 0 ? (
                    <div className="echoes-empty">No footsteps left behind yet. Leave the first quiet reverberation.</div>
                ) : (
                    echoes.map(echo => {
                        const isOwn = echo.authorUsername === user?.username;
                        return (
                            <div key={echo.id} className="echo-card-item glass">
                                <div className="echo-avatar-col">
                                    {window.getAvatarHtml ? (
                                        <div dangerouslySetInnerHTML={{ __html: window.getAvatarHtml(echo.avatarId) }} />
                                    ) : (
                                        <span>{echo.authorUsername?.substring(0, 2).toUpperCase()}</span>
                                    )}
                                </div>
                                <div className="echo-content-col">
                                    <div className="echo-author-row">
                                        <span className="echo-author-name">{echo.authorDisplayName || echo.authorUsername}</span>
                                        <span className="echo-time-tag">
                                            {typeof window.timeAgo === 'function' 
                                                ? window.timeAgo(echo.createdAt) 
                                                : new Date(echo.createdAt).toLocaleDateString()}
                                        </span>
                                        {isOwn && (
                                            <button 
                                                className="btn-echo-delete" 
                                                onClick={() => handleDelete(echo.id)}
                                                title="Silence echo"
                                            >
                                                ✕
                                            </button>
                                        )}
                                    </div>
                                    <p className="echo-body-text">{echo.body}</p>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* Echo Input Box */}
            {user ? (
                <form className="echo-form-box" onSubmit={handleSubmit}>
                    <textarea
                        className="echo-textarea"
                        placeholder="Leave a quiet reverberation in response..."
                        value={inputBody}
                        onInput={(e) => setInputBody(e.target.value)}
                        rows="2"
                    />
                    <button 
                        type="submit" 
                        className="btn-submit-echo" 
                        disabled={submitting || !inputBody.trim()}
                    >
                        {submitting ? "Echoing..." : "Leave Echo"}
                    </button>
                </form>
            ) : (
                <div className="echo-guest-prompt">
                    <button 
                        className="btn-echo-enter-house"
                        onClick={() => window.openAuthModal && window.openAuthModal()}
                    >
                        Enter the House to Echo
                    </button>
                </div>
            )}
        </div>
    );
}

// Mount helper
export function mountEchoesIsland(targetElementOrId, postId) {
    const el = typeof targetElementOrId === 'string' 
        ? document.getElementById(targetElementOrId) 
        : targetElementOrId;
    if (!el || !postId) return;
    render(<EchoesIsland postId={postId} />, el);
}

if (typeof window !== 'undefined') {
    window.mountEchoesIsland = mountEchoesIsland;
}
