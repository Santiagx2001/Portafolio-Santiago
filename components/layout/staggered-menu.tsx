"use client";

import { gsap } from "gsap";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import "./staggered-menu.css";

type MenuItem = {
  label: string;
  href: string;
};

type SocialItem = {
  label: string;
  href: string;
  icon: ReactNode;
};

type StaggeredMenuProps = {
  items: readonly MenuItem[];
  socialItems: readonly SocialItem[];
  socialsTitle?: string;
  panelFooter?: ReactNode;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
};

const PRE_LAYER_COLORS: readonly string[] = [
  "color-mix(in srgb, var(--background) 88%, var(--foreground))",
  "color-mix(in srgb, var(--background) 76%, var(--foreground))",
  "var(--muted)",
];

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function useIsMounted(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function StaggeredMenu({
  items,
  socialItems,
  socialsTitle = "Redes",
  panelFooter,
  onMenuOpen,
  onMenuClose,
}: StaggeredMenuProps): ReactNode {
  const [open, setOpen] = useState(false);
  const mounted = useIsMounted();

  const openRef = useRef(false);
  const busyRef = useRef(false);
  const panelRef = useRef<HTMLElement>(null);
  const preLayersRef = useRef<HTMLDivElement>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);
  const plusHRef = useRef<HTMLSpanElement>(null);
  const plusVRef = useRef<HTMLSpanElement>(null);
  const iconRef = useRef<HTMLSpanElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Tween | null>(null);

  useLayoutEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;
      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      if (!panel || !plusH || !plusV || !icon) return;
      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(
          preContainer.querySelectorAll<HTMLElement>(".sm-prelayer")
        );
      }
      preLayerElsRef.current = preLayers;
      gsap.set([panel, ...preLayers], { xPercent: 100, opacity: 1 });
      if (preContainer) gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      gsap.set(plusH, { transformOrigin: "50% 50%", rotate: 0 });
      gsap.set(plusV, { transformOrigin: "50% 50%", rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: "50% 50%" });
    });
    return () => ctx.revert();
  }, [mounted]);

  const buildOpenTimeline = useCallback((): gsap.core.Timeline | null => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;
    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    const itemEls = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel")
    );
    const numberEls = Array.from(
      panel.querySelectorAll<HTMLElement>(
        ".sm-panel-list[data-numbering] .sm-panel-item"
      )
    );
    const socialTitle = panel.querySelector<HTMLElement>(".sm-socials-title");
    const socialLinks = Array.from(
      panel.querySelectorAll<HTMLElement>(".sm-socials-link")
    );
    const footerEl = panel.querySelector<HTMLElement>(".sm-panel-footer");
    if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
    if (numberEls.length)
      gsap.set(numberEls, { "--sm-num-opacity": 0 } as gsap.TweenVars);
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });
    if (footerEl) gsap.set(footerEl, { y: 20, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layers.forEach((layer, i) => {
      tl.fromTo(
        layer,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.5, ease: "power4.out" },
        i * 0.07
      );
    });

    const lastTime = layers.length ? (layers.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layers.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: 100 },
      { xPercent: 0, duration: panelDuration, ease: "power4.out" },
      panelInsertTime
    );

    if (itemEls.length) {
      const itemsStart = panelInsertTime + panelDuration * 0.15;
      tl.to(
        itemEls,
        {
          yPercent: 0,
          rotate: 0,
          duration: 1,
          ease: "power4.out",
          stagger: { each: 0.1, from: "start" },
        },
        itemsStart
      );
      if (numberEls.length) {
        tl.to(
          numberEls,
          {
            duration: 0.6,
            ease: "power2.out",
            "--sm-num-opacity": 1,
            stagger: { each: 0.08, from: "start" },
          } as gsap.TweenVars,
          itemsStart + 0.1
        );
      }
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;
      if (socialTitle)
        tl.to(
          socialTitle,
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          socialsStart
        );
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            stagger: { each: 0.08, from: "start" },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: "opacity" });
            },
          },
          socialsStart + 0.04
        );
      }
    }

    if (footerEl) {
      tl.to(
        footerEl,
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(footerEl, { clearProps: "opacity" });
          },
        },
        panelInsertTime + panelDuration * 0.4 + 0.3
      );
    }

    openTlRef.current = tl;
    return tl;
  }, []);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const panel = panelRef.current;
    if (prefersReducedMotion()) {
      if (panel) {
        const layers = preLayerElsRef.current;
        const itemEls = panel.querySelectorAll<HTMLElement>(
          ".sm-panel-itemLabel"
        );
        const numberEls = panel.querySelectorAll<HTMLElement>(
          ".sm-panel-list[data-numbering] .sm-panel-item"
        );
        const socialTitle = panel.querySelector<HTMLElement>(
          ".sm-socials-title"
        );
        const socialLinks = panel.querySelectorAll<HTMLElement>(
          ".sm-socials-link"
        );
        const footerEl = panel.querySelector<HTMLElement>(".sm-panel-footer");
        gsap.set([panel, ...layers], { xPercent: 0, opacity: 1 });
        gsap.set(itemEls, { yPercent: 0, rotate: 0 });
        gsap.set(numberEls, { "--sm-num-opacity": 1 } as gsap.TweenVars);
        if (socialTitle) gsap.set(socialTitle, { opacity: 1 });
        gsap.set(socialLinks, { y: 0, opacity: 1 });
        if (footerEl) gsap.set(footerEl, { y: 0, opacity: 1 });
      }
      busyRef.current = false;
      return;
    }
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback("onComplete", () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;
    if (prefersReducedMotion()) {
      gsap.set([...layers, panel], { xPercent: 100, opacity: 0 });
      busyRef.current = false;
      return;
    }
    closeTweenRef.current?.kill();
    closeTweenRef.current = gsap.to(
      [...layers, panel],
      {
        xPercent: 100,
        duration: 0.32,
        ease: "power3.in",
        overwrite: "auto",
        onComplete: () => {
          const itemEls = Array.from(
            panel.querySelectorAll<HTMLElement>(".sm-panel-itemLabel")
          );
          if (itemEls.length) gsap.set(itemEls, { yPercent: 140, rotate: 10 });
          const numberEls = Array.from(
            panel.querySelectorAll<HTMLElement>(
              ".sm-panel-list[data-numbering] .sm-panel-item"
            )
          );
          if (numberEls.length)
            gsap.set(numberEls, { "--sm-num-opacity": 0 } as gsap.TweenVars);
          const socialTitle = panel.querySelector<HTMLElement>(
            ".sm-socials-title"
          );
          const socialLinks = Array.from(
            panel.querySelectorAll<HTMLElement>(".sm-socials-link")
          );
          const footerEl = panel.querySelector<HTMLElement>(".sm-panel-footer");
          if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
          if (socialLinks.length)
            gsap.set(socialLinks, { y: 25, opacity: 0 });
          if (footerEl) gsap.set(footerEl, { y: 20, opacity: 0 });
          busyRef.current = false;
        },
      }
    );
  }, []);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    if (!icon) return;
    spinTweenRef.current?.kill();
    if (prefersReducedMotion()) {
      gsap.set(icon, { rotate: opening ? 225 : 0 });
      return;
    }
    if (opening) {
      spinTweenRef.current = gsap.to(icon, {
        rotate: 225,
        duration: 0.8,
        ease: "power4.out",
        overwrite: "auto",
      });
    } else {
      spinTweenRef.current = gsap.to(icon, {
        rotate: 0,
        duration: 0.35,
        ease: "power3.inOut",
        overwrite: "auto",
      });
    }
  }, []);

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);
    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }
    animateIcon(target);
  }, [playOpen, playClose, animateIcon, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
    }
  }, [playClose, animateIcon, onMenuClose]);

  const handleOverlayMouseDown = useCallback(
    (event: React.MouseEvent<HTMLDivElement>): void => {
      const target = event.target as HTMLElement;
      if (target.closest(".sm-panel-inner")) return;
      closeMenu();
    },
    [closeMenu]
  );

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event: MouseEvent): void => {
      const target = event.target as Node | null;
      if (
        panelRef.current &&
        target &&
        !panelRef.current.contains(target) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(target)
      ) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, closeMenu]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);
  return (
    <>
      <button
        ref={toggleBtnRef}
        type="button"
        aria-label={open ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={open}
        aria-controls="staggered-menu-panel"
        onClick={toggleMenu}
        className="sm-toggle md:hidden"
      >
        <span className="sm-toggle-textWrap" aria-hidden="true">
          Menú
        </span>
        <span ref={iconRef} className="sm-icon" aria-hidden="true">
          <span ref={plusHRef} className="sm-icon-line" />
          <span ref={plusVRef} className="sm-icon-line sm-icon-line-v" />
        </span>
      </button>
      {mounted
        ? createPortal(
            <div
              className="staggered-menu-overlay"
              onMouseDown={handleOverlayMouseDown}
            >
              <div
                ref={preLayersRef}
                className="sm-prelayers"
                aria-hidden="true"
              >
                {PRE_LAYER_COLORS.map((color, index) => (
                  <div
                    key={index}
                    className="sm-prelayer"
                    style={{ background: color }}
                  />
                ))}
              </div>
              <aside
                id="staggered-menu-panel"
                ref={panelRef}
                className="staggered-menu-panel"
                aria-label="Menú de navegación"
                aria-hidden={!open}
                inert={!open ? true : undefined}
              >
                <div className="sm-panel-inner">
                  <ul
                    className="sm-panel-list"
                    role="list"
                    data-numbering=""
                  >
                    {items.map((item, idx) => (
                      <li className="sm-panel-itemWrap" key={item.href + idx}>
                        <Link
                          href={item.href}
                          className="sm-panel-item"
                          onClick={closeMenu}
                          data-index={idx + 1}
                        >
                          <span className="sm-panel-itemLabel">{item.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {socialItems.length > 0 ? (
                    <div className="sm-socials" aria-label="Redes sociales">
                      <h3 className="sm-socials-title">{socialsTitle}</h3>
                      <ul className="sm-socials-list" role="list">
                        {socialItems.map((social, i) => (
                          <li key={social.label + i} className="sm-socials-item">
                            <a
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="sm-socials-link"
                            >
                              {social.icon}
                              <span className="sr-only">{social.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {panelFooter ? (
                    <div className="sm-panel-footer">{panelFooter}</div>
                  ) : null}
                </div>
              </aside>
            </div>,
            document.body
          )
        : null}
    </>
  );
}