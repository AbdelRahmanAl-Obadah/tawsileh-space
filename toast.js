// ===================================================
// toast.js - Toast Notification Utility
// ===================================================

import { icons } from './icons.js';

let toastContainer = null;

function getContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.style.cssText = `
      position: fixed;
      top: 1.5rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      align-items: center;
      pointer-events: none;
    `;
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

export function showToast(message, type = 'info', duration = 3500) {
  const container = getContainer();

  const typeIcons = {
    success: icons.check,
    error: icons.x,
    warning: icons.alert,
    info: icons.circleDot,
  };

  const colors = {
    success: '#22C55E',
    error: '#EF4444',
    warning: '#F59E0B',
    info: '#2563EB'
  };

  const toast = document.createElement('div');
  toast.style.cssText = `
    background: white;
    border-right: 4px solid ${colors[type] || colors.info};
    border-radius: 12px;
    padding: 0.75rem 1.25rem;
    box-shadow: 0 8px 32px rgba(0,0,0,0.12);
    font-family: 'Cairo', 'Tajawal', sans-serif;
    font-size: 0.9rem;
    color: #0F172A;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    min-width: 280px;
    max-width: 380px;
    pointer-events: all;
    cursor: pointer;
    animation: toastIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    direction: rtl;
  `;

  const iconHtml = typeIcons[type] || typeIcons.info;
  toast.innerHTML = `<span class="toast-ic" style="display:inline-flex;align-items:center;color:${colors[type] || colors.info};">${iconHtml}</span><span>${message}</span>`;

  if (!document.getElementById('toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      @keyframes toastIn {
        from { opacity: 0; transform: translateY(-20px) scale(0.9); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes toastOut {
        from { opacity: 1; transform: translateY(0) scale(1); }
        to { opacity: 0; transform: translateY(-10px) scale(0.95); }
      }
      .toast-ic .icon-svg { width: 1.1rem; height: 1.1rem; display: block; }
    `;
    document.head.appendChild(style);
  }

  container.appendChild(toast);

  const dismiss = () => {
    toast.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => toast.remove(), 300);
  };

  toast.addEventListener('click', dismiss);
  setTimeout(dismiss, duration);
}

// Skeleton Loading
export function showSkeleton(container, count = 3) {
  container.innerHTML = '';
  for (let i = 0; i < count; i++) {
    const sk = document.createElement('div');
    sk.className = 'skeleton-card';
    sk.innerHTML = `
      <div class="skeleton-line" style="width:60%;height:1.2rem;margin-bottom:0.5rem;"></div>
      <div class="skeleton-line" style="width:80%;height:0.9rem;margin-bottom:0.5rem;"></div>
      <div class="skeleton-line" style="width:40%;height:0.9rem;"></div>
    `;
    container.appendChild(sk);
  }
}

export function hideSkeleton(container) {
  const skeletons = container.querySelectorAll('.skeleton-card');
  skeletons.forEach(sk => sk.remove());
}
