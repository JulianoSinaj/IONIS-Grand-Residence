import { ArrowUpRight } from "lucide-react";
import type { ContactChannel } from "@/src/lib/site-config";

/** Email, phone, WhatsApp, Instagram on hairline rows. A detail not set yet is shown, not linked. */
export function ContactChannels({ channels }: { channels: ContactChannel[] }) {
  return (
    <ul className="channels">
      {channels.map((channel) => {
        const body = (
          <>
            <span className="channel-label">{channel.label}</span>
            <span className="channel-value">{channel.value}</span>
            {channel.href ? (
              <ArrowUpRight className="channel-arrow" size={18} strokeWidth={1.5} aria-hidden />
            ) : null}
            <span className="channel-fill" aria-hidden="true" />
          </>
        );
        return (
          <li key={channel.label}>
            {channel.href ? (
              <a
                className="channel"
                href={channel.href}
                {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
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
