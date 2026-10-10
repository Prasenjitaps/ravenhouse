/**
 * Raven House - Cloudflare R2 Storage Service
 * Handles seamless media uploads, postcard keepsakes, and database vault snapshots
 */

import { getSessionUser } from './state.js';

/**
 * Uploads user avatar to Cloudflare R2
 * @param {string} dataUrl - Base64 image data URL
 * @returns {Promise<{ avatarId: string, url: string }>}
 */
export async function uploadAvatarToR2(dataUrl) {
    const user = getSessionUser();
    if (!user) throw new Error("Must be signed in to upload avatar.");

    const res = await fetch('/api/storage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        },
        body: JSON.stringify({
            type: 'avatar',
            data: dataUrl
        })
    });

    if (!res.ok) {
        // Graceful fallback to legacy endpoint if storage endpoint is transitioning
        const fallbackRes = await fetch('/api/avatar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Auth-Username': user.username,
                'X-Auth-Password-Hash': user.passwordHash
            },
            body: JSON.stringify({ image: dataUrl })
        });
        if (!fallbackRes.ok) {
            const err = await fallbackRes.json().catch(() => ({}));
            throw new Error(err.error || "Failed to store avatar in R2.");
        }
        const data = await fallbackRes.json();
        return { avatarId: data.avatarId, url: `/api/avatar?key=${data.avatarId}` };
    }

    const data = await res.json();
    return { avatarId: data.avatarId || data.key, url: data.url };
}

/**
 * Uploads postcard canvas render or keepsake to R2
 * @param {string|object} payload - Postcard data URL or metadata object
 * @returns {Promise<{ key: string, url: string }>}
 */
export async function uploadPostcardKeepsake(payload) {
    const user = getSessionUser();
    if (!user) throw new Error("Must be signed in to store postcard keepsakes.");

    const res = await fetch('/api/storage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        },
        body: JSON.stringify({
            type: 'postcard',
            data: payload
        })
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not preserve postcard in R2 vault.");
    }

    return await res.json();
}

/**
 * Uploads literary illustration / media artwork to R2
 * @param {string} dataUrl - Base64 image data
 * @param {string} [filename] - Optional descriptive filename
 * @returns {Promise<{ key: string, url: string }>}
 */
export async function uploadArtworkMedia(dataUrl, filename = 'creation') {
    const user = getSessionUser();
    if (!user) throw new Error("Must be signed in to upload artwork.");

    const res = await fetch('/api/storage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        },
        body: JSON.stringify({
            type: 'media',
            data: dataUrl,
            filename
        })
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not upload artwork to R2.");
    }

    return await res.json();
}

/**
 * Triggers a full sanctuary database snapshot export to Cloudflare R2
 * @returns {Promise<{ success: boolean, key: string, url: string, postsCount: number, exportedAt: number }>}
 */
export async function backupSanctuaryToR2() {
    const user = getSessionUser();
    if (!user) throw new Error("Must be signed in to back up your sanctuary.");

    const res = await fetch('/api/storage', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        },
        body: JSON.stringify({
            type: 'backup'
        })
    });

    if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Could not create database backup in R2.");
    }

    return await res.json();
}

/**
 * Fetches list of user's R2 sanctuary backups
 * @returns {Promise<Array<{ key: string, size: number, uploaded: string }>>}
 */
export async function listSanctuaryBackups() {
    const user = getSessionUser();
    if (!user) return [];

    const res = await fetch('/api/storage?action=backups', {
        headers: {
            'X-Auth-Username': user.username,
            'X-Auth-Password-Hash': user.passwordHash
        }
    });

    if (!res.ok) return [];
    const data = await res.json();
    return data.backups || [];
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.uploadAvatarToR2 = uploadAvatarToR2;
    window.uploadPostcardKeepsake = uploadPostcardKeepsake;
    window.uploadArtworkMedia = uploadArtworkMedia;
    window.backupSanctuaryToR2 = backupSanctuaryToR2;
    window.listSanctuaryBackups = listSanctuaryBackups;
}
