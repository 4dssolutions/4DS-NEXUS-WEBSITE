/* 4DS Nexus shared site interactions */

(function initThemeEarly() {
  // Light by default. Ignore device dark mode; dark only if user chose it.
  const theme = localStorage.getItem('4ds-theme') === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
})();

/* ─── Hand-drawn / pencil-sketch line icons ───
   Simple stroke icons rendered with a turbulence displacement filter
   (#pencil) so they read as sketched rather than generated. */
const ICON_PATHS = {
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3 2.6-5 5.5-5s5.5 2 5.5 5"/><path d="M15.5 5.3a3 3 0 0 1 0 5.4"/><path d="M18.7 19c0-2.2-1-3.9-2.6-4.7"/>',
  box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.7 7.6 12 12l8.3-4.4"/><path d="M12 12v8.7"/>',
  cart: '<circle cx="9.5" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/><path d="M2.5 3.5h2.2l2.3 11.2h10.2l1.8-7H6.5"/>',
  truck: '<path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h3.6l3.4 3.3v2.7h-7z"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/>',
  pin: '<path d="M12 21c4-4.6 6.5-7.7 6.5-11A6.5 6.5 0 0 0 5.5 10c0 3.3 2.5 6.4 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><path d="M10 18.5h4"/>',
  monitor: '<rect x="3" y="4.5" width="18" height="12" rx="1.6"/><path d="M9 20.5h6M12 16.5v4"/>',
  robot: '<rect x="5" y="8" width="14" height="10.5" rx="2.4"/><circle cx="9.6" cy="13" r="1.1"/><circle cx="14.4" cy="13" r="1.1"/><path d="M12 8V5.5"/><circle cx="12" cy="4.4" r="1.1"/><path d="M3.7 12.2v3.3M20.3 12.2v3.3"/>',
  bolt: '<path d="M13 2.5 5 13.2h6l-1 8.3L19 10.2h-6z"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8.5 16v-4M12.5 16V9M16.5 16v-6.5"/>',
  link: '<path d="m9.7 14.3 4.6-4.6"/><path d="M8.2 11 6.2 13a3.6 3.6 0 0 0 5.1 5.1l2-2"/><path d="M15.8 13l2-2a3.6 3.6 0 0 0-5.1-5.1l-2 2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="m4.2 7 7.8 6 7.8-6"/>',
  clock: '<circle cx="12" cy="12" r="8.4"/><path d="M12 7.4V12l3.2 2"/>',
  bag: '<path d="M6 8h12l-1 12.2H7z"/><path d="M9 8V6.6a3 3 0 0 1 6 0V8"/>',
  shield: '<path d="M12 3 5 6v5c0 4 3 7.6 7 9 4-1.4 7-5 7-9V6z"/><path d="m9 12 2 2 4-4.2"/>',
  briefcase: '<rect x="3.5" y="7.5" width="17" height="11.5" rx="1.8"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5"/><path d="M3.7 12.5h16.6"/>',
  wrench: '<path d="M15.5 6.2a3.6 3.6 0 0 0-4.8 4.3l-6 6 1.8 1.8 6-6a3.6 3.6 0 0 0 4.3-4.8l-2.1 2.1-2-1.4z"/>',
  building: '<path d="M5 21V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v16"/><path d="M14 9.5h4a1 1 0 0 1 1 1V21"/><path d="M3.5 21h17"/><path d="M8 8h3M8 12h3M8 16h3"/>',
  megaphone: '<path d="M5 9.5 14 6v12l-9-3.4z"/><path d="M5 9.5H4v5h1"/><path d="M8.5 14.7V19h2.6"/><path d="M16.5 9.5a3 3 0 0 1 0 5"/>',
  puzzle: '<path d="M5 5.5h4.5V7a1.6 1.6 0 0 0 3.2 0V5.5H17v4.3h1.5a1.6 1.6 0 0 1 0 3.2H17v5.5h-4.3v-1.5a1.6 1.6 0 0 0-3.2 0v1.5H5z"/>',
  search: '<circle cx="11" cy="11" r="6.4"/><path d="m15.8 15.8 4 4"/>',
  refresh: '<path d="M19.5 8.5A8 8 0 0 0 5.5 6.7"/><path d="M5 3.5v4h4"/><path d="M4.5 15.5a8 8 0 0 0 14 1.8"/><path d="M19 20.5v-4h-4"/>',
  cap: '<path d="m12 4 9 4-9 4-9-4z"/><path d="M7 10.2V14c0 1.6 2.5 3 5 3s5-1.4 5-3v-3.8"/><path d="M21 8.2v5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.6M12 18.4V21M21 12h-2.6M5.6 12H3M18 6l-1.8 1.8M7.8 16.2 6 18M18 18l-1.8-1.8M7.8 7.8 6 6"/>',
  'trending-up': '<path d="M4 16 10 10l3 3 7-7"/><path d="M15 6h5v5"/>',
  'trending-down': '<path d="M4 8 10 14l3-3 7 7"/><path d="M15 18h5v-5"/>',
  handshake: '<path d="m3.5 11.5 3-2.8 3.5 1 2-1 2 1 3.5-1 3 2.8"/><path d="M6.5 11v4.2l4 2.3 2-1.1 2 1.1 4-2.3V11"/><path d="m10 9.7 2 1.6 2-1.6"/>',
  spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
  doc: '<path d="M6.5 3.5h7l4 4v13h-11z"/><path d="M13.5 3.5v4h4"/><path d="M9 12h6M9 15.5h6"/>',
  leaf: '<path d="M12 21c-4.5-5.5-7-9-7-12.5a6 6 0 0 1 10.5-4A6 6 0 0 1 19 8.5c0 3.5-2.5 7-7 12.5z"/><path d="M12 21V9"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 3 4 6.5 4 9s-1.5 6-4 9"/><path d="M12 3c-2.5 3-4 6.5-4 9s1.5 6 4 9"/>',
  home: '<path d="M4 11.2 12 4l8 7.2"/><path d="M6.5 10.2V20h11V10.2"/><path d="M10 20v-5.2h4V20"/>',
  grid: '<rect x="4" y="4" width="6.4" height="6.4" rx="1.3"/><rect x="13.6" y="4" width="6.4" height="6.4" rx="1.3"/><rect x="4" y="13.6" width="6.4" height="6.4" rx="1.3"/><rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.3"/>',
};

function iconSvg(name) {
  const path = ICON_PATHS[name] || ICON_PATHS.bolt;
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function initIcons() {
  if (!document.getElementById('pencilFilter')) {
    const holder = document.createElement('div');
    holder.id = 'pencilFilter';
    holder.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
    holder.setAttribute('aria-hidden', 'true');
    holder.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg">
        <filter id="pencil" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="2.1" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
      </svg>`;
    document.body.appendChild(holder);
  }
  document.querySelectorAll('[data-icon]').forEach(el => {
    el.innerHTML = iconSvg(el.dataset.icon);
  });
}

const CAPABILITIES = [
  {
    icon: 'users', title: 'CRM & Customer Management', theme: 'crm',
    desc: 'Unify leads, customers, support tickets, and communication history in one reliable system.',
    tags: ['CRM', 'Client Management', 'Support Tickets', 'Contact Management'],
    href: '/services/crm', specs: [['Coverage', 5], ['Usability', 5], ['Support', 4]]
  },
  {
    icon: 'monitor', title: 'Website & Portal Development', theme: 'sync',
    desc: 'Custom websites, upgrades, and secure client portals that represent your brand and connect to your operations.',
    tags: ['Websites', 'Client Portals', 'Landing Pages', 'Responsive Design'],
    href: '/services/websites', specs: [['Design', 5], ['Performance', 4], ['Integration', 4]]
  },
  {
    icon: 'gear', title: 'Business Process Automation', theme: 'intel',
    desc: 'Replace manual steps with workflows, document handling, and connected business processes.',
    tags: ['Workflows', 'Document Management', 'Automation', 'Integrations'],
    href: '/services/automation', specs: [['Efficiency', 5], ['Accuracy', 4], ['Control', 4]]
  },
  {
    icon: 'shield', title: 'Security Operations Management', theme: 'ops',
    desc: 'Guard scheduling, incident reporting, patrol records, and client management for security companies.',
    tags: ['Guard Management', 'Incident Reporting', 'Site Management', 'Workforce'],
    href: '/industries', specs: [['Operations', 5], ['Visibility', 4], ['Compliance', 4]]
  },
  {
    icon: 'box', title: 'Fleet & Asset Management', theme: 'mobile',
    desc: 'Track vehicles, equipment, and assets across sites, scoped and delivered as a custom solution.',
    tags: ['Asset Tracking', 'Field Service', 'Maintenance', 'Multi-site'],
    href: '/custom-solutions', specs: [['Visibility', 5], ['Control', 4], ['Scale', 4]]
  },
  {
    icon: 'wrench', title: 'Custom Software Development', theme: 'sync',
    desc: 'Custom cloud systems, API integrations, and modules built around how your business runs.',
    tags: ['Custom Builds', 'API Integrations', 'Cloud Systems', 'Industry-specific'],
    href: '/custom-solutions#systems', specs: [['Fit', 5], ['Flexibility', 5], ['Support', 4]]
  },
];

function dotsHtml(on, total = 5) {
  let s = '';
  for (let i = 0; i < total; i++) s += `<i class="${i < on ? 'on' : ''}"></i>`;
  return s;
}

function renderCapDiagram(theme) {
  const diagrams = {
    crm: `
      <svg class="cap-diagram" viewBox="0 0 240 140" aria-hidden="true">
        <line x1="120" y1="70" x2="48" y2="32" class="cap-line"/>
        <line x1="120" y1="70" x2="192" y2="32" class="cap-line"/>
        <line x1="120" y1="70" x2="40" y2="108" class="cap-line"/>
        <line x1="120" y1="70" x2="200" y2="108" class="cap-line"/>
        <circle cx="48" cy="32" r="10" class="cap-node cap-orbit-a"/>
        <circle cx="192" cy="32" r="10" class="cap-node cap-orbit-b"/>
        <circle cx="40" cy="108" r="10" class="cap-node cap-orbit-c"/>
        <circle cx="200" cy="108" r="10" class="cap-node cap-orbit-d"/>
        <circle cx="120" cy="70" r="16" class="cap-node cap-node-core"/>
        <circle cx="120" cy="70" r="28" class="cap-ring"/>
      </svg>`,
    ops: `
      <svg class="cap-diagram" viewBox="0 0 240 140" aria-hidden="true">
        <path d="M24 100 Q80 20 120 70 T216 40" class="cap-route" fill="none"/>
        <circle cx="24" cy="100" r="6" class="cap-node"/>
        <circle cx="120" cy="70" r="6" class="cap-node"/>
        <circle cx="216" cy="40" r="6" class="cap-node"/>
        <circle r="7" class="cap-runner">
          <animateMotion dur="4s" repeatCount="indefinite" path="M24 100 Q80 20 120 70 T216 40"/>
        </circle>
      </svg>`,
    intel: `
      <svg class="cap-diagram cap-diagram-bars" viewBox="0 0 240 140" aria-hidden="true">
        <rect x="36" y="90" width="22" height="40" class="cap-bar" style="--h:40"/>
        <rect x="72" y="70" width="22" height="60" class="cap-bar" style="--h:60"/>
        <rect x="108" y="50" width="22" height="80" class="cap-bar" style="--h:80"/>
        <rect x="144" y="62" width="22" height="68" class="cap-bar" style="--h:68"/>
        <rect x="180" y="38" width="22" height="92" class="cap-bar" style="--h:92"/>
        <line x1="20" y1="130" x2="220" y2="130" class="cap-axis"/>
      </svg>`,
    mobile: `
      <div class="cap-diagram cap-diagram-gps" aria-hidden="true">
        <span class="cap-pulse cap-pulse-1"></span>
        <span class="cap-pulse cap-pulse-2"></span>
        <span class="cap-pulse cap-pulse-3"></span>
        <span class="cap-pin"></span>
      </div>`,
    sync: `
      <svg class="cap-diagram" viewBox="0 0 240 140" aria-hidden="true">
        <line x1="60" y1="40" x2="180" y2="40" class="cap-line cap-flow"/>
        <line x1="60" y1="100" x2="180" y2="100" class="cap-line cap-flow cap-flow-rev"/>
        <line x1="60" y1="40" x2="60" y2="100" class="cap-line"/>
        <line x1="180" y1="40" x2="180" y2="100" class="cap-line"/>
        <rect x="44" y="24" width="32" height="32" rx="6" class="cap-block"/>
        <rect x="164" y="24" width="32" height="32" rx="6" class="cap-block"/>
        <rect x="44" y="84" width="32" height="32" rx="6" class="cap-block"/>
        <rect x="164" y="84" width="32" height="32" rx="6" class="cap-block"/>
        <rect x="104" y="54" width="32" height="32" rx="6" class="cap-block cap-block-core"/>
      </svg>`,
    ai: `
      <svg class="cap-diagram" viewBox="0 0 240 140" aria-hidden="true">
        <line x1="40" y1="70" x2="100" y2="40" class="cap-line"/>
        <line x1="100" y1="40" x2="160" y2="70" class="cap-line"/>
        <line x1="160" y1="70" x2="200" y2="100" class="cap-line"/>
        <line x1="100" y1="40" x2="100" y2="100" class="cap-line"/>
        <circle cx="40" cy="70" r="8" class="cap-node cap-blink-a"/>
        <circle cx="100" cy="40" r="10" class="cap-node cap-node-core cap-blink-b"/>
        <circle cx="160" cy="70" r="8" class="cap-node cap-blink-c"/>
        <circle cx="200" cy="100" r="8" class="cap-node cap-blink-d"/>
        <circle cx="100" cy="100" r="8" class="cap-node cap-blink-e"/>
      </svg>`,
  };
  return diagrams[theme] || diagrams.crm;
}

const WHATSAPP_URL = 'https://wa.me/27646552995';
const MOBILE_NAV_BREAKPOINT = 768;
const LINKEDIN_URL = 'https://www.linkedin.com/in/4ds-solutions-33ab62417';
const INSTAGRAM_URL = 'https://www.instagram.com/4dssolutions/';
const SITE_CONTACT_EMAIL_USER = '4dssolutions';
const SITE_CONTACT_EMAIL_DOMAIN = 'gmail.com';
const SITE_CONTACT_EMAIL = `${SITE_CONTACT_EMAIL_USER}@${SITE_CONTACT_EMAIL_DOMAIN}`;

const LINKEDIN_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>';
const INSTAGRAM_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.75-3.1a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3z"/></svg>';
const WHATSAPP_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 2C6.477 2 2 6.477 2 12c0 1.77.463 3.43 1.274 4.873L2 22l5.27-1.382A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.182a8.18 8.18 0 0 1-4.177-1.144l-.3-.178-3.126.82.834-3.047-.195-.312A8.176 8.176 0 0 1 3.818 12c0-4.516 3.666-8.182 8.182-8.182S20.182 7.484 20.182 12 16.516 20.182 12 20.182z"/></svg>';

function renderSocialLinks() {
  return `
    <a href="${LINKEDIN_URL}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="4DS Nexus on LinkedIn">
      ${LINKEDIN_ICON}
    </a>
    <a href="${INSTAGRAM_URL}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="4DS Nexus on Instagram">
      ${INSTAGRAM_ICON}
    </a>
    <a href="${WHATSAPP_URL}" class="social-link" target="_blank" rel="noopener noreferrer" aria-label="Chat with 4DS Nexus on WhatsApp">
      ${WHATSAPP_ICON}
    </a>
  `;
}

function initSocialLinks() {
  document.querySelectorAll('[data-social-links]').forEach((el) => {
    el.innerHTML = renderSocialLinks();
  });
}
const PRICING_URL = '/pricing';
const NEXUS_URL = '/solutions/nexus';
const CUSTOM_SOLUTIONS_URL = '/custom-solutions';
const HOME_URL = '/';
const LOGO_LIGHT_URL = '/assets/4ds-logo-wordmark.png';
const LOGO_DARK_URL = '/assets/4ds-logo-black-nav.png';

const SERVICE_CATEGORIES = [
  { id: 'software', icon: 'bolt', label: 'Software Solutions', links: [
    { title: '4DS Nexus CRM & ERP', href: '/solutions/nexus' },
    { title: 'Custom Business Systems', href: '/custom-solutions#systems' },
    { title: 'Fleet Management Systems', href: '/services/fleet' },
    { title: 'Security Management Systems', href: '/industries#security' },
    { title: 'Asset Tracking Solutions', href: '/services/inventory' },
  ]},
  { id: 'web', icon: 'monitor', label: 'Web Development', links: [
    { title: 'Business Websites', href: '/services/websites#business' },
    { title: 'Website Upgrades', href: '/services/websites#upgrades' },
    { title: 'E-commerce Websites', href: '/services/websites#ecommerce' },
    { title: 'Customer Portals', href: '/services/websites#portals' },
    { title: 'Web Applications', href: '/services/websites#applications' },
    { title: 'Website Maintenance', href: '/services/websites#maintenance' },
  ]},
  { id: 'mobile', icon: 'phone', label: 'Mobile Development', links: [
    { title: 'Android Apps', href: '/services/mobile#android' },
    { title: 'iOS Apps', href: '/services/mobile#ios' },
    { title: 'Progressive Web Apps', href: '/services/mobile#pwa' },
    { title: 'Field Service Apps', href: '/services/mobile#field' },
    { title: 'Tracking Applications', href: '/services/mobile#tracking' },
  ]},
  { id: 'automation', icon: 'gear', label: 'Business Automation', links: [
    { title: 'Workflow Automation', href: '/services/automation#workflow' },
    { title: 'Document Automation', href: '/services/automation#documents' },
    { title: 'Email Automation', href: '/services/automation#email' },
    { title: 'Reporting Automation', href: '/services/automation#reporting' },
    { title: 'Client Onboarding Automation', href: '/services/automation#onboarding' },
  ]},
  { id: 'operations', icon: 'cart', label: 'Business Operations', links: [
    { title: 'POS Systems', href: '/services/pos' },
    { title: 'Inventory Management', href: '/services/inventory' },
    { title: 'Dispatch Systems', href: '/services/dispatch' },
    { title: 'Employee Management', href: '/services/crm#employees' },
    { title: 'Visitor Management', href: '/industries#visitors' },
  ]},
  { id: 'tracking', icon: 'truck', label: 'Tracking & Security', links: [
    { title: 'Vehicle Tracking', href: '/services/fleet#vehicles' },
    { title: 'Fleet Tracking', href: '/services/fleet' },
    { title: 'Patrol Monitoring', href: '/industries#patrol' },
    { title: 'Incident Reporting', href: '/industries#incidents' },
    { title: 'Access Control Systems', href: '/industries#access' },
  ]},
  { id: 'consulting', icon: 'handshake', label: 'Consulting & Integration', links: [
    { title: 'Digital Transformation', href: '/digital-transformation' },
    { title: 'Cloud Migration', href: '/digital-transformation#cloud' },
    { title: 'API Integration', href: '/digital-transformation#api' },
    { title: 'System Integration', href: '/digital-transformation#integration' },
    { title: 'Technology Consulting', href: '/digital-transformation#consulting' },
  ]},
];

const SERVICES = [
  { id: 'nexus', icon: 'bolt', title: '4DS Nexus CRM & ERP', desc: 'Connected platform for CRM and operations', href: '/solutions/nexus' },
  { id: 'custom', icon: 'wrench', title: 'Custom Software Development', desc: 'Custom systems for your operation', href: '/custom-solutions#systems' },
  { id: 'websites', icon: 'monitor', title: 'Website Development', desc: 'New sites, upgrades, e-commerce, and portals', href: '/services/websites' },
  { id: 'mobile', icon: 'phone', title: 'Mobile App Development', desc: 'Android, iOS, and cross-platform apps', href: '/services/mobile' },
  { id: 'pos', icon: 'cart', title: 'POS Systems', desc: 'Retail checkout and inventory-linked sales', href: '/services/pos' },
  { id: 'fleet', icon: 'truck', title: 'Vehicle & Fleet Tracking', desc: 'GPS, dispatch, and asset visibility', href: '/custom-solutions' },
  { id: 'automation', icon: 'gear', title: 'Business Automation', desc: 'Workflows, documents, and notifications', href: '/services/automation' },
  { id: 'security', icon: 'shield', title: 'Security Management Systems', desc: 'Guards, patrols, incidents, and sites', href: '/industries' },
];

const MODULE_EXPLORER = [
  { id: 'nexus', tab: 'Nexus', icon: 'bolt', title: '4DS Nexus CRM & ERP', desc: 'Connected operations from R799/month — Core through Enterprise, plus Custom Managed from R75,000/month.', features: ['Central dashboard & reporting', 'User & role management', 'Inventory & employee modules', 'Customer portal access', 'Fleet & visitor add-ons', 'Custom managed retail deployments'], outcomes: ['One shared database', 'Operational visibility', 'Scalable from SME to enterprise', 'South African support'], href: '/solutions/nexus' },
  { id: 'custom', tab: 'Custom', icon: 'wrench', title: 'Custom Software Development', desc: 'Cloud-based business systems and integrations built around your workflows, quoted and delivered properly.', features: ['Custom module development', 'CRM and ERP builds', 'API and system integrations', 'Cloud deployment', 'Industry-specific workflows', 'Internal business platforms'], outcomes: ['Built for your process', 'Scalable foundation', 'Practical delivery', 'Long-term partnership'], href: '/custom-solutions#systems' },
  { id: 'websites', tab: 'Websites', icon: 'monitor', title: 'Website Development', desc: 'Professional business websites, upgrades, landing pages, and client portals, mobile-responsive, on-brand, and ready to grow.', features: ['Business and corporate websites', 'Website redesigns and upgrades', 'Landing pages and portfolios', 'E-commerce stores', 'SEO setup and maintenance', 'Hosting and domain setup', 'Contact and enquiry forms'], outcomes: ['Stronger online presence', 'Professional client experience', 'Mobile-ready design', 'Clear starting prices'], href: '/services/websites' },
  { id: 'mobile', tab: 'Mobile', icon: 'phone', title: 'Mobile App Development', desc: 'Android, iOS, and cross-platform apps for field teams, clients, and employees, connected to your operations.', features: ['Android and iOS applications', 'Business management apps', 'Client and employee portals', 'Field service apps', 'Tracking applications', 'Progressive web apps (PWA)'], outcomes: ['Field teams stay connected', 'Real-time data capture', 'Better client experience', 'Apps that match your brand'], href: '/services/mobile' },
  { id: 'pos', tab: 'POS', icon: 'cart', title: 'POS Systems', desc: 'Retail POS, inventory-linked checkout, multi-branch sales, and reporting, easy for clients to understand and adopt.', features: ['Retail POS systems', 'Inventory and stock tracking', 'Barcode scanning', 'Sales reporting', 'Multi-branch POS', 'Customer loyalty programs'], outcomes: ['Faster checkout', 'Stock linked to sales', 'Multi-site visibility', 'Clear operational reporting'], href: '/services/pos' },
  { id: 'fleet', tab: 'Fleet', icon: 'truck', title: 'Vehicle & Fleet Tracking', desc: 'Vehicle tracking, fleet management, dispatch, and asset visibility, scoped as custom solutions for your operation.', features: ['Vehicle and asset records', 'GPS tracking integration', 'Dispatch management', 'Maintenance tracking', 'Multi-site visibility', 'Custom reporting'], outcomes: ['Asset visibility', 'Better dispatch control', 'Scoped delivery', 'Industry-fit setup'], href: '/custom-solutions' },
  { id: 'automation', tab: 'Automation', icon: 'gear', title: 'Business Automation', desc: 'Workflow, document, email, and reporting automation, less manual admin and faster response times.', features: ['Workflow automation', 'Document automation', 'Email and notification flows', 'Reporting automation', 'Client onboarding automation', 'WhatsApp and SMS notifications'], outcomes: ['Less manual admin', 'Faster response times', 'Consistent follow-ups', 'Reliable notifications'], href: '/services/automation' },
  { id: 'security', tab: 'Security', icon: 'shield', title: 'Security Control Panel', desc: 'Live view, playback, multi-site cameras, client portals, panic alerts, and control-room operations — built for security companies.', features: ['Live view & playback', 'Multi-site camera grid', 'Client portals', 'Panic & armed response', 'Officer & event status', 'E-map and device views'], outcomes: ['Control-room visibility', 'Faster panic response', 'Client transparency', 'Playback & evidence ready'], href: '/industries#security' },
];

const CONNECT_ACCORDION = [
  { title: 'CRM ↔ Inventory & Sales', body: 'Customer records, sales activity, and stock levels stay in sync, no duplicate entry across spreadsheets and systems.' },
  { title: 'Client Portals ↔ CRM', body: 'Clients view documents, tickets, and updates through a secure portal connected to your central customer records.' },
  { title: 'Mobile ↔ Field Operations', body: 'Field teams capture jobs, forms, and status updates on mobile, synced back to your dashboard in real time.' },
  { title: 'Reporting ↔ Every Module', body: 'Dashboards and reports draw from one connected data layer, giving leadership a clear view across the business.' },
];

function getSitePath() {
  let path = window.location.pathname.replace(/\/$/, '') || '/';
  if (path.endsWith('/index.html')) path = path.slice(0, -'/index.html'.length) || '/';
  return path;
}

function renderServiceCategoryGrid() {
  const host = document.getElementById('service-category-grid');
  if (!host) return;
  host.innerHTML = SERVICE_CATEGORIES.map(cat => `
    <div class="service-category-card" id="${cat.id}">
      <h3><span class="card-icon" data-icon="${cat.icon}"></span> ${cat.label}</h3>
      <ul>
        ${cat.links.map(l => `<li><a href="${l.href}">${l.title}</a></li>`).join('')}
      </ul>
    </div>
  `).join('');
}

const CATALOG_BLURBS = {
  software: 'Connected CRM, ERP, fleet, security, and asset systems built around how your operation actually runs.',
  web: 'Business websites, upgrades, e-commerce, portals, and web apps — scoped, quoted, and delivered properly.',
  mobile: 'Android, iOS, and progressive web apps for field teams, clients, and employees.',
  automation: 'Workflow, document, email, and reporting automation that cuts manual admin.',
  operations: 'POS, inventory, dispatch, employees, and visitor flows for day-to-day operations.',
  tracking: 'Vehicle, fleet, patrol, incident, and access systems for sites you run from more than one place.',
  consulting: 'Digital transformation, cloud migration, API work, and technology consulting.',
};

function renderCatalogExplore() {
  const host = document.getElementById('catalog-explore');
  if (!host) return;

  const sidebar = SERVICE_CATEGORIES.map((cat, i) => `
    <button type="button" class="catalog-side-item${i === 0 ? ' is-active' : ''}" data-catalog-id="${cat.id}" aria-pressed="${i === 0}">
      ${cat.label}
    </button>
  `).join('');

  host.innerHTML = `
    <aside class="catalog-sidebar" aria-label="Service categories">${sidebar}</aside>
    <div class="catalog-detail" id="catalog-detail"></div>
  `;

  const detail = host.querySelector('#catalog-detail');
  const buttons = [...host.querySelectorAll('.catalog-side-item')];

  const show = (id) => {
    const cat = SERVICE_CATEGORIES.find(c => c.id === id) || SERVICE_CATEGORIES[0];
    buttons.forEach(btn => {
      const on = btn.dataset.catalogId === cat.id;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });
    detail.innerHTML = `
      <h3>${cat.label}</h3>
      <p>${CATALOG_BLURBS[cat.id] || ''}</p>
      <ul class="catalog-detail-links">
        ${cat.links.map(l => `<li><a href="${l.href}">${l.title}</a></li>`).join('')}
      </ul>
      <a href="${cat.links[0]?.href || '/consulting'}" class="btn btn-primary catalog-detail-cta">Learn more</a>
    `;
  };

  buttons.forEach(btn => btn.addEventListener('click', () => show(btn.dataset.catalogId)));
  show(SERVICE_CATEGORIES[0].id);

  const hash = (window.location.hash || '').replace('#', '');
  if (hash && SERVICE_CATEGORIES.some(c => c.id === hash)) show(hash);
}

function isHomePage() {
  return getSitePath() === '/';
}

function isPathActive(match) {
  const path = getSitePath();
  if (match === '/') return path === '/';
  return path === match || path.startsWith(`${match}/`);
}

function megaCategory(cat, { viewAll } = {}) {
  return `<div class="mega-col">
    <p class="mega-col-title">${cat.label}</p>
    <div class="mega-col-links">
      ${cat.links.map(l => `<a href="${l.href}">${l.title}</a>`).join('')}
    </div>
    ${viewAll ? `<a href="${viewAll.href}" class="mega-view-all">${viewAll.label}</a>` : ''}
  </div>`;
}

function renderHeader() {
  const byId = Object.fromEntries(SERVICE_CATEGORIES.map(c => [c.id, c]));
  const servicesMega = `
    <div class="mega-panel">
      <div class="mega-panel-cols mega-panel-cols--3">
        <div class="mega-col-stack">
          ${megaCategory(byId.software, { viewAll: { href: '/solutions/nexus', label: 'View platform →' } })}
          ${megaCategory(byId.operations)}
        </div>
        <div class="mega-col-stack">
          ${megaCategory(byId.web, { viewAll: { href: '/services/websites', label: 'View web services →' } })}
          ${megaCategory(byId.mobile)}
        </div>
        <div class="mega-col-stack">
          ${megaCategory(byId.automation)}
          ${megaCategory(byId.tracking)}
          ${megaCategory(byId.consulting, { viewAll: { href: '/consulting', label: 'View all services →' } })}
        </div>
      </div>
      <aside class="mega-panel-cta">
        <a href="/contact?interest=demo#contact-form" class="mega-cta-card">
          <img src="/assets/photos/crm.jpg" alt="" width="320" height="180">
          <div>
            <strong>Need a connected platform?</strong>
            <span class="mega-cta-link">Request information →</span>
          </div>
        </a>
        <a href="/services/pos" class="mega-cta-card">
          <img src="/assets/photos/pos.jpg" alt="" width="320" height="180">
          <div>
            <strong>Retail checkout &amp; stock</strong>
            <span class="mega-cta-link">View POS systems →</span>
          </div>
        </a>
        <a href="/consulting" class="mega-view-all">View all services →</a>
      </aside>
    </div>`;

  const solutionsMega = `
    <div class="mega-panel mega-panel--solutions">
      <div class="mega-panel-cols mega-panel-cols--3">
        <div class="mega-col">
          <p class="mega-col-title">4DS Nexus platform</p>
          <div class="mega-col-links">
            <a href="${NEXUS_URL}">4DS Nexus overview</a>
            <a href="${NEXUS_URL}#modules">CRM, portals &amp; modules</a>
            <a href="${PRICING_URL}">Modular pricing</a>
            <a href="/consulting#products">Products we've built</a>
          </div>
          <a href="${NEXUS_URL}" class="mega-view-all">View platform →</a>
        </div>
        <div class="mega-col">
          <p class="mega-col-title">Product builds</p>
          <div class="mega-col-links">
            <a href="/industries#security">Security control panel</a>
            <a href="/custom-solutions#property">Property management app</a>
            <a href="/services/websites#ecommerce">E-commerce apps</a>
          </div>
          <a href="/consulting#products" class="mega-view-all">View all products →</a>
        </div>
        <div class="mega-col">
          <p class="mega-col-title">Custom &amp; industries</p>
          <div class="mega-col-links">
            <a href="${CUSTOM_SOLUTIONS_URL}">Custom solutions</a>
            <a href="/digital-transformation">Digital transformation</a>
            <a href="/industries">Industry solutions</a>
            <a href="/services/websites">Website development</a>
          </div>
          <a href="${CUSTOM_SOLUTIONS_URL}" class="mega-view-all">View custom builds →</a>
        </div>
      </div>
      <aside class="mega-panel-cta">
        <a href="/contact?interest=demo#contact-form" class="mega-cta-card">
          <img src="/assets/screenshots/crm-dashboard.png" alt="" width="320" height="180">
          <div>
            <strong>Interested in 4DS Nexus?</strong>
            <span class="mega-cta-link">Book a demo →</span>
          </div>
        </a>
        <a href="/industries#security" class="mega-cta-card">
          <img src="/assets/screenshots/security-control-panel.png" alt="" width="320" height="180">
          <div>
            <strong>Security control panel</strong>
            <span class="mega-cta-link">See live view &amp; panic →</span>
          </div>
        </a>
      </aside>
    </div>`;

  const mobileServicesPanel = SERVICE_CATEGORIES.map(cat => `
    <div class="mobile-dropdown-group">
      <p class="mobile-dropdown-label">${cat.label}</p>
      ${cat.links.map(l => `<a href="${l.href}" class="mobile-dropdown-link">${l.title}</a>`).join('')}
    </div>
  `).join('');

  return `
    <header class="site-header site-header--catalog" id="siteHeader">
      <div class="header-top">
        <div class="container header-top-inner header-inner">
          <a href="${HOME_URL}" class="logo" aria-label="4DS Nexus home">
            <span class="logo-mark-wrap">
              <img class="logo-mark" src="${LOGO_LIGHT_URL}" width="847" height="334" alt="4DS">
            </span>
            <span class="logo-text">
              <span class="logo-suffix">Nexus</span>
            </span>
          </a>
          <form class="header-search" role="search" action="/consulting" method="get" id="headerSearch">
            <label class="visually-hidden" for="headerSearchInput">Search 4DS Nexus</label>
            <svg class="header-search-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.6"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            <input id="headerSearchInput" type="search" name="q" placeholder="Search 4DS Nexus for services, solutions, pricing…" autocomplete="off" maxlength="80">
          </form>
          <div class="header-tools">
            <button type="button" class="header-icon-btn header-search-toggle" id="headerSearchToggle" aria-label="Search" aria-expanded="false" aria-controls="siteSearchPanel">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="1.6"/><path d="M16.5 16.5L21 21" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            </button>
            <a href="/contact" class="header-icon-btn" aria-label="Contact">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="3.2" stroke="currentColor" stroke-width="1.6"/><path d="M5 19c0-3.2 2.8-5.2 7-5.2s7 2 7 5.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
            </a>
            <button type="button" class="theme-toggle" id="themeToggle" aria-label="Switch to light mode" title="Light mode">
              <svg class="theme-icon theme-icon-sun" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
              <svg class="theme-icon theme-icon-moon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>
            </button>
            <div class="header-actions">
              <a href="/contact?interest=demo#contact-form" class="btn btn-primary">Book a Demo</a>
            </div>
            <button type="button" class="mobile-toggle" id="mobileToggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNav">
              <span class="mobile-toggle-box" aria-hidden="true">
                <span class="mobile-toggle-line"></span>
                <span class="mobile-toggle-line"></span>
                <span class="mobile-toggle-line"></span>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div class="header-nav-bar">
        <div class="container header-nav-inner">
          <nav class="main-nav" id="mainNav">
            <div class="nav-item" data-nav-priority="1">
              <a href="${HOME_URL}" class="nav-link ${isHomePage() ? 'active' : ''}">Home</a>
              <template class="nav-overflow-template"><a href="${HOME_URL}" class="mobile-nav-link">Home</a></template>
            </div>
            <div class="nav-item" data-nav-priority="2">
              <a href="/about" class="nav-link ${isPathActive('/about') ? 'active' : ''}">About</a>
              <template class="nav-overflow-template"><a href="/about" class="mobile-nav-link">About</a></template>
            </div>
            <div class="nav-item" data-nav-priority="3">
              <a href="/consulting" class="nav-link ${isPathActive('/consulting') || isPathActive('/services') ? 'active' : ''}">
                Services
                <svg viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5"/></svg>
              </a>
              <div class="mega-menu mega-menu--wide">${servicesMega}</div>
              <template class="nav-overflow-template">
                <div class="mobile-dropdown">
                  <button type="button" class="mobile-dropdown-toggle" aria-expanded="false">
                    <span>Services</span>
                    <svg class="mobile-dropdown-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                  <div class="mobile-dropdown-panel">
                    <div class="mobile-dropdown-panel-inner">${mobileServicesPanel}</div>
                  </div>
                </div>
              </template>
            </div>
            <div class="nav-item" data-nav-priority="4">
              <a href="${NEXUS_URL}" class="nav-link ${isPathActive('/solutions') || isPathActive('/digital-transformation') || isPathActive('/custom-solutions') || isPathActive('/future-platforms') ? 'active' : ''}">
                Solutions
                <svg viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5"/></svg>
              </a>
              <div class="mega-menu mega-menu--wide">${solutionsMega}</div>
              <template class="nav-overflow-template">
                <div class="mobile-dropdown">
                  <button type="button" class="mobile-dropdown-toggle" aria-expanded="false">
                    <span>Solutions</span>
                    <svg class="mobile-dropdown-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                  </button>
                  <div class="mobile-dropdown-panel">
                    <div class="mobile-dropdown-panel-inner">
                      <a href="${NEXUS_URL}#modules" class="mobile-dropdown-link">4DS Nexus Platform</a>
                      <a href="/services/websites" class="mobile-dropdown-link">Website Development</a>
                      <a href="/digital-transformation" class="mobile-dropdown-link">Digital Transformation</a>
                      <a href="${CUSTOM_SOLUTIONS_URL}" class="mobile-dropdown-link">Custom Solutions</a>
                      <a href="/future-platforms" class="mobile-dropdown-link">Coming Soon</a>
                      <a href="${PRICING_URL}" class="mobile-dropdown-link">Pricing</a>
                    </div>
                  </div>
                </div>
              </template>
            </div>
            <div class="nav-item" data-nav-priority="5">
              <a href="/industries" class="nav-link ${isPathActive('/industries') ? 'active' : ''}">Industries</a>
              <template class="nav-overflow-template"><a href="/industries" class="mobile-nav-link">Industries</a></template>
            </div>
            <div class="nav-item" data-nav-priority="6">
              <a href="${PRICING_URL}" class="nav-link ${isPathActive('/pricing') ? 'active' : ''}">Pricing</a>
              <template class="nav-overflow-template"><a href="${PRICING_URL}" class="mobile-nav-link">Pricing</a></template>
            </div>
          </nav>
        </div>
      </div>
      <div class="site-search-panel" id="siteSearchPanel" hidden>
        <div class="container">
          <p class="site-search-label">Results</p>
          <ul class="site-search-results" id="siteSearchResults"></ul>
        </div>
      </div>
    </header>
    <button type="button" class="mobile-nav-backdrop" id="mobileNavBackdrop" aria-label="Close menu" tabindex="-1"></button>
    <nav class="mobile-nav" id="mobileNav" aria-hidden="true">
      <div class="mobile-nav-inner">
        <div class="mobile-nav-scroll">
          <div class="mobile-nav-full" id="mobileNavFull">
          <a href="${HOME_URL}" class="mobile-nav-link">Home</a>
          <a href="/about" class="mobile-nav-link">About</a>
          <div class="mobile-dropdown">
            <button type="button" class="mobile-dropdown-toggle" aria-expanded="false">
              <span>Services</span>
              <svg class="mobile-dropdown-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="mobile-dropdown-panel">
              <div class="mobile-dropdown-panel-inner">
                ${mobileServicesPanel}
              </div>
            </div>
          </div>
          <div class="mobile-dropdown">
            <button type="button" class="mobile-dropdown-toggle" aria-expanded="false">
              <span>Solutions</span>
              <svg class="mobile-dropdown-chevron" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div class="mobile-dropdown-panel">
              <div class="mobile-dropdown-panel-inner">
                <a href="${NEXUS_URL}#modules" class="mobile-dropdown-link">4DS Nexus Platform</a>
                <a href="/services/websites" class="mobile-dropdown-link">Website Development</a>
                <a href="/digital-transformation" class="mobile-dropdown-link">Digital Transformation</a>
                <a href="${CUSTOM_SOLUTIONS_URL}" class="mobile-dropdown-link">Custom Solutions</a>
                <a href="/future-platforms" class="mobile-dropdown-link">Coming Soon</a>
                <a href="${PRICING_URL}" class="mobile-dropdown-link">Pricing</a>
              </div>
            </div>
          </div>
          <a href="/industries" class="mobile-nav-link">Industries</a>
          <a href="${PRICING_URL}" class="mobile-nav-link">Pricing</a>
          <a href="/contact" class="mobile-nav-link">Contact</a>
          </div>
          <div class="mobile-nav-overflow" id="mobileNavOverflow" hidden>
            <p class="mobile-nav-overflow-label">More</p>
          </div>
        </div>
        <div class="mobile-nav-actions">
          <a href="${PRICING_URL}" class="btn btn-outline">View Pricing</a>
          <a href="/contact" class="btn btn-primary">Request Information</a>
        </div>
      </div>
    </nav>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-website-callout">
          <div class="footer-website-callout-copy">
            <strong>We build &amp; upgrade websites too.</strong>
            <span>New sites, redesigns, landing pages &amp; e-commerce, scoped and quoted per project.</span>
          </div>
          <div class="footer-website-callout-actions">
            <a href="/contact?interest=website#contact-form" class="btn btn-outline btn-sm">Get a Quote</a>
          </div>
        </div>
        <div class="footer-grid">
          <div class="footer-col">
            <h4>Explore</h4>
            <a href="/about">About</a>
            <a href="/solutions/nexus">Platform</a>
            <a href="${PRICING_URL}">Pricing</a>
            <a href="/industries">Industries</a>
            <a href="/areas-served">Areas We Serve</a>
            <a href="/contact">Contact</a>
          </div>
          <div class="footer-col">
            <h4>Solutions</h4>
            <a href="/solutions/nexus">4DS Nexus</a>
            <a href="${PRICING_URL}">Pricing</a>
            <a href="${CUSTOM_SOLUTIONS_URL}">Custom Solutions</a>
            <a href="/industries">Industry Solutions</a>
            <a href="/consulting">Consulting</a>
          </div>
          <div class="footer-col">
            <h4>Services</h4>
            <a href="/solutions/nexus">4DS Nexus CRM &amp; ERP</a>
            <a href="/services/websites">Website Development</a>
            <a href="/services/mobile">Mobile App Development</a>
            <a href="/services/pos">POS Systems</a>
            <a href="/services/fleet">Fleet &amp; Tracking</a>
            <a href="/contact#contact-form">Request a Quote</a>
          </div>
          <div class="footer-col">
            <h4>Company</h4>
            <a href="/about">4DS Solutions (Pty) Ltd</a>
            <a href="/solutions/nexus">4DS Nexus</a>
            <a href="/partnerships">Partnerships</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms &amp; Conditions</a>
            <a href="#" data-cookie-settings>Cookie settings</a>
          </div>
          <div class="footer-col">
            <h4>Connect</h4>
            <a href="/contact" data-protected-email>Email our team</a>
            <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer">+27 64 655 2995</a>
            <a href="/contact">Contact Form</a>
            <p class="footer-meta">Mon–Fri, 08:00–17:00 SAST</p>
            <p class="footer-meta">Quotes based on your modules and operation</p>
            <div class="footer-socials">${renderSocialLinks()}</div>
          </div>
        </div>
        <div class="footer-bottom">
          <div class="footer-bottom-brand">
            <strong>4DS Nexus</strong>
            <span class="footer-tagline">Digital Blueprint · Platform · Websites · Upgrades · Custom Software</span>
            <span>Made in South Africa · Expanding across Africa</span>
            <span>Eco-conscious cloud operations · A division of 4DS Solutions (Pty) Ltd</span>
          </div>
          <span class="footer-copy">© 2025 4DS Nexus. All rights reserved.</span>
        </div>
      </div>
    </footer>
  `;
}

function initFavicon() {
  const icons = [
    { rel: 'icon', sizes: 'any', href: '/favicon.ico?v=2' },
    { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/assets/favicon-32.png?v=2' },
    { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/assets/favicon-16.png?v=2' },
    { rel: 'apple-touch-icon', sizes: '180x180', href: '/assets/apple-touch-icon.png?v=2' },
  ];

  icons.forEach(({ rel, type, sizes, href }) => {
    const selector = rel === 'apple-touch-icon'
      ? 'link[rel="apple-touch-icon"]'
      : `link[rel="icon"][sizes="${sizes}"]`;
    let link = document.querySelector(selector);
    if (!link) {
      link = document.createElement('link');
      link.rel = rel;
      document.head.appendChild(link);
    }
    if (type) link.type = type;
    else link.removeAttribute('type');
    if (sizes) link.sizes = sizes;
    link.href = href;
  });
}

function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function updateHeaderLogo(theme = getTheme()) {
  const logo = document.querySelector('.site-header .logo-mark');
  if (!logo) return;
  const spec = theme === 'dark'
    ? { src: LOGO_DARK_URL, width: 842, height: 334 }
    : { src: LOGO_LIGHT_URL, width: 847, height: 334 };
  if (logo.getAttribute('src') !== spec.src) logo.src = spec.src;
  logo.width = spec.width;
  logo.height = spec.height;
}

function applyTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  document.documentElement.style.colorScheme = next;
  localStorage.setItem('4ds-theme', next);
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) schemeMeta.setAttribute('content', next);
  updateHeaderLogo(next);
  const hcaptchaWidget = document.getElementById('hcaptchaWidget');
  if (hcaptchaWidget && typeof hcaptcha !== 'undefined' && window.__hcaptchaWidgetId != null) {
    hcaptcha.remove(window.__hcaptchaWidgetId);
    window.__hcaptchaWidgetId = null;
    hcaptchaWidget.dataset.rendered = '';
    hcaptchaWidget.innerHTML = '';
    initContactHCaptcha();
  } else if (hcaptchaWidget) {
    hcaptchaWidget.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    toggle.setAttribute('title', theme === 'dark' ? 'Light mode' : 'Dark mode');
  }
  const turnstileEl = document.getElementById('turnstileWidget');
  if (turnstileEl && typeof turnstile !== 'undefined' && turnstileWidgetId !== null) {
    turnstile.remove(turnstileWidgetId);
    turnstileWidgetId = null;
    captchaVerified = false;
    initTurnstile();
  }
}

function initTheme() {
  const stored = localStorage.getItem('4ds-theme');
  if (stored === 'dark' || stored === 'light') {
    applyTheme(stored);
  } else {
    applyTheme('light');
  }

  if (document._themeBound) return;
  document._themeBound = true;

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#themeToggle')) return;
    applyTheme(getTheme() === 'dark' ? 'light' : 'dark');
  });
}

function renderBottomDock() {
  const path = getSitePath();
  const items = [
    { href: '/', label: 'Home', icon: 'home', on: path === '/' },
    { href: '/consulting', label: 'Services', icon: 'grid', on: path === '/consulting' || path.startsWith('/services') },
    { href: '/solutions/nexus', label: 'Solutions', icon: 'puzzle', on: path.startsWith('/solutions') || path.startsWith('/custom-solutions') },
    { href: '/pricing', label: 'Pricing', icon: 'chart', on: path.startsWith('/pricing') },
    { href: '/contact', label: 'Contact', icon: 'mail', on: path.startsWith('/contact') },
  ];
  return `<nav class="bottom-dock" aria-label="Sections">
    ${items.map(item => `<a href="${item.href}" class="bottom-dock-item${item.on ? ' is-active' : ''}"${item.on ? ' aria-current="page"' : ''}>
      <span class="bottom-dock-tip">${item.label}</span>
      <span class="bottom-dock-icon" data-icon="${item.icon}"></span>
      <span class="bottom-dock-label">${item.label}</span>
    </a>`).join('')}
  </nav>`;
}

function initLayout() {
  initFavicon();
  const headerEl = document.getElementById('header-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  if (headerEl) {
    headerEl.innerHTML = renderHeader();
    document.body.appendChild(headerEl);
    updateHeaderLogo();
  }
  if (footerEl) footerEl.innerHTML = renderFooter();
  if (!document.querySelector('.bottom-dock')) {
    document.body.insertAdjacentHTML('beforeend', renderBottomDock());
  }
}

function initHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 20);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const toggle = document.getElementById('mobileToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileBackdrop = document.getElementById('mobileNavBackdrop');
  if (toggle && mobileNav) {
    const setMenuOpen = (open) => {
      mobileNav.classList.toggle('open', open);
      mobileBackdrop?.classList.toggle('open', open);
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      mobileNav.setAttribute('aria-hidden', String(!open));
      document.documentElement.classList.toggle('mobile-nav-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (!open) {
        mobileNav.querySelectorAll('.mobile-dropdown.open').forEach(d => {
          d.classList.remove('open');
          d.querySelector('.mobile-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
        });
      }
    };

    const closeMenu = () => setMenuOpen(false);

    if (!toggle.dataset.bound) {
      toggle.dataset.bound = '1';
      toggle.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        setMenuOpen(!mobileNav.classList.contains('open'));
      });
      mobileBackdrop?.addEventListener('click', closeMenu);
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) closeMenu();
      });
      if (!mobileNav.dataset.interactionsBound) {
        mobileNav.dataset.interactionsBound = '1';
        mobileNav.addEventListener('click', (e) => {
          const dropdownBtn = e.target.closest('.mobile-dropdown-toggle');
          if (dropdownBtn) {
            e.preventDefault();
            const item = dropdownBtn.closest('.mobile-dropdown');
            const willOpen = !item.classList.contains('open');
            mobileNav.querySelectorAll('.mobile-dropdown.open').forEach(d => {
              d.classList.remove('open');
              d.querySelector('.mobile-dropdown-toggle')?.setAttribute('aria-expanded', 'false');
            });
            if (willOpen) {
              item.classList.add('open');
              dropdownBtn.setAttribute('aria-expanded', 'true');
            }
            return;
          }
          if (e.target.closest('a[href]')) closeMenu();
        });
      }
    }
  }

  initResponsiveNav();
  initMegaMenus();
}

function initResponsiveNav() {
  const header = document.getElementById('siteHeader');
  const headerInner = header?.querySelector('.header-nav-inner') || header?.querySelector('.header-inner');
  const mainNav = document.getElementById('mainNav');
  const mobileNavFull = document.getElementById('mobileNavFull');
  const mobileNavOverflow = document.getElementById('mobileNavOverflow');
  const mobileNav = document.getElementById('mobileNav');
  if (!header || !headerInner || !mainNav || !mobileNavOverflow) return;

  const navItems = [...mainNav.querySelectorAll('.nav-item')];
  const overflowLabel = mobileNavOverflow.querySelector('.mobile-nav-overflow-label');
  let frame = 0;

  const scheduleUpdate = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(updateNavOverflow);
  };

  const updateNavOverflow = () => {
    frame = 0;
    const isMobile = window.innerWidth <= MOBILE_NAV_BREAKPOINT;

    if (isMobile) {
      header.classList.remove('header-has-overflow');
      document.documentElement.classList.remove('nav-overflow-active');
      mobileNav?.classList.remove('mobile-nav--overflow-only');
      navItems.forEach(item => item.classList.remove('nav-item--hidden'));
      mainNav.style.removeProperty('max-width');
      mobileNavFull?.removeAttribute('hidden');
      mobileNavOverflow.setAttribute('hidden', '');
      while (overflowLabel.nextSibling) {
        overflowLabel.nextSibling.remove();
      }
      return;
    }

    navItems.forEach(item => item.classList.remove('nav-item--hidden'));
    mainNav.style.removeProperty('max-width');

    const logo = headerInner.querySelector('.logo');
    const tools = headerInner.querySelector('.header-tools');
    const gap = parseFloat(getComputedStyle(headerInner).columnGap || getComputedStyle(headerInner).gap) || 12;
    const available = headerInner.clientWidth - (logo?.offsetWidth || 0) - (tools?.offsetWidth || 0) - gap * 2;
    mainNav.style.maxWidth = `${Math.max(120, available)}px`;

    const navGap = parseFloat(getComputedStyle(mainNav).columnGap || getComputedStyle(mainNav).gap) || 2;
    const navWidth = () => {
      const visible = navItems.filter(item => !item.classList.contains('nav-item--hidden'));
      if (!visible.length) return 0;
      return visible.reduce((sum, item) => sum + item.offsetWidth, 0) + navGap * (visible.length - 1);
    };
    const fits = () => navWidth() <= mainNav.clientWidth + 1;
    const hidden = [];

    if (!fits()) {
      const hideOrder = [...navItems].sort(
        (a, b) => Number(b.dataset.navPriority || 0) - Number(a.dataset.navPriority || 0)
      );
      for (const item of hideOrder) {
        if (fits()) break;
        item.classList.add('nav-item--hidden');
        hidden.push(item);
      }
      hidden.sort(
        (a, b) => Number(a.dataset.navPriority || 0) - Number(b.dataset.navPriority || 0)
      );
    }

    const hasOverflow = hidden.length > 0;
    header.classList.toggle('header-has-overflow', hasOverflow);
    document.documentElement.classList.toggle('nav-overflow-active', hasOverflow);
    mobileNav?.classList.toggle('mobile-nav--overflow-only', hasOverflow);

    mobileNavFull?.toggleAttribute('hidden', hasOverflow);
    mobileNavOverflow.toggleAttribute('hidden', !hasOverflow);

    while (overflowLabel.nextSibling) {
      overflowLabel.nextSibling.remove();
    }

    if (hasOverflow) {
      hidden.forEach(item => {
        const tpl = item.querySelector('.nav-overflow-template');
        if (tpl?.content) {
          mobileNavOverflow.appendChild(tpl.content.cloneNode(true));
        }
      });
    }
  };

  if (!header.dataset.overflowBound) {
    header.dataset.overflowBound = '1';
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(headerInner);
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    if (document.fonts?.ready) document.fonts.ready.then(scheduleUpdate);
  }

  scheduleUpdate();
}

function initMegaMenus() {
  const navItems = document.querySelectorAll('.main-nav .nav-item');
  if (!navItems.length) return;

  const closeAll = () => {
    navItems.forEach(item => {
      item.classList.remove('open');
      item.querySelector('.nav-link')?.setAttribute('aria-expanded', 'false');
    });
  };

  navItems.forEach(item => {
    const menu = item.querySelector('.mega-menu');
    const trigger = item.querySelector('.nav-link');
    if (!menu || !trigger) return;

    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-expanded', 'false');

    trigger.addEventListener('click', (e) => {
      if (window.matchMedia(`(max-width: ${MOBILE_NAV_BREAKPOINT}px)`).matches) return;
      e.preventDefault();
      const isOpen = item.classList.contains('open');
      closeAll();
      if (!isOpen) {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item')) closeAll();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

const SITE_SEARCH_INDEX = [
  { title: 'Home', href: '/', keywords: 'home 4ds nexus' },
  { title: 'About', href: '/about', keywords: 'about company 4ds solutions' },
  { title: 'Services & Consulting', href: '/consulting', keywords: 'services consulting websites automation' },
  { title: '4DS Nexus Platform', href: '/solutions/nexus', keywords: 'crm erp platform modules nexus' },
  { title: 'Pricing', href: '/pricing', keywords: 'pricing packages core enterprise' },
  { title: 'Industries', href: '/industries', keywords: 'security fleet retail field service' },
  { title: 'Security Control Panel', href: '/industries#security', keywords: 'security control panel live playback panic portal cameras' },
  { title: 'Property Management App', href: '/custom-solutions#property', keywords: 'property management tenants listings maintenance' },
  { title: 'E-commerce Apps', href: '/services/websites#ecommerce', keywords: 'ecommerce ecommerce store checkout catalogue' },
  { title: '4DS Nexus Products', href: '/consulting#products', keywords: '4ds products builds saas platform' },
  { title: 'Website Development', href: '/services/websites', keywords: 'website web ecommerce portal' },
  { title: 'POS Systems', href: '/services/pos', keywords: 'pos retail checkout till' },
  { title: 'CRM', href: '/services/crm', keywords: 'crm customers leads invoices' },
  { title: 'Inventory', href: '/services/inventory', keywords: 'inventory stock warehouse' },
  { title: 'Fleet Tracking', href: '/services/fleet', keywords: 'fleet vehicle gps tracking' },
  { title: 'Mobile Apps', href: '/services/mobile', keywords: 'mobile android ios app' },
  { title: 'Automation', href: '/services/automation', keywords: 'automation workflow' },
  { title: 'Digital Transformation', href: '/digital-transformation', keywords: 'digital transformation cloud integration' },
  { title: 'Custom Solutions', href: '/custom-solutions', keywords: 'custom software build' },
  { title: 'Contact', href: '/contact', keywords: 'contact demo quote book' },
];

function initSiteSearch() {
  const form = document.getElementById('headerSearch');
  const input = document.getElementById('headerSearchInput');
  const panel = document.getElementById('siteSearchPanel');
  const results = document.getElementById('siteSearchResults');
  const toggle = document.getElementById('headerSearchToggle');
  if (!form || !input || !panel || !results) return;

  const closePanel = () => {
    panel.hidden = true;
    toggle?.setAttribute('aria-expanded', 'false');
  };

  const openPanel = () => {
    panel.hidden = false;
    toggle?.setAttribute('aria-expanded', 'true');
  };

  const runSearch = (q) => {
    const query = String(q || '').trim().toLowerCase();
    if (!query) {
      closePanel();
      results.innerHTML = '';
      return;
    }
    const matches = SITE_SEARCH_INDEX.filter(item =>
      `${item.title} ${item.keywords}`.toLowerCase().includes(query)
    ).slice(0, 8);
    results.innerHTML = matches.length
      ? matches.map(item => `<li><a href="${item.href}">${item.title}</a></li>`).join('')
      : '<li class="site-search-empty">No matching pages</li>';
    openPanel();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(input.value);
  });

  input.addEventListener('input', () => runSearch(input.value));
  input.addEventListener('focus', () => {
    if (input.value.trim()) runSearch(input.value);
  });

  toggle?.addEventListener('click', () => {
    if (panel.hidden) {
      openPanel();
      input.focus();
    } else {
      closePanel();
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('#siteHeader')) closePanel();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePanel();
  });
}

function initHeroCarousel() {
  const hero = document.querySelector('.hero');
  const track = document.querySelector('.hero-slides');
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  const AUTOPLAY_MS = 6000;
  const RESUME_DELAY_MS = 4000;
  const SWIPE_THRESHOLD = 50;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let current = 0;
  let interval;
  let resumeTimer;
  const pause = { hidden: false, interacting: false, locked: false };
  const studio = Boolean(hero?.classList.contains('hero--studio'));
  const viewport = hero?.querySelector('.hero-viewport');

  function isPaused() {
    return reducedMotion || pause.hidden || pause.interacting || pause.locked;
  }

  function syncAutoplay() {
    clearInterval(interval);
    interval = null;
    if (!isPaused()) {
      interval = setInterval(() => goTo(current + 1), AUTOPLAY_MS);
    }
  }

  function markManualUse() {
    pause.interacting = true;
    syncAutoplay();
    scheduleResume();
  }

  function scheduleResume() {
    clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      pause.interacting = false;
      syncAutoplay();
    }, RESUME_DELAY_MS);
  }

  function layoutStudio() {
    if (!studio || !track || !viewport) return;
    const viewportW = viewport.clientWidth || window.innerWidth;
    const compact = window.matchMedia('(max-width: 900px)').matches;
    const styles = getComputedStyle(track);
    const gap = compact ? 0 : (parseFloat(styles.columnGap || styles.gap) || 0);
    const slideW = compact ? viewportW : (slides[0].offsetWidth || viewportW);

    slides.forEach((slide) => {
      if (compact) {
        slide.style.width = `${viewportW}px`;
        slide.style.flex = `0 0 ${viewportW}px`;
      } else {
        slide.style.removeProperty('width');
        slide.style.removeProperty('flex');
      }
    });

    track.style.gap = compact ? '0px' : '';
    track.style.transform = `translate3d(${-current * (slideW + gap)}px, 0, 0)`;
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const on = i === current;
      slide.classList.toggle('active', on);
      if (studio) slide.toggleAttribute('inert', !on);
    });
    dots.forEach((dot, i) => {
      const on = i === current;
      dot.classList.toggle('active', on);
      dot.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    layoutStudio();
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      markManualUse();
    });
  });

  if (hero) {
    hero.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(current - 1);
        markManualUse();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(current + 1);
        markManualUse();
      }
    });
  }

  document.addEventListener('visibilitychange', () => {
    pause.hidden = document.hidden;
    syncAutoplay();
  });

  if (track) {
    let startX = 0;
    let startY = 0;
    let dragged = false;

    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      startX = e.clientX;
      startY = e.clientY;
      dragged = false;
      markManualUse();
      track.classList.add('is-dragging');
    });

    track.addEventListener('pointermove', (e) => {
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) dragged = true;
    });

    track.addEventListener('pointerup', (e) => {
      track.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (dragged && Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > SWIPE_THRESHOLD) {
        goTo(current + (dx < 0 ? 1 : -1));
      }
      scheduleResume();
    });

    track.addEventListener('pointercancel', () => {
      track.classList.remove('is-dragging');
      scheduleResume();
    });
  }

  hero?.querySelector('[data-hero-prev]')?.addEventListener('click', () => {
    goTo(current - 1);
    markManualUse();
  });
  hero?.querySelector('[data-hero-next]')?.addEventListener('click', () => {
    goTo(current + 1);
    markManualUse();
  });
  const pauseBtn = hero?.querySelector('[data-hero-pause]');
  pauseBtn?.addEventListener('click', () => {
    pause.locked = !pause.locked;
    pauseBtn.setAttribute('aria-pressed', String(pause.locked));
    pauseBtn.setAttribute('aria-label', pause.locked ? 'Play slideshow' : 'Pause slideshow');
    pauseBtn.classList.toggle('is-paused', pause.locked);
    syncAutoplay();
  });

  if (studio) {
    window.addEventListener('resize', layoutStudio);
    goTo(0);
  }

  syncAutoplay();
}

function initTabs(containerSelector, tabSelector, panelSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  const tabs = container.querySelectorAll(tabSelector);
  const panels = container.querySelectorAll(panelSelector);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      panels[i]?.classList.add('active');
    });
  });
}

function hasFunctionalCookieConsent() {
  try {
    const data = JSON.parse(localStorage.getItem('4ds-cookie-consent') || '');
    return Boolean(data && data.functional);
  } catch {
    return false;
  }
}

function initModuleTabs() {
  const tabs = document.querySelectorAll('.module-tab');
  const panels = document.querySelectorAll('.module-panel');
  if (!tabs.length) return;
  const LAST_MODULE_KEY = '4ds-last-module';

  function activateModule(moduleId) {
    const tab = document.querySelector(`.module-tab[data-module="${moduleId}"]`);
    if (!tab || tab.classList.contains('active')) return;

    tabs.forEach(t => {
      t.classList.remove('active', 'is-loading', 'is-pressing', 'module-tab--snap');
    });
    panels.forEach(p => p.classList.remove('active', 'module-panel-enter'));
    tab.classList.add('active', 'is-loading', 'module-tab--snap');
    const panel = document.getElementById(moduleId);
    window.setTimeout(() => {
      tab.classList.remove('is-loading');
      if (panel) {
        panel.classList.add('active', 'module-panel-enter');
        panel.addEventListener('animationend', () => panel.classList.remove('module-panel-enter'), { once: true });
      }
    }, 160);
  }

  function syncFromHash() {
    const id = location.hash.replace('#', '');
    if (id.startsWith('mod-')) activateModule(id);
  }

  tabs.forEach(tab => {
    const releasePress = () => tab.classList.remove('is-pressing');

    tab.addEventListener('mousedown', () => {
      if (!tab.classList.contains('active')) tab.classList.add('is-pressing');
    });
    tab.addEventListener('mouseup', releasePress);
    tab.addEventListener('mouseleave', releasePress);
    tab.addEventListener('touchstart', () => {
      if (!tab.classList.contains('active')) tab.classList.add('is-pressing');
    }, { passive: true });
    tab.addEventListener('touchend', releasePress);

    tab.addEventListener('click', () => {
      if (tab.classList.contains('active')) return;
      activateModule(tab.dataset.module);
      history.replaceState(null, '', `#${tab.dataset.module}`);
      if (hasFunctionalCookieConsent()) {
        localStorage.setItem(LAST_MODULE_KEY, tab.dataset.module);
      }
    });
  });

  syncFromHash();
  if (!location.hash.replace('#', '').startsWith('mod-') && hasFunctionalCookieConsent()) {
    const lastModule = localStorage.getItem(LAST_MODULE_KEY);
    if (lastModule) activateModule(lastModule);
  }
  window.addEventListener('hashchange', syncFromHash);
  window.addEventListener('4ds:cookie-consent', (event) => {
    if (!event.detail?.functional) localStorage.removeItem(LAST_MODULE_KEY);
  });
}

function initNexusFlow() {
  const flow = document.querySelector('.nexus-flow--interactive');
  if (!flow) return;
  const items = flow.querySelectorAll('.nexus-flow-item');
  items.forEach(item => {
    item.addEventListener('click', () => {
      items.forEach(el => {
        el.classList.remove('active');
        el.setAttribute('aria-pressed', 'false');
      });
      item.classList.add('active');
      item.setAttribute('aria-pressed', 'true');
    });
  });
}

function initStaggerReveal() {
  const groups = document.querySelectorAll('.reveal-stagger');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  groups.forEach(el => observer.observe(el));
}

function renderHomeModuleExplorer() {
  const root = document.getElementById('homeModuleExplorer');
  if (!root) return;

  const tabs = MODULE_EXPLORER.map((m, i) =>
    `<button type="button" class="module-tab${i === 0 ? ' active' : ''}" data-module="home-mod-${m.id}">${m.tab}</button>`
  ).join('');

  const panels = MODULE_EXPLORER.map((m, i) => {
    const features = m.features.map(f => `<li>${f}</li>`).join('');
    const outcomes = m.outcomes.map(o => `<li>${o}</li>`).join('');
    return `
      <div class="module-panel${i === 0 ? ' active' : ''}" id="home-mod-${m.id}">
        <div class="module-header">
          <div class="module-header-icon">${iconSvg(m.icon)}</div>
          <div>
            <h2><a href="${m.href}" class="module-panel-title-link">${m.title}</a></h2>
            <p>${m.desc}</p>
          </div>
        </div>
        <div class="module-columns">
          <div class="module-column-card module-column-card--features">
            <h3>Features</h3>
            <ul class="module-feature-list">${features}</ul>
          </div>
          <div class="module-column-card module-column-card--benefits">
            <h3>Benefits</h3>
            <ul class="feature-list module-benefits">${m.outcomes.map(o => `<li>${o}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="benefits-box">
          <h4>Key Outcomes</h4>
          <ul>${outcomes}</ul>
        </div>
        <a href="${m.href}" class="btn btn-outline" style="margin-top:24px">Full ${m.tab} details</a>
      </div>`;
  }).join('');

  root.innerHTML = `
    <div class="module-nav reveal">${tabs}</div>
    <div class="module-explorer-panels reveal">${panels}</div>
    <p class="module-explorer-pricing reveal"><a href="${PRICING_URL}" class="btn btn-outline">View modular pricing</a></p>`;

  initIcons();
}

function renderConnectAccordion() {
  const root = document.getElementById('connectAccordion');
  if (!root) return;
  root.innerHTML = CONNECT_ACCORDION.map((item, i) => `
    <div class="accordion-item${i === 0 ? ' open' : ''}">
      <button type="button" class="accordion-trigger">${item.title}
        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="2"/></svg>
      </button>
      <div class="accordion-content"><div class="accordion-body">${item.body}</div></div>
    </div>`).join('');
}

function initAccordions() {
  document.querySelectorAll('.accordion-trigger').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.accordion-item');
      const wasOpen = item.classList.contains('open');
      item.parentElement.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => observer.observe(el));
}

let turnstileWidgetId = null;
let captchaVerified = false;
let turnstileUnavailable = false;

function getContactEmail() {
  const configured = String(window.CONTACT_EMAIL || '').trim();
  if (configured && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configured)) return configured;
  return SITE_CONTACT_EMAIL;
}

function initProtectedEmails() {
  const email = getContactEmail();
  document.querySelectorAll('[data-protected-email]').forEach((el) => {
    if (el.tagName === 'A') {
      el.setAttribute('href', `mailto:${email}`);
      if (el.dataset.keepLabel !== '1') el.textContent = email;
    } else {
      el.textContent = email;
    }
  });
}

function hasAutomaticFormDelivery() {
  return Boolean(window.WEB3FORMS_ACCESS_KEY);
}

function usesWeb3FormsHCaptcha() {
  return hasAutomaticFormDelivery() && window.WEB3FORMS_HCAPTCHA !== false;
}

const CONTACT_HONEYPOT_FIELDS = ['website', 'company_url', 'fax_number', 'account_code'];
const CONTACT_MIN_FILL_MS = 3000;
const CONTACT_RATE_WINDOW_MS = 15 * 60 * 1000;
const CONTACT_RATE_MAX_ATTEMPTS = 5;
const CONTACT_SUCCESS_COOLDOWN_MS = 90 * 1000;
const CONTACT_ATTEMPT_KEY = '4ds-contact-attempts';
const CONTACT_SUCCESS_KEY = '4ds-contact-last-success';
const CONTACT_ALLOWED_INTERESTS = new Set([
  '', 'demo', 'core', 'growth', 'professional', 'business', 'enterprise',
  'custom-managed', 'catalogue', 'pricing', 'website', 'partnership', 'other',
]);
const CONTACT_SPAM_PATTERNS = [
  /\b(viagra|cialis|levitra|casino|porn|xxx|crypto\s*giveaway|buy\s*followers|seo\s*backlinks?|essay\s*writing)\b/i,
  /\b(work\s*from\s*home\s*\$|make\s*\$\d+|double\s*your\s*(bitcoin|btc|crypto))\b/i,
];

function isContactHoneypotClean(form) {
  if (CONTACT_HONEYPOT_FIELDS.some((name) => String(form.querySelector(`[name="${name}"]`)?.value || '').trim())) {
    return false;
  }
  if (form.querySelector('[name="botcheck"]')?.checked) return false;
  return true;
}

function readStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStoredJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / private mode */
  }
}

function getContactRateState() {
  const now = Date.now();
  const attempts = (readStoredJson(CONTACT_ATTEMPT_KEY, []) || [])
    .map(Number)
    .filter((ts) => Number.isFinite(ts) && now - ts < CONTACT_RATE_WINDOW_MS);
  const lastSuccess = Number(readStoredJson(CONTACT_SUCCESS_KEY, 0)) || 0;
  return { now, attempts, lastSuccess };
}

function recordContactAttempt() {
  const { now, attempts } = getContactRateState();
  attempts.push(now);
  writeStoredJson(CONTACT_ATTEMPT_KEY, attempts);
}

function recordContactSuccess() {
  writeStoredJson(CONTACT_SUCCESS_KEY, Date.now());
}

function checkContactRateLimit() {
  const { now, attempts, lastSuccess } = getContactRateState();
  if (lastSuccess && now - lastSuccess < CONTACT_SUCCESS_COOLDOWN_MS) {
    return { ok: false, message: 'Please wait a moment before sending another message.' };
  }
  if (attempts.length >= CONTACT_RATE_MAX_ATTEMPTS) {
    return { ok: false, message: 'Too many attempts. Please wait a few minutes and try again.' };
  }
  return { ok: true };
}

function countUrls(text) {
  const matches = String(text || '').match(/(https?:\/\/|www\.)[^\s]+/gi);
  return matches ? matches.length : 0;
}

function looksLikeSpamContent(values) {
  const blob = values.join('\n');
  if (CONTACT_SPAM_PATTERNS.some((pattern) => pattern.test(blob))) return true;
  if (countUrls(blob) >= 3) return true;
  if (/<[^>]+>/.test(blob)) return true;
  if (/(.)\1{12,}/.test(blob)) return true;
  return false;
}

function isReasonableEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function validateContactSubmission(form) {
  const firstName = String(form.firstName?.value || '').trim();
  const lastName = String(form.lastName?.value || '').trim();
  const email = String(form.email?.value || '').trim();
  const phone = String(form.phone?.value || '').trim();
  const company = String(form.company?.value || '').trim();
  const message = String(form.message?.value || '').trim();
  const interest = String(form.interest?.value || '');

  if (firstName.length < 1 || firstName.length > 80 || lastName.length < 1 || lastName.length > 80) {
    return { ok: false, message: 'Please enter a valid first and last name.' };
  }
  if (!isReasonableEmail(email)) {
    return { ok: false, message: 'Please enter a valid email address.' };
  }
  if (phone && (phone.length > 30 || !/^[+\d\s().-]{6,30}$/.test(phone))) {
    return { ok: false, message: 'Please enter a valid phone number.' };
  }
  if (company.length > 120 || message.length > 4000) {
    return { ok: false, message: 'Please shorten your message or company name and try again.' };
  }
  if (!CONTACT_ALLOWED_INTERESTS.has(interest)) {
    return { ok: false, message: 'Please choose a valid enquiry type.' };
  }
  if (countUrls(firstName) || countUrls(lastName) || countUrls(email) || countUrls(company)) {
    return { ok: false, message: 'Please remove links from your name, email, or company fields.' };
  }
  if (looksLikeSpamContent([firstName, lastName, email, company, message])) {
    return { ok: false, message: 'Your message looks like automated spam. Please revise it and try again.' };
  }

  const startedAt = Number(form.querySelector('[name="form_started_at"]')?.value || 0);
  if (!startedAt || Date.now() - startedAt < CONTACT_MIN_FILL_MS) {
    return { ok: false, message: 'Please take a moment to complete the form before sending.' };
  }

  return { ok: true };
}

function clipField(value, max) {
  return String(value || '').trim().slice(0, max);
}

function getHCaptchaResponse(form) {
  return form.querySelector('textarea[name="h-captcha-response"]')?.value?.trim() || '';
}

function getHCaptchaSiteKey() {
  return window.WEB3FORMS_HCAPTCHA_SITEKEY || '50b2fe65-b00b-4b9e-ad62-3ba471098be2';
}

function initContactHCaptcha() {
  if (!usesWeb3FormsHCaptcha() || typeof hcaptcha === 'undefined') return;
  const container = document.getElementById('hcaptchaWidget');
  if (!container || container.dataset.rendered === '1') return;

  window.__hcaptchaWidgetId = hcaptcha.render(container, {
    sitekey: getHCaptchaSiteKey(),
    theme: getTheme() === 'dark' ? 'dark' : 'light',
    size: 'normal',
    callback: () => document.getElementById('captchaError')?.classList.remove('show'),
    'expired-callback': () => resetHCaptchaWidget(),
    'error-callback': () => {
      const err = document.getElementById('captchaError');
      if (err) {
        err.textContent = 'Security check failed to load. Please refresh the page and try again.';
        err.classList.add('show');
      }
    },
  });
  container.dataset.rendered = '1';
}

function resetHCaptchaWidget() {
  if (typeof hcaptcha === 'undefined' || window.__hcaptchaWidgetId == null) return;
  hcaptcha.reset(window.__hcaptchaWidgetId);
}

function waitForHCaptcha(callback, attempts = 50) {
  if (typeof hcaptcha !== 'undefined') {
    callback();
  } else if (attempts > 0) {
    setTimeout(() => waitForHCaptcha(callback, attempts - 1), 100);
  } else {
    const err = document.getElementById('captchaError');
    if (err) {
      err.textContent = 'Security check could not load. Please refresh the page or email us directly.';
      err.classList.add('show');
    }
  }
}

function validateHCaptcha(form) {
  if (!usesWeb3FormsHCaptcha()) return { ok: true };
  if (!getHCaptchaResponse(form)) {
    return { ok: false, message: 'Please complete the security check before submitting.' };
  }
  return { ok: true };
}

function captchaRequiredForContact() {
  if (hasAutomaticFormDelivery()) return false;
  return Boolean(window.TURNSTILE_SITE_KEY) && !turnstileUnavailable;
}

function isContactCaptchaReady(form) {
  if (!captchaRequiredForContact()) return true;
  const token = form.querySelector('[name="cf-turnstile-response"]')?.value;
  return captchaVerified && Boolean(token);
}

function buildContactPayload(form) {
  const fd = new FormData(form);
  const interest = clipField(fd.get('interest'), 40) || 'General enquiry';
  const firstName = clipField(fd.get('firstName'), 80);
  const lastName = clipField(fd.get('lastName'), 80);
  const payload = {
    access_key: window.WEB3FORMS_ACCESS_KEY,
    subject: `4DS Nexus enquiry: ${interest}`,
    from_name: `${firstName} ${lastName}`.trim(),
    name: `${firstName} ${lastName}`.trim(),
    email: clipField(fd.get('email'), 254),
    phone: clipField(fd.get('phone'), 30) || 'Not provided',
    company: clipField(fd.get('company'), 120) || 'Not provided',
    interest,
    contact_method: clipField(fd.get('contactMethod'), 40) || 'Not specified',
    timeline: clipField(fd.get('priority'), 40) || 'Not specified',
    message: clipField(fd.get('message'), 4000),
    botcheck: '',
  };
  const hCaptchaToken = getHCaptchaResponse(form);
  if (usesWeb3FormsHCaptcha() && hCaptchaToken) {
    payload['h-captcha-response'] = hCaptchaToken;
  }
  return payload;
}

async function submitContactForm(form) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(buildContactPayload(form)),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(data.message || 'Could not send your message. Please try again or email us directly.');
  }
  return data;
}

function showContactFormSuccess(message, extraLink) {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (form) form.style.display = 'none';
  if (!success) return;
  success.replaceChildren();
  const heading = document.createElement('h3');
  heading.textContent = 'Thank you!';
  const copy = document.createElement('p');
  copy.textContent = message;
  if (extraLink) {
    copy.append(' ');
    copy.append(extraLink);
  }
  success.append(heading, copy);
  success.classList.add('show');
}

function buildMailtoFallbackLink() {
  const email = getContactEmail();
  const link = document.createElement('a');
  link.href = `mailto:${email}`;
  link.textContent = email;
  return link;
}

function resetContactCaptcha() {
  if (turnstileWidgetId !== null && typeof turnstile !== 'undefined') {
    turnstile.reset(turnstileWidgetId);
  }
  captchaVerified = false;
  resetHCaptchaWidget();
  const btn = document.getElementById('submitBtn');
  if (btn && captchaRequiredForContact()) btn.disabled = true;
}

function buildContactMailto(form) {
  const fd = new FormData(form);
  const interest = fd.get('interest') || 'General enquiry';
  const subject = encodeURIComponent(`4DS Nexus enquiry: ${interest}`);
  const body = encodeURIComponent(
    `Name: ${fd.get('firstName')} ${fd.get('lastName')}\n` +
    `Email: ${fd.get('email')}\n` +
    `Phone: ${fd.get('phone') || 'Not provided'}\n` +
    `Company: ${fd.get('company') || 'Not provided'}\n` +
    `Interest: ${interest}\n` +
    `Contact method: ${fd.get('contactMethod') || 'Not specified'}\n` +
    `Timeline: ${fd.get('priority') || 'Not specified'}\n\n` +
    `${fd.get('message') || ''}`
  );
  return `mailto:${getContactEmail()}?subject=${subject}&body=${body}`;
}

function waitForTurnstile(callback, attempts = 50) {
  if (typeof turnstile !== 'undefined') {
    callback();
  } else if (attempts > 0) {
    setTimeout(() => waitForTurnstile(callback, attempts - 1), 100);
  } else {
    turnstileUnavailable = true;
    const err = document.getElementById('captchaError');
    const btn = document.getElementById('submitBtn');
    if (hasAutomaticFormDelivery()) {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
      err?.classList.remove('show');
    } else {
      if (err) {
        err.replaceChildren();
        err.append('Security check could not load. You can still email us at ', buildMailtoFallbackLink(), ' or use WhatsApp.');
        err.classList.add('show');
      }
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Open Email to Send';
      }
    }
  }
}

function initTurnstile() {
  const container = document.getElementById('turnstileWidget');
  if (!container || typeof turnstile === 'undefined') return;
  if (!window.TURNSTILE_SITE_KEY) return;
  if (turnstileWidgetId !== null) return;

  turnstileWidgetId = turnstile.render(container, {
    sitekey: window.TURNSTILE_SITE_KEY,
    theme: getTheme() === 'dark' ? 'dark' : 'light',
    callback: () => {
      captchaVerified = true;
      document.getElementById('captchaError')?.classList.remove('show');
      const btn = document.getElementById('submitBtn');
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Send Message';
      }
    },
    'expired-callback': () => {
      captchaVerified = false;
      const btn = document.getElementById('submitBtn');
      if (btn) btn.disabled = true;
    },
    'error-callback': () => {
      captchaVerified = false;
      const err = document.getElementById('captchaError');
      if (err) {
        err.textContent = 'Security check failed to load. Use reload below or email us directly.';
        err.classList.add('show');
      }
    },
  });
}

function setSelectValue(select, value) {
  if (!select) return false;
  const idx = [...select.options].findIndex(o => o.value === value);
  if (idx < 0) return false;
  select.selectedIndex = idx;
  select._syncCustomSelect?.();
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
}

const PLAN_LABELS = {
  core: '4DS Nexus Core Platform (build your own)',
  starter: 'Starter Plan',
  professional: 'Professional Plan',
  enterprise: 'Enterprise Plan',
  'starter-operations': 'Starter Plan',
  'business-operations': 'Professional Plan',
  'enterprise-operations': 'Enterprise Plan',
  setup: 'Setup & Onboarding',
};

const MODULE_LABELS = {
  'asset-management': 'Asset Management module',
  inventory: 'Inventory Management module',
  employee: 'Employee Management module',
  'customer-portal': 'Customer Portal module',
  visitor: 'Visitor Management module',
  fleet: 'Fleet Tracking module',
  'ai-automation': 'AI Automation module',
};

const SERVICE_LABELS = {
  pos: 'POS system project',
  website: 'website project',
  ecommerce: 'e-commerce project',
  'mobile-app': 'mobile app project',
  'custom-software': 'custom software project',
};

function initContactPrefill() {
  const params = new URLSearchParams(window.location.search);
  const plan = params.get('plan');
  const module = params.get('module');
  const service = params.get('service');
  const interestParam = params.get('interest');
  const interest = document.getElementById('interest');
  const message = document.getElementById('message');

  if (plan && PLAN_LABELS[plan]) {
    if (!setSelectValue(interest, plan)) return;

    if (message && !message.value.trim()) {
      message.value = `Hi, I'm interested in the ${PLAN_LABELS[plan]}. Please send me more information.`;
    }
  } else if (module && MODULE_LABELS[module]) {
    if (!setSelectValue(interest, 'pricing')) return;

    if (message && !message.value.trim()) {
      message.value = `Hi, I'm interested in adding the ${MODULE_LABELS[module]} to 4DS Nexus. Please send me more information.`;
    }
  } else if (service && SERVICE_LABELS[service]) {
    if (!setSelectValue(interest, service === 'website' || service === 'ecommerce' ? 'website' : 'other')) return;

    if (message && !message.value.trim()) {
      message.value = `Hi, I'm interested in a ${SERVICE_LABELS[service]}. Please get in touch to discuss scope and pricing.`;
    }
  } else if (interestParam === 'website') {
    if (!setSelectValue(interest, 'website')) return;

    if (message && !message.value.trim()) {
      message.value = "Hi, I'm interested in a custom website for my business. Please get in touch to discuss.";
    }
  } else if (interestParam === 'demo') {
    if (!setSelectValue(interest, 'demo')) return;

    if (message && !message.value.trim()) {
      message.value = "Hi, I'd like to book a demo of 4DS Nexus. Please let me know your available times.";
    }
  } else {
    return;
  }

  if (window.location.hash === '#contact-form') {
    requestAnimationFrame(() => {
      document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const captchaGroup = document.getElementById('contactCaptcha');
  if (captchaGroup && !usesWeb3FormsHCaptcha()) {
    captchaGroup.hidden = true;
    captchaGroup.setAttribute('aria-hidden', 'true');
  }

  const submitBtn = document.getElementById('submitBtn');
  if (submitBtn) {
    submitBtn.disabled = false;
  }

  const startedField = form.querySelector('[name="form_started_at"]');
  if (startedField && !startedField.value) startedField.value = String(Date.now());

  const priorityFields = form.querySelectorAll('.form-priority input[required]');

  function validateField(input) {
    const valid = input.checkValidity() && input.value.trim() !== '';
    input.classList.toggle('is-invalid', !valid && input.dataset.touched === '1');
    input.setAttribute('aria-invalid', valid ? 'false' : 'true');
    return valid;
  }

  priorityFields.forEach(input => {
    const errorId = input.id + 'Error';
    if (document.getElementById(errorId)) {
      input.setAttribute('aria-describedby', errorId);
    }
    input.addEventListener('blur', () => {
      input.dataset.touched = '1';
      validateField(input);
    });
    input.addEventListener('input', () => {
      if (input.dataset.touched === '1') validateField(input);
    });
  });

  if (!hasAutomaticFormDelivery()) {
    waitForTurnstile(initTurnstile);
  } else if (usesWeb3FormsHCaptcha()) {
    waitForHCaptcha(initContactHCaptcha);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    priorityFields.forEach(f => { f.dataset.touched = '1'; });
    const allValid = [...priorityFields].every(validateField);
    if (!allValid) {
      const firstInvalid = [...priorityFields].find(f => !validateField(f));
      firstInvalid?.focus();
      return;
    }

    if (!isContactHoneypotClean(form)) return;

    const captchaError = document.getElementById('captchaError');
    const rateCheck = checkContactRateLimit();
    if (!rateCheck.ok) {
      if (captchaError) {
        captchaError.textContent = rateCheck.message;
        captchaError.classList.add('show');
      }
      return;
    }

    const contentCheck = validateContactSubmission(form);
    if (!contentCheck.ok) {
      if (captchaError) {
        captchaError.textContent = contentCheck.message;
        captchaError.classList.add('show');
      }
      return;
    }

    const hCaptchaCheck = validateHCaptcha(form);

    if (!hCaptchaCheck.ok) {
      if (captchaError) {
        captchaError.textContent = hCaptchaCheck.message;
        captchaError.classList.add('show');
      }
      return;
    }

    if (!isContactCaptchaReady(form)) {
      if (captchaError) {
        captchaError.textContent = 'Please complete the security check before submitting.';
        captchaError.classList.add('show');
      }
      return;
    }

    captchaError?.classList.remove('show');
    recordContactAttempt();
    setButtonLoading(submitBtn, true, 'Sending…');

    try {
      if (hasAutomaticFormDelivery()) {
        await submitContactForm(form);
        recordContactSuccess();
        showContactFormSuccess('Your message has been sent. Our team will be in touch shortly.');
        return;
      }

      setButtonLoading(submitBtn, false);
      recordContactSuccess();
      showContactFormSuccess(
        'Your message is ready to send. If your email app did not open, contact us at',
        buildMailtoFallbackLink()
      );
      window.location.href = buildContactMailto(form);
    } catch (err) {
      setButtonLoading(submitBtn, false);
      if (captchaError) {
        captchaError.textContent = err.message || 'Something went wrong. Please try again.';
        captchaError.classList.add('show');
      }
      resetContactCaptcha();
    }
  });
}

function initCounterAnimation() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      let current = 0;
      const step = Math.ceil(target / 40);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = current + suffix;
      }, 30);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function initCapabilities() {
  const list = document.getElementById('capList');
  const preview = document.getElementById('capPreview');
  if (!list || !preview) return;

  const total = String(CAPABILITIES.length).padStart(2, '0');

  list.innerHTML = CAPABILITIES.map((c, i) => `
    <button class="cap-item ${i === 0 ? 'active' : ''}" data-index="${i}" type="button">
      <div class="cap-item-head">
        <span class="cap-num">${String(i + 1).padStart(2, '0')}</span>
        <span class="cap-title">${c.title}</span>
        <svg class="cap-arrow" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <div class="cap-desc">${c.desc}</div>
    </button>
  `).join('');

  function renderPreview(i) {
    const c = CAPABILITIES[i];
    const specs = c.specs.map(([label, on]) =>
      `<div class="cap-spec"><span class="cap-spec-label">${label}</span><span class="dots">${dotsHtml(on)}</span></div>`
    ).join('');
    const tags = c.tags.map(t => `<span>${t}</span>`).join('');

    preview.className = `cap-preview cap-theme-${c.theme}`;
    preview.innerHTML = `
      <div class="cap-blueprint-stage">
        <div class="cap-bp-scan" aria-hidden="true"></div>
        ${renderCapDiagram(c.theme)}
        <div class="cap-preview-top">
          <div class="cap-preview-icon">${iconSvg(c.icon)}</div>
          <span class="cap-counter">${String(i + 1).padStart(2, '0')} / ${total}</span>
        </div>
        <div class="cap-spec-list">${specs}</div>
      </div>
      <div class="cap-preview-body cap-fade">
        <h3>${c.title}</h3>
        <p>${c.desc}</p>
        <div class="cap-preview-tags">${tags}</div>
        <a href="${c.href}" class="card-link" style="margin-top:18px;display:inline-flex">Explore capability</a>
      </div>
    `;
  }

  function select(i) {
    list.querySelectorAll('.cap-item').forEach(el => el.classList.remove('active'));
    list.querySelector(`.cap-item[data-index="${i}"]`)?.classList.add('active');
    renderPreview(i);
  }

  list.querySelectorAll('.cap-item').forEach(item => {
    item.addEventListener('click', () => select(parseInt(item.dataset.index, 10)));
    item.addEventListener('mouseenter', () => select(parseInt(item.dataset.index, 10)));
  });

  renderPreview(0);
}

function closeAllSelects(except) {
  document.querySelectorAll('.cselect.open').forEach(c => {
    if (c !== except) {
      c.classList.remove('open');
      c.querySelector('.cselect-trigger')?.setAttribute('aria-expanded', 'false');
    }
  });
}

function initCustomSelects() {
  document.querySelectorAll('select').forEach(sel => {
    if (sel.dataset.enhanced) return;
    sel.dataset.enhanced = '1';

    const wrap = document.createElement('div');
    wrap.className = 'cselect';
    sel.parentNode.insertBefore(wrap, sel);
    wrap.appendChild(sel);
    sel.classList.add('cselect-native');
    sel.tabIndex = -1;

    const options = Array.from(sel.options);
    const isPlaceholder = (opt) => opt.value === '';

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'cselect-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');

    const label = document.createElement('span');
    label.className = 'cselect-label';

    trigger.appendChild(label);
    trigger.insertAdjacentHTML('beforeend',
      '<svg viewBox="0 0 20 20" fill="none"><path d="M5 8l5 5 5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>');

    const panel = document.createElement('div');
    panel.className = 'cselect-panel';
    panel.setAttribute('role', 'listbox');

    const optionEls = options.map((opt, i) => {
      const o = document.createElement('div');
      o.className = 'cselect-option';
      o.textContent = opt.text;
      o.setAttribute('role', 'option');
      if (isPlaceholder(opt)) o.classList.add('is-placeholder');
      o.addEventListener('click', (e) => {
        e.stopPropagation();
        choose(i);
        closeSelect();
      });
      panel.appendChild(o);
      return o;
    });

    wrap.appendChild(trigger);
    wrap.appendChild(panel);

    function render() {
      const opt = sel.options[sel.selectedIndex];
      label.textContent = opt ? opt.text : '';
      trigger.classList.toggle('placeholder', !opt || isPlaceholder(opt));
      optionEls.forEach((el, idx) => el.classList.toggle('selected', idx === sel.selectedIndex));
    }

    function choose(i) {
      sel.selectedIndex = i;
      render();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }

    function openSelect() {
      closeAllSelects(wrap);
      wrap.classList.add('open');
      trigger.setAttribute('aria-expanded', 'true');
      const sel2 = panel.querySelector('.selected');
      if (sel2) sel2.scrollIntoView({ block: 'nearest' });
    }

    function closeSelect() {
      wrap.classList.remove('open');
      trigger.setAttribute('aria-expanded', 'false');
    }

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      wrap.classList.contains('open') ? closeSelect() : openSelect();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeSelect();
      if ((e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') && !wrap.classList.contains('open')) {
        e.preventDefault();
        openSelect();
      }
    });

    render();
    sel._syncCustomSelect = render;
  });

  if (!document._cselectBound) {
    document._cselectBound = true;
    document.addEventListener('click', () => closeAllSelects());
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllSelects(); });
  }
}

function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.appendChild(bar);
  const update = () => {
    const h = document.documentElement;
    const scrolled = h.scrollTop / (h.scrollHeight - h.clientHeight);
    bar.style.width = `${Math.min(scrolled * 100, 100)}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* ─── LOADING STATES ─── */
const LOADER_SPINNER_SVG = `<svg class="loader-icon loader-icon--spin" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2" opacity="0.2"/><path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

const LOADER_RELOAD_SVG = `<svg class="loader-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19.5 8.5A8 8 0 0 0 5.5 6.7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M5 3.5v4h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.5 15.5a8 8 0 0 0 14 1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19 20.5v-4h-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

let pageLoaderHidden = false;
let pageLoaderMinUntil = 0;

function setPageLoaderStatus(text) {
  const el = document.querySelector('.page-loader-status');
  if (el && text) el.textContent = text;
}

function hidePageLoader() {
  if (pageLoaderHidden) return;
  const run = () => {
    const loader = document.getElementById('pageLoader');
    const root = document.documentElement;
    loader?.classList.remove('is-active');
    loader?.classList.add('page-loader--hide');
    loader?.style.removeProperty('opacity');
    window.setTimeout(() => {
      pageLoaderHidden = true;
      root.classList.remove('is-loading', 'is-page-leaving');
      root.classList.add('is-page-ready');
      loader?.setAttribute('aria-hidden', 'true');
    }, 560);
  };
  const wait = Math.max(0, pageLoaderMinUntil - Date.now());
  if (wait) window.setTimeout(run, wait);
  else run();
}

function showPageLoader(status = 'Loading…') {
  pageLoaderHidden = false;
  const root = document.documentElement;
  root.classList.add('is-loading');
  root.classList.remove('is-page-ready');
  setPageLoaderStatus(status);
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  loader.style.removeProperty('opacity');
  loader.classList.remove('page-loader--hide');
  loader.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => {
    requestAnimationFrame(() => loader.classList.add('is-active'));
  });
}

function initPageLoader() {
  pageLoaderMinUntil = Date.now() + 650;
  const done = () => hidePageLoader();
  if (document.readyState === 'complete') done();
  else window.addEventListener('load', done, { once: true });
  window.setTimeout(done, 3500);
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) hidePageLoader();
  });
}

function shouldSkipLoaderLink(link) {
  if (!link || link.target === '_blank' || link.hasAttribute('download')) return true;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return true;
  try {
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return true;
    if (url.pathname === location.pathname && url.hash) return true;
  } catch { return true; }
  return false;
}

function initNavigationLoader() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navDelay = reducedMotion ? 0 : 340;

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (shouldSkipLoaderLink(link)) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    e.preventDefault();
    let href = '';
    try {
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      href = url.href;
    } catch {
      return;
    }
    const root = document.documentElement;
    root.classList.add('is-page-leaving');
    root.classList.remove('is-page-ready');
    setPageLoaderStatus('Loading…');
    showPageLoader();

    window.setTimeout(() => {
      window.location.href = href;
    }, navDelay);
  });
}

function wrapButtonLabel(btn) {
  if (btn.querySelector('.btn-label')) return;
  const label = document.createElement('span');
  label.className = 'btn-label';
  const spinner = btn.querySelector('.btn-spinner');
  [...btn.childNodes].forEach(node => {
    if (node !== spinner) label.appendChild(node);
  });
  btn.appendChild(label);
}

function setButtonLoading(btn, loading, loadingText) {
  if (!btn) return;
  wrapButtonLabel(btn);
  if (!btn.querySelector('.btn-spinner')) {
    btn.insertAdjacentHTML('afterbegin', `<span class="btn-spinner">${LOADER_SPINNER_SVG}</span>`);
  }
  const label = btn.querySelector('.btn-label');
  if (loading) {
    if (label && loadingText) {
      if (!label.dataset.originalText) label.dataset.originalText = label.textContent;
      label.textContent = loadingText;
    }
    btn.classList.add('is-loading');
    btn.disabled = true;
    btn.setAttribute('aria-busy', 'true');
  } else {
    if (label?.dataset.originalText) {
      label.textContent = label.dataset.originalText;
      delete label.dataset.originalText;
    }
    btn.classList.remove('is-loading');
    btn.removeAttribute('aria-busy');
  }
}

function initReloadControls() {
  document.querySelectorAll('[data-reload]').forEach(el => {
    if (!el.querySelector('.loader-icon')) {
      el.insertAdjacentHTML('afterbegin', LOADER_RELOAD_SVG);
    }
    if (el.dataset.reloadBound) return;
    el.dataset.reloadBound = '1';
    el.addEventListener('click', () => {
      setPageLoaderStatus('Reloading…');
      showPageLoader();
      window.location.reload();
    });
  });
}

function scrollToLocationHash() {
  let id = '';
  try {
    id = decodeURIComponent((window.location.hash || '').slice(1));
  } catch {
    return;
  }
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  requestAnimationFrame(() => {
    el.scrollIntoView({ block: 'start' });
  });
}

function reinitPageInteractions() {
  initIcons();
  initAccordions();
  initScrollReveal();
  initStaggerReveal();
  initNexusFlow();
  initCounterAnimation();
  initReloadControls();
  hidePageLoader();
}

document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initNavigationLoader();
  initLayout();
  initTheme();
  initHeader();
  initSiteSearch();
  renderServiceCategoryGrid();
  renderCatalogExplore();
  initIcons();
  initScrollProgress();
  initHeroCarousel();
  renderHomeModuleExplorer();
  renderConnectAccordion();
  initModuleTabs();
  initCapabilities();
  initAccordions();
  initScrollReveal();
  initStaggerReveal();
  initNexusFlow();
  initContactForm();
  initCustomSelects();
  initContactPrefill();
  initSocialLinks();
  initProtectedEmails();
  initCounterAnimation();
  initReloadControls();
  scrollToLocationHash();
});
