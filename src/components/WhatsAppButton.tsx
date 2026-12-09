import { whatsappLink } from "@/content/site";
import { ChatIcon } from "./icons";

/** Floating chat button shown on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-30 flex size-[52px] items-center justify-center rounded-full bg-whatsapp text-white shadow-lg transition hover:brightness-110 md:bottom-7 md:right-7 md:size-[60px]"
    >
      <ChatIcon className="size-6 md:size-7" />
    </a>
  );
}
