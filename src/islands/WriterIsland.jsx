/**
 * Raven House - Writing Desk & Postcard Crafter Island (Preact)
 * Reactive parchment editor, live word counters, typography preview, and vintage wax seals
 */

import { render } from 'preact';
import { useState, useMemo } from 'preact/hooks';
import { getSessionUser } from '../core/state.js';
import { STAMP_SVGS, WAX_INSIGNIA_SVGS, playWaxSound } from '../features/writer/writer-service.js';

export function WriterIsland() {
    const user = getSessionUser();
    const [mode, setMode] = useState('quill'); // 'quill' | 'postcard'
    
    // Quill editor state
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [category, setCategory] = useState('poetry');
    const [font, setFont] = useState('font-serif');
    const [theme, setTheme] = useState('theme-raven');
    const [isPrivate, setIsPrivate] = useState(false);
    const [releasing, setReleasing] = useState(false);
    const [releasedSuccess, setReleasedSuccess] = useState(false);

    // Postcard atelier state
    const [salutation, setSalutation] = useState('Dearest Kindred Soul,');
    const [postcardBody, setPostcardBody] = useState('');
    const [signoff, setSignoff] = useState('With quiet fondness,');
    const [sender, setSender] = useState(user?.displayName || 'Anonymous Soul');
    const [recipient, setRecipient] = useState('A Kindred Soul');
    const [locationStr, setLocationStr] = useState('Somewhere in Raven House');
    const [paper, setPaper] = useState('parchment');
    const [postcardFont, setPostcardFont] = useState('font-calligraphy');
    const [stamp, setStamp] = useState('raven');
    const [waxColor, setWaxColor] = useState('burgundy');
    const [waxInsignia, setWaxInsignia] = useState('raven');
    const [isWaxPressed, setIsWaxPressed] = useState(false);

    // Live word & character counters
    const wordCount = useMemo(() => {
        const text = mode === 'quill' ? body : postcardBody;
        return text.trim() ? text.trim().split(/\s+/).length : 0;
    }, [body, postcardBody, mode]);

    const readingTimeMinutes = useMemo(() => {
        return Math.max(1, Math.ceil(wordCount / 200));
    }, [wordCount]);

    const handleWaxPress = () => {
        setIsWaxPressed(true);
        playWaxSound();
        if (window.triggerHaptic) window.triggerHaptic('success');
        setTimeout(() => setIsWaxPressed(false), 1200);
    };

    const handleReleaseQuill = async () => {
        if (!user) {
            alert("Please enter the house (login) before releasing words to the wind.");
            if (window.openAuthModal) window.openAuthModal();
            return;
        }

        if (!title.trim() || !body.trim()) {
            alert("Please let your words fill the page before releasing them.");
            return;
        }

        setReleasing(true);
        try {
            const res = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.passwordHash
                },
                body: JSON.stringify({
                    title: title.trim(),
                    body: body.trim(),
                    category,
                    font,
                    theme,
                    isPrivate,
                    mood: null,
                    backdrop: null
                })
            });

            if (res.ok) {
                if (window.triggerHaptic) window.triggerHaptic('success');
                setReleasedSuccess(true);
                setTitle('');
                setBody('');
                if (typeof window.fetchPosts === 'function') await window.fetchPosts();
                setTimeout(() => {
                    setReleasedSuccess(false);
                    location.hash = '#sanctuary';
                    const el = document.getElementById('sanctuary');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 1500);
            } else {
                const err = await res.json().catch(() => ({}));
                alert(err.error || "Could not release words.");
            }
        } catch (e) {
            alert("Connection error. Please try again.");
        } finally {
            setReleasing(false);
        }
    };

    const handleReleasePostcard = async () => {
        if (!user) {
            if (window.openAuthModal) window.openAuthModal();
            return;
        }

        if (!postcardBody.trim()) {
            alert("Please pen a message before sealing your postcard.");
            return;
        }

        setReleasing(true);
        const formatted = `${salutation}\n\n${postcardBody.trim()}\n\n${signoff}\n${sender}\n\n[To: ${recipient} | At: ${locationStr}]`;
        const moodMeta = `wax:${waxColor}:${waxInsignia}|stamp:${stamp}|paper:${paper}`;

        try {
            const res = await fetch('/api/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Auth-Username': user.username,
                    'X-Auth-Password-Hash': user.passwordHash
                },
                body: JSON.stringify({
                    title: `Postcard to ${recipient}`,
                    body: formatted,
                    category: 'postcard',
                    font: postcardFont,
                    theme: `theme-${paper}`,
                    isPrivate: false,
                    mood: moodMeta,
                    backdrop: null
                })
            });

            if (res.ok) {
                playWaxSound();
                if (window.triggerHaptic) window.triggerHaptic('success');
                setReleasedSuccess(true);
                setPostcardBody('');
                if (typeof window.fetchPosts === 'function') await window.fetchPosts();
                setTimeout(() => {
                    setReleasedSuccess(false);
                    location.hash = '#sanctuary';
                    const el = document.getElementById('sanctuary');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                }, 1500);
            } else {
                const err = await res.json().catch(() => ({}));
                alert(err.error || "Could not release postcard.");
            }
        } catch (e) {
            alert("Connection error. Please try again.");
        } finally {
            setReleasing(false);
        }
    };

    return (
        <div className="writer-island-container">
            {/* Mode Switcher */}
            <div className="writer-mode-tabs">
                <button 
                    className={`btn-mode-tab ${mode === 'quill' ? 'active' : ''}`}
                    onClick={() => setMode('quill')}
                >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M12 20h9"/>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                    <span>Parchment Desk</span>
                </button>
                <button 
                    className={`btn-mode-tab ${mode === 'postcard' ? 'active' : ''}`}
                    onClick={() => setMode('postcard')}
                >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8">
                        <rect x="2" y="4" width="20" height="16" rx="2"/>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                    </svg>
                    <span>Postcard Atelier</span>
                </button>
            </div>

            {/* Quill Parchment Desk Mode */}
            {mode === 'quill' && (
                <div className={`parchment-desk-reactive ${theme} ${font}`}>
                    {/* Controls Bar */}
                    <div className="desk-controls-bar">
                        <div className="control-group">
                            <span className="control-label">Form:</span>
                            {['poetry', 'journal', 'creation'].map(cat => (
                                <button 
                                    key={cat} 
                                    className={`btn-token ${category === cat ? 'active' : ''}`}
                                    onClick={() => setCategory(cat)}
                                >
                                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                                </button>
                            ))}
                        </div>

                        <div className="control-group">
                            <span className="control-label">Hand:</span>
                            {['font-serif', 'font-typewriter', 'font-gothic'].map(f => (
                                <button 
                                    key={f} 
                                    className={`btn-token ${font === f ? 'active' : ''}`}
                                    onClick={() => setFont(f)}
                                >
                                    {f.replace('font-', '')}
                                </button>
                            ))}
                        </div>

                        <div className="desk-metrics">
                            <span>{wordCount} words</span>
                            <span>·</span>
                            <span>~{readingTimeMinutes} min read</span>
                        </div>
                    </div>

                    {/* Writing Paper */}
                    <div className="parchment-sheet">
                        <input
                            type="text"
                            className="parchment-title-input"
                            placeholder="A Title to Anchor the Silence..."
                            value={title}
                            onInput={(e) => setTitle(e.target.value)}
                        />
                        <textarea
                            className="parchment-body-textarea"
                            placeholder="Let your thoughts take root upon the page. No rush, no expectations, only gentle honesty..."
                            value={body}
                            onInput={(e) => setBody(e.target.value)}
                            rows="8"
                        />
                    </div>

                    {/* Footer Actions */}
                    <div className="parchment-footer">
                        <label className="toggle-privacy-label">
                            <input 
                                type="checkbox" 
                                checked={isPrivate} 
                                onChange={(e) => setIsPrivate(e.target.checked)} 
                            />
                            <span>Keep nestled in private alcove</span>
                        </label>

                        <button 
                            className={`btn-release-wind ${releasedSuccess ? 'success' : ''}`}
                            onClick={handleReleaseQuill}
                            disabled={releasing}
                        >
                            {releasedSuccess ? (
                                <span>✦ Released into the Wind!</span>
                            ) : releasing ? (
                                <span>Releasing...</span>
                            ) : (
                                <span>Release to the Wind</span>
                            )}
                        </button>
                    </div>
                </div>
            )}

            {/* Postcard Atelier Mode */}
            {mode === 'postcard' && (
                <div className="postcard-atelier-reactive">
                    <div className="atelier-controls">
                        <div className="control-group">
                            <span className="control-label">Paper:</span>
                            {['parchment', 'rose', 'midnight', 'sage'].map(p => (
                                <button 
                                    key={p} 
                                    className={`btn-token ${paper === p ? 'active' : ''}`}
                                    onClick={() => setPaper(p)}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>
                        <div className="control-group">
                            <span className="control-label">Stamp:</span>
                            {['raven', 'quill', 'moon', 'rose', 'key'].map(s => (
                                <button 
                                    key={s} 
                                    className={`btn-token ${stamp === s ? 'active' : ''}`}
                                    onClick={() => setStamp(s)}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                        <div className="control-group">
                            <span className="control-label">Wax:</span>
                            {['burgundy', 'gold', 'rose', 'onyx', 'sage'].map(w => (
                                <button 
                                    key={w} 
                                    className={`btn-token ${waxColor === w ? 'active' : ''}`}
                                    onClick={() => setWaxColor(w)}
                                >
                                    {w}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Postcard Canvas Live */}
                    <div className={`postcard-deckle-canvas theme-${paper} ${postcardFont}`}>
                        <div className="postcard-split-grid">
                            {/* Left Pane: Letter */}
                            <div className="postcard-left-section">
                                <input 
                                    className="postcard-inline-input" 
                                    value={salutation} 
                                    onInput={(e) => setSalutation(e.target.value)} 
                                />
                                <textarea 
                                    className="postcard-body-input" 
                                    placeholder="Write a message of warmth, an unsent truth, or a keepsake blessing..." 
                                    value={postcardBody}
                                    onInput={(e) => setPostcardBody(e.target.value)}
                                    rows="5"
                                />
                                <input 
                                    className="postcard-inline-input" 
                                    value={signoff} 
                                    onInput={(e) => setSignoff(e.target.value)} 
                                />
                                <input 
                                    className="postcard-inline-input signature" 
                                    value={sender} 
                                    onInput={(e) => setSender(e.target.value)} 
                                />
                            </div>

                            {/* Center Divider */}
                            <div className="postcard-center-divider" />

                            {/* Right Pane: Stamp & Wax Seal */}
                            <div className="postcard-right-section">
                                <div className="stamp-placement-box">
                                    <div 
                                        className={`vintage-postage-stamp stamp-${stamp}`}
                                        dangerouslySetInnerHTML={{ __html: STAMP_SVGS[stamp] || '' }}
                                    />
                                </div>
                                <div className="postcard-address-lines">
                                    <input 
                                        className="address-line-input" 
                                        value={recipient} 
                                        placeholder="To: Kindred Soul" 
                                        onInput={(e) => setRecipient(e.target.value)} 
                                    />
                                    <input 
                                        className="address-line-input" 
                                        value={locationStr} 
                                        placeholder="Somewhere in Raven House" 
                                        onInput={(e) => setLocationStr(e.target.value)} 
                                    />
                                </div>
                                <div className="postcard-seal-box">
                                    <div 
                                        className={`postcard-wax-seal-press wax-${waxColor} ${isWaxPressed ? 'pressing' : ''}`}
                                        onClick={handleWaxPress}
                                        title="Click to stamp wax seal"
                                    >
                                        <div dangerouslySetInnerHTML={{ __html: WAX_INSIGNIA_SVGS[waxInsignia] || '' }} />
                                    </div>
                                    <span className="seal-hint">Click seal to stamp firmly</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Release Button */}
                    <div className="atelier-footer">
                        <button 
                            className={`btn-seal-postcard ${releasedSuccess ? 'success' : ''}`}
                            onClick={handleReleasePostcard}
                            disabled={releasing}
                        >
                            {releasedSuccess ? (
                                <span>✦ Postcard Sealed & Sent!</span>
                            ) : releasing ? (
                                <span>Sealing with Wax...</span>
                            ) : (
                                <span>Seal with Wax & Release</span>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

// Mount helper
export function mountWriterIsland(targetId = 'reactive-writer-root') {
    const el = document.getElementById(targetId);
    if (!el) return;
    render(<WriterIsland />, el);
}

if (typeof window !== 'undefined') {
    window.mountWriterIsland = mountWriterIsland;
}
