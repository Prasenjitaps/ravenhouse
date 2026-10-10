/**
 * Raven House - Modal Overlay & Dialog Controller
 * Manages modal visibility, accessibility, click-outside dismissals, and Escape key handling
 */

export function openModal(modalId) {
    const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId;
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

export function closeModal(modalId) {
    const modal = typeof modalId === 'string' ? document.getElementById(modalId) : modalId;
    if (!modal) return;
    modal.classList.remove('active');
    
    // Check if any other modal is still active before resetting overflow
    const hasOtherActive = document.querySelector('.modal.active');
    if (!hasOtherActive) {
        document.body.style.overflow = '';
    }
}

export function closeAllModals() {
    document.querySelectorAll('.modal.active').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

export function setupModalBackdrops() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });
}

// Global browser window bindings
if (typeof window !== 'undefined') {
    window.openModal = openModal;
    window.closeModal = closeModal;
    window.closeAllModals = closeAllModals;
    window.setupModalBackdrops = setupModalBackdrops;
}
