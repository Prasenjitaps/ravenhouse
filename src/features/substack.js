/**
 * Raven House - Substack Features Suite
 * Publication Dispatches subscription, Reading Time, Restack, and Author Subscribe
 */

export function handleSubstackSubscribe(event) {
    if (event) event.preventDefault();
    const input = document.getElementById('substack-email-input');
    const email = (input ? input.value : '').trim().toLowerCase();
    const footnote = document.getElementById('substack-footnote');

    if (!email || !email.includes('@') || !email.includes('.')) {
        alert("Please enter a valid email address.");
        return;
    }

    try {
        const subs = JSON.parse(localStorage.getItem('raven_dispatches_subscribers') || '[]');
        if (!subs.includes(email)) {
            subs.push(email);
            localStorage.setItem('raven_dispatches_subscribers', JSON.stringify(subs));
        }
    } catch(e) {}

    if (input) input.value = '';
    if (footnote) {
        footnote.innerHTML = '<span style="color:var(--success);font-weight:600;">✦ You are subscribed to Letters from Raven House. Welcome to the quiet parlour.</span>';
    } else {
        alert("✦ You are subscribed to Letters from Raven House!");
    }
}

export function isAuthorSubscribed(authorUsername) {
    if (!authorUsername) return false;
    try {
        const subs = JSON.parse(localStorage.getItem('raven_author_subscriptions') || '[]');
        return subs.includes(authorUsername.toLowerCase());
    } catch(e) {
        return false;
    }
}

export function toggleAuthorSubscription(authorUsername, authorName) {
    if (!authorUsername) return;
    const key = authorUsername.toLowerCase();
    try {
        let subs = JSON.parse(localStorage.getItem('raven_author_subscriptions') || '[]');
        const isSubbed = subs.includes(key);
        if (isSubbed) {
            subs = subs.filter(u => u !== key);
            localStorage.setItem('raven_author_subscriptions', JSON.stringify(subs));
        } else {
            subs.push(key);
            localStorage.setItem('raven_author_subscriptions', JSON.stringify(subs));
        }

        const btn = document.getElementById(`btn-author-sub-${authorUsername}`);
        if (btn) {
            const nextSubbed = !isSubbed;
            btn.textContent = nextSubbed ? 'Subscribed' : 'Subscribe';
            btn.classList.toggle('subscribed', nextSubbed);
        }

        alert(isSubbed 
            ? `✦ Unsubscribed from ${authorName || authorUsername}'s dispatches.` 
            : `✦ Subscribed to ${authorName || authorUsername}'s dispatches in Raven House.`);
    } catch(e) {}
}

export function restackDetailPost(postId, title, author) {
    const postUrl = window.location.origin + window.location.pathname + `?post=${encodeURIComponent(postId)}`;
    const restackText = `✦ RESTACK FROM RAVEN HOUSE\n"${title}" by ${author}\nRead piece: ${postUrl}`;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(restackText).then(() => {
            alert("✦ Restacked! Quote & link copied to clipboard. You can paste it into Whispers or pen it on your Writing Desk.");
        }).catch(() => {
            alert(`✦ Restacked: "${title}" by ${author}`);
        });
    } else {
        alert(`✦ Restacked: "${title}" by ${author}`);
    }
}

export function shareDetailPost(postId, title) {
    const postUrl = window.location.origin + window.location.pathname + `?post=${encodeURIComponent(postId)}`;
    if (navigator.share) {
        navigator.share({
            title: title || 'Raven House',
            text: `Read "${title}" on Raven House`,
            url: postUrl
        }).catch(() => {});
    } else if (navigator.clipboard) {
        navigator.clipboard.writeText(postUrl).then(() => {
            alert("✦ Link to piece copied to clipboard!");
        });
    } else {
        prompt("Copy link:", postUrl);
    }
}

// Global window bindings for backward compatibility with existing HTML
window.handleSubstackSubscribe = handleSubstackSubscribe;
window.isAuthorSubscribed = isAuthorSubscribed;
window.toggleAuthorSubscription = toggleAuthorSubscription;
window.restackDetailPost = restackDetailPost;
window.shareDetailPost = shareDetailPost;
