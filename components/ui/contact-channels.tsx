import { ArrowUpRight, Camera, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import type { ContactChannel } from "@/src/lib/site-config";

const ICONS: Record<ContactChannel["kind"], LucideIcon> = {
  email: Mail,
  phone: Phone,
  whatsapp: MessageCircle,
  instagram: Camera,
};

/** Email, phone, WhatsApp, Instagram side by side; gold rises behind the one in hand. A detail not set yet is shown, not linked. */
export function ContactChannels({ channels }: { channels: ContactChannel[] }) {
  return (
    <ul className="channels">
      {channels.map((channel) => {
        const Icon = ICONS[channel.kind];
        const body = (
          <>
            <span className="channel-fill" aria-hidden="true" />
            <Icon className="channel-icon" size={22} strokeWidth={1.25} aria-hidden />
            <span className="channel-label">{channel.label}</span>
            <span className="channel-value">{channel.value}</span>
            {channel.href ? (
              <ArrowUpRight className="channel-arrow" size={18} strokeWidth={1.5} aria-hidden />
            ) : null}
          </>
        );
        return (
          <li key={channel.kind}>
            {channel.href ? (
              <a
                className="channel"
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {body}
              </a>
            ) : (
              <div className="channel" data-soon="">
                {body}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
