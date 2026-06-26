// ===================================================
// شريط التنقل الجوال الموحّد (أيقونات SVG)
// ===================================================

import { icons } from './icons.js';

const ic = (name) => icons[name] || '';

function link(href, iconName, label, id = '', extra = '') {
  return `<a href="${href}"${id ? ` id="${id}"` : ''}${extra}><span class="nav-ic">${ic(iconName)}</span>${label}</a>`;
}

/**
 * @param {'standard' | 'profile'} variant
 */
export function mountMobileNav(variant = 'standard') {
  const el = document.getElementById('mobileNav');
  if (!el) return;

  const common = [
    link('index.html', 'home', 'الرئيسية'),
    link('rides.html', 'car', 'الرحلات'),
    link('create-ride.html', 'plus', 'إنشاء رحلة'),
    link('profile.html', 'user', 'حسابي'),
    link('notifications.html', 'bell', 'الإشعارات'),
  ];

  if (variant === 'profile') {
    el.innerHTML = [
      ...common,
      link('#', 'logOut', 'تسجيل الخروج', 'mobileLogoutLink'),
    ].join('');
    return;
  }

  el.innerHTML = [...common, link('login.html', 'logIn', 'تسجيل الدخول', 'mobileLoginBtn')].join('');
}

export function setMobileAccountLink(loggedIn) {
  const btn = document.getElementById('mobileLoginBtn');
  if (!btn) return;
  if (loggedIn) {
    btn.innerHTML = `<span class="nav-ic">${ic('user')}</span>حسابي`;
    btn.href = 'profile.html';
  } else {
    btn.innerHTML = `<span class="nav-ic">${ic('logIn')}</span>تسجيل الدخول`;
    btn.href = 'login.html';
  }
}
