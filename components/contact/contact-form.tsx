"use client";

import { AnimatePresence, motion } from "motion/react";
import { LoaderCircle, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

const CONTACT_API = "/api/contact";
const WHATSAPP_NUMBER = "573138240358";

export type ContactChannel = "email" | "whatsapp";

type Status = "idle" | "sending" | "success" | "error";

const inputClass =
  "focus-ring w-full rounded-xl border border-foreground/8 bg-background px-3.5 py-2.5 text-sm tracking-tight text-foreground placeholder:text-foreground/40 transition-colors focus:border-foreground/20";

/* ------------------------------------------------------------------ */
/*  Channel Switch                                                     */
/* ------------------------------------------------------------------ */

interface ChannelSwitchProps {
  channel: ContactChannel;
  onChange: (channel: ContactChannel) => void;
}

function ChannelSwitch({ channel, onChange }: ChannelSwitchProps): ReactNode {
  return (
    <div className="relative inline-flex w-full max-w-xs rounded-xl border border-foreground/8 bg-foreground/5 p-1">
      {/* Sliding pill */}
      <motion.div
        className="absolute top-1 bottom-1 rounded-[10px] bg-foreground shadow-sm"
        initial={false}
        animate={{
          left: channel === "email" ? "4px" : "calc(50% + 4px)",
        }}
        transition={{ type: "spring", stiffness: 400, damping: 32 }}
        style={{
          width: "calc(50% - 8px)",
          height: "calc(100% - 8px)",
        }}
      />

      <button
        type="button"
        onClick={() => onChange("email")}
        className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[10px] px-4 py-2.5 text-sm font-medium transition-colors ${
          channel === "email"
            ? "text-background"
            : "text-foreground/60 hover:text-foreground/80"
        }`}
      >
        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Correo</span>
      </button>

      <button
        type="button"
        onClick={() => onChange("whatsapp")}
        className={`relative z-10 flex flex-1 cursor-pointer items-center justify-center rounded-[10px] translate-x-2 px-4 gap-2 py-2.5 text-sm font-medium transition-colors ${
          channel === "whatsapp"
            ? "text-background"
            : "text-foreground/60 hover:text-foreground/80"
        }`}
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>WhatsApp</span>
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Contact Form                                                       */
/* ------------------------------------------------------------------ */

interface ContactFormProps {
  channel: ContactChannel;
}

export function ContactForm({ channel }: ContactFormProps): ReactNode {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    if (status === "sending") return;

    if (channel === "whatsapp") {
      const text = `Hola, soy ${name}. ${message}\n\n¡Llegué a ti a través de tu portafolio! 🚀`;
      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("success");
      window.setTimeout(() => setStatus("idle"), 3000);
      return;
    }

    setStatus("sending");
    try {
      const messageWithSource = `${message}\n\n¡Llegué a ti a través de tu portafolio! 🚀`;
      const res = await fetch(CONTACT_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: messageWithSource }),
      });
      if (!res.ok) throw new Error("Contact request failed");
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <motion.div
          className={`flex flex-col gap-1.5 ${channel === "whatsapp" ? "sm:col-span-2" : ""}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <label
            htmlFor="contact-name"
            className="text-[13px] font-medium tracking-tight text-foreground/70"
          >
            Nombre
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className={inputClass}
          />
        </motion.div>
        
        <AnimatePresence mode="popLayout">
          {channel === "email" && (
            <motion.div
              className="flex flex-col gap-1.5"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <label
                htmlFor="contact-email"
                className="text-[13px] font-medium tracking-tight text-foreground/70"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className={inputClass}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="flex flex-col gap-1.5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <label
          htmlFor="contact-message"
          className="text-[13px] font-medium tracking-tight text-foreground/70"
        >
          Mensaje
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Cuéntame sobre tu proyecto u oportunidad…"
          className={`${inputClass} resize-none`}
        />
      </motion.div>

      <motion.div
        className="flex flex-col gap-2.5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        <button
          type="submit"
          disabled={status === "sending"}
          className="focus-ring group relative inline-flex h-11 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl bg-accent px-5 text-sm font-medium text-white transition-all disabled:cursor-not-allowed disabled:opacity-60 hover:shadow-lg hover:shadow-accent/20"
        >
          <AnimatePresence mode="wait">
            {status === "sending" ? (
              <motion.span
                key="sending"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2"
              >
                <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                Enviando…
              </motion.span>
            ) : channel === "email" ? (
              <motion.span
                key="email"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2"
              >
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                Enviar por correo
              </motion.span>
            ) : (
              <motion.span
                key="whatsapp"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center gap-2"
              >
                <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
                Enviar por WhatsApp
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <AnimatePresence>
          {status === "success" ? (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[14px] tracking-tight text-foreground"
            >
              {channel === "whatsapp"
                ? "¡Abriendo WhatsApp! Revisa la pestaña nueva."
                : "¡Mensaje enviado! Te responderé pronto."}
            </motion.p>
          ) : null}
        </AnimatePresence>

        <AnimatePresence>
          {status === "error" ? (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[14px] tracking-tight text-foreground/70"
            >
              No se pudo enviar el mensaje. Verifica tu conexión o vuelve a
              intentarlo.
            </motion.p>
          ) : null}
        </AnimatePresence>
      </motion.div>
    </form>
  );
}

export { ChannelSwitch };
