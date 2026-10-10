/**
 * Raven House - Reactive Island State Store
 * Provides lightweight reactive state subscriptions for Preact interactive islands
 */

import { useState, useEffect } from 'preact/hooks';
import { getSessionUser, appState } from '../core/state.js';

class ReactiveStore {
    constructor() {
        this.listeners = new Set();
        this.state = {
            user: getSessionUser(),
            unreadWhispers: appState.unreadWhispers || 0,
            unreadBreezes: appState.unreadBreezes || 0,
            activeChatPartner: null,
            activeReplyTarget: null,
            draft: {
                title: '',
                body: '',
                category: 'poetry',
                font: 'font-serif',
                theme: 'theme-raven',
                mood: 'none',
                backdrop: 'none',
                isPrivate: false
            },
            postcard: {
                salutation: 'Dearest Kindred Soul,',
                body: '',
                signoff: 'With quiet fondness,',
                sender: getSessionUser()?.displayName || 'Anonymous Soul',
                recipient: 'A Kindred Soul',
                location: 'Somewhere in Raven House',
                paper: 'parchment',
                font: 'font-calligraphy',
                stamp: 'raven',
                waxColor: 'burgundy',
                waxInsignia: 'raven',
                isPrivate: false
            }
        };
    }

    getState() {
        return this.state;
    }

    setState(updater) {
        const patch = typeof updater === 'function' ? updater(this.state) : updater;
        this.state = { ...this.state, ...patch };
        this.notify();
    }

    subscribe(listener) {
        this.listeners.add(listener);
        return () => this.listeners.delete(listener);
    }

    notify() {
        this.listeners.forEach(fn => fn(this.state));
    }
}

export const islandStore = new ReactiveStore();

// Custom hook for Preact components
export function useStore(selector = (s) => s) {
    const [state, setState] = useState(() => selector(islandStore.getState()));

    useEffect(() => {
        return islandStore.subscribe((next) => {
            const selected = selector(next);
            setState(selected);
        });
    }, [selector]);

    return [state, (patch) => islandStore.setState(patch)];
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.islandStore = islandStore;
}
