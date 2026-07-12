import { CONTACT } from '../../data/contact.js';

export default function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Message us on WhatsApp"
      title="Message us on WhatsApp"
      className="fixed bottom-6 right-6 z-[90] flex h-14 w-14 items-center justify-center rounded-full
        bg-gradient-to-b from-[#3fdc71] via-[#22c35e] to-[#159a45] text-white
        shadow-[0_8px_18px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.5),inset_0_-2px_3px_rgba(0,0,0,0.25)]
        transition-all duration-300 ease-cinematic
        hover:-translate-y-1 hover:shadow-[0_14px_26px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.6),inset_0_-2px_3px_rgba(0,0,0,0.3)]"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7">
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
    </a>
  );
}
