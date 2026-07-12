import { CONTACT } from '../../data/contact.js';

// Inline SVG icons — no external icon package needed, keeps the build dependency-free.
const PhoneIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1.1.5 1.1 1.1V20c0 .6-.5 1.1-1.1 1.1C10.8 21.1 2.9 13.2 2.9 3.1 2.9 2.5 3.4 2 4 2h3.3c.6 0 1.1.5 1.1 1.1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1L6.6 10.8z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2z"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
    <path
      d="M8.6 8.3c.2-.5.4-.5.6-.5h.5c.2 0 .4 0 .5.4.2.5.6 1.6.7 1.7.1.1.1.3 0 .5-.1.2-.2.3-.3.4l-.4.5c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.6-.7c.2-.2.4-.2.6-.1l1.5.7c.2.1.4.2.4.4.1.6-.2 1.2-.7 1.6-.5.4-1 .6-1.6.6-.8 0-1.9-.3-3.6-1.4-2.2-1.5-3.6-3.6-3.7-3.8-.1-.2-.9-1.3-.9-2.4 0-1.2.6-1.7.8-2z"
      fill="currentColor"
    />
  </svg>
);

const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" />
  </svg>
);

const ITEMS = [
  { key: 'call', label: 'Call', icon: PhoneIcon, href: CONTACT.phoneTel, external: false },
  { key: 'whatsapp', label: 'WhatsApp', icon: WhatsAppIcon, href: CONTACT.whatsappHref, external: true },
  { key: 'email', label: 'Email', icon: MailIcon, href: CONTACT.emailHref, external: false },
  { key: 'instagram', label: 'Instagram', icon: InstagramIcon, href: CONTACT.instagramHref, external: true },
];

/**
 * Row of glossy, embossed "3D" contact buttons — Call, WhatsApp, Email, Instagram.
 * size: 'md' (default) or 'sm' for tighter spots like the footer.
 */
export default function ContactIcons({ size = 'md', className = '' }) {
  const dims = size === 'sm' ? 'h-11 w-11' : 'h-14 w-14';
  const iconDims = size === 'sm' ? 'h-[18px] w-[18px]' : 'h-6 w-6';

  return (
    <div className={`flex items-center gap-4 ${className}`}>
      {ITEMS.map(({ key, label, icon: Icon, href, external }) => (
        <a
          key={key}
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noreferrer' : undefined}
          aria-label={label}
          title={label}
          className={`group relative ${dims} shrink-0 rounded-full flex items-center justify-center text-ink
            bg-gradient-to-b from-gold via-gold to-[#9c7a2e]
            shadow-[0_6px_14px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-2px_3px_rgba(0,0,0,0.25)]
            transition-all duration-300 ease-cinematic
            hover:-translate-y-1 hover:shadow-[0_12px_22px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.7),inset_0_-2px_3px_rgba(0,0,0,0.3)]
            active:translate-y-0 active:shadow-[0_3px_8px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(0,0,0,0.3)]`}
        >
          <Icon className={`${iconDims} drop-shadow-sm`} />
        </a>
      ))}
    </div>
  );
}
