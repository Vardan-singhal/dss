"use client";

import { CircleSlash, Diamond, Grid2X2, Layers, Slash, Waves } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef } from "react";
import styles from "./ClienteleSection.module.css";

type ClientLogo = {
  label: string;
  symbol: typeof Diamond;
  src?: string;
};

// Add approved local logo paths and replace the sector labels with the corresponding client names.
const clients: ClientLogo[] = [
  { label: "Highways", symbol: Diamond },
  { label: "Industrial", symbol: Waves },
  { label: "Municipal", symbol: Slash },
  { label: "Logistics", symbol: Grid2X2 },
  { label: "Infrastructure", symbol: CircleSlash },
  { label: "Commercial", symbol: Layers },
];

const SPEED = 40;
const VELOCITY_EASING = 12;
const VELOCITY_EPSILON = 0.15;
const TRANSITION_DISTANCE = 65;
// Two groups remain available after wrapping, even on the widest rail.
const LOGO_GROUPS = [0, 1, 2];

type LogoPosition = { element: HTMLElement; center: number; transferring: boolean };

function resetTransfer(logo: LogoPosition) {
  if (!logo.transferring) return;
  logo.element.style.opacity = "";
  logo.element.style.transform = "";
  logo.element.style.willChange = "";
  logo.transferring = false;
}

function transferAtPortal(logo: LogoPosition, offset: number, portalCenter: number, portalHalfWidth: number) {
  const distance = Math.abs(logo.center - offset - portalCenter);
  const progress = Math.max(0, Math.min(1, (distance - portalHalfWidth) / TRANSITION_DISTANCE));
  if (progress === 1) {
    resetTransfer(logo);
    return;
  }

  const eased = progress * progress * (3 - 2 * progress);
  if (!logo.transferring) logo.element.style.willChange = "transform, opacity";
  logo.element.style.opacity = String(eased);
  logo.element.style.transform = `scale(${0.08 + 0.92 * eased}, ${0.7 + 0.3 * eased})`;
  logo.transferring = true;
}

function connectRail(rail: HTMLElement, portal: HTMLElement) {
  const track = rail.querySelector<HTMLElement>("[data-track]")!;
  const aperture = rail.querySelector<HTMLElement>("[data-aperture]")!;
  const groups = Array.from(track.querySelectorAll<HTMLElement>("[data-logo-group]"));
  const direction = rail.dataset.direction === "right" ? 1 : -1;
  const hover = window.matchMedia("(hover: hover)");
  let logos: LogoPosition[] = [];
  let span = 0;
  let offset = 0;
  let portalCenter = 0;
  let portalHalfWidth = 0;
  let speed = SPEED;
  let hovered = rail.matches(":hover");

  function enter() {
    hovered = true;
  }

  function leave() {
    hovered = false;
  }

  rail.addEventListener("mouseenter", enter);
  rail.addEventListener("mouseleave", leave);

  function paint() {
    track.style.transform = `translate3d(${-offset}px, 0, 0)`;
    logos.forEach((logo) => transferAtPortal(logo, offset, portalCenter, portalHalfWidth));
  }

  function measure() {
    logos.forEach(resetTransfer);
    span = groups[0].getBoundingClientRect().width;
    if (span) offset %= span;
    const gateway = portal.getBoundingClientRect();
    portalHalfWidth = gateway.width / 2;
    portalCenter = gateway.left + portalHalfWidth - aperture.getBoundingClientRect().left;
    const trackLeft = track.getBoundingClientRect().left;
    logos = groups.flatMap((group) => Array.from(group.querySelectorAll<HTMLElement>("[data-logo]"), (element) => {
      const bounds = element.getBoundingClientRect();
      return { element, center: bounds.left + bounds.width / 2 - trackLeft, transferring: false };
    }));
    paint();
  }

  function advance(seconds: number) {
    if (!span) return;
    const paused = rail.matches(":focus-within") || (hover.matches && hovered);
    const target = paused ? 0 : SPEED;
    const previousSpeed = speed;
    speed += (target - speed) * (1 - Math.exp(-seconds * VELOCITY_EASING));
    if (Math.abs(target - speed) < VELOCITY_EPSILON) speed = target;
    if (!speed && !previousSpeed) return;
    offset = (offset - direction * ((previousSpeed + speed) / 2) * seconds + span) % span;
    paint();
  }

  function reset() {
    track.style.transform = "";
    logos.forEach(resetTransfer);
  }

  function dispose() {
    rail.removeEventListener("mouseenter", enter);
    rail.removeEventListener("mouseleave", leave);
    reset();
  }

  return { measure, advance, reset, dispose };
}

export function ClienteleRails() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const portal = portalRef.current;
    if (!scene || !portal) return;

    const rows = Array.from(scene.querySelectorAll<HTMLElement>("[data-direction]"));
    const rails = rows.map((row) => connectRail(row, portal));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let lastTime: number | undefined;
    let frame = 0;

    function tick(now: number) {
      const seconds = lastTime === undefined ? 0 : Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      rails.forEach((rail) => rail.advance(seconds));
      frame = requestAnimationFrame(tick);
    }

    function sync() {
      cancelAnimationFrame(frame);
      lastTime = undefined;
      if (motion.matches) {
        rails.forEach((rail) => rail.reset());
      } else if (visible && !document.hidden) {
        rows.forEach((row) => { row.scrollLeft = 0; });
        rails.forEach((rail) => rail.measure());
        frame = requestAnimationFrame(tick);
      }
    }

    const resize = new ResizeObserver(() => {
      if (visible && !motion.matches) rails.forEach((rail) => rail.measure());
    });
    resize.observe(scene);
    resize.observe(portal);
    rows.forEach((row) => resize.observe(row));
    scene.querySelectorAll("[data-logo]").forEach((logo) => resize.observe(logo));

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    intersection.observe(scene);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      rails.forEach((rail) => rail.dispose());
    };
  }, []);

  const hasPlaceholders = clients.some((client) => !client.src);

  return (
    <figure className={styles.figure}>
      <div className={styles.scene} ref={sceneRef}>
        <LogoRail direction="right" entries={clients} />
        <LogoRail direction="left" entries={[...clients.slice(2), ...clients.slice(0, 2)]} />
        <div className={styles.portal} ref={portalRef} aria-hidden="true">
          <Image src="/images/clientele/gateway.svg" alt="" fill sizes="90px" />
        </div>
      </div>
      {hasPlaceholders && <figcaption className={styles.caption}>Illustrative client logos</figcaption>}
    </figure>
  );
}

function LogoRail({ direction, entries }: { direction: "right" | "left"; entries: ClientLogo[] }) {
  return (
    <div className={styles.rail} data-direction={direction} tabIndex={0} role="region" aria-label={direction === "right" ? "First client logo row" : "Second client logo row"}>
      <div className={styles.aperture} data-aperture>
        <div className={styles.track} data-track>
          {LOGO_GROUPS.map((group) => (
            <ul key={group} className={styles.logoGroup} data-logo-group role="list" aria-hidden={group > 0 || undefined}>
              {entries.map(({ label, symbol: Symbol, src }, index) => (
                <li className={styles.slot} key={label} data-center-gap={index === Math.ceil(entries.length / 2) || undefined}>
                  <div className={styles.mark} data-logo>
                    <div className={styles.artwork}>
                      {src ? (
                        <Image className={styles.logoImage} src={src} alt={label} width={150} height={48} />
                      ) : (
                        <>
                          <Symbol size={30} strokeWidth={2.7} aria-hidden="true" />
                          <span>{label}</span>
                        </>
                      )}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
