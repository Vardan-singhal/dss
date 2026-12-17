import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cog, Factory, Layers, Lightbulb, MapPin } from "lucide-react";
import { categories, categoryHref } from "@/lib/products";
import s from "./AboutIntro.module.css";
import pillStyles from "./HomeSectionPill.module.css";

const order = ["led-flood-lights", "solar-street-lights", "highbay-lights", "led-street-lights", "cob-track-lights"];
const products = [...categories].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export function AboutIntro() {
  return (
    <section className={s.section} aria-labelledby="about-title">
      <div className={s.inner}>
        <div className={s.intro}>
          <p className={pillStyles.pill}>About us</p>
          <h2 id="about-title">Darshan Singh<br />Auto <span>Pvt. Ltd.</span></h2>
          <p>We manufacture LED lighting fixtures and pressure die-casting components in Rai, Sonipat. From die casting and CNC machining to finishing and inspection, our integrated capabilities support industrial and infrastructure requirements.</p>
        </div>
        <div className={s.visual}>
          <div className={s.photo}><div className={s.photoSurface}><Image src="/new%20images/Highbay-light-fixtures-poster.webp" alt="Lighting inside an industrial warehouse" fill sizes="60vw" /></div></div>
          <div className={s.facts}>
            <div><Lightbulb /><p>Specialising in<strong>LED fixtures</strong></p></div>
            <div><MapPin /><p>Based in<strong>Rai, Sonipat</strong></p></div>
          </div>
        </div>
        <aside className={s.expertise}>
          <p>In-house expertise</p>
          <div><Factory /><section><h3>Engineering &amp; manufacturing</h3><small>Die casting &amp; precision machining</small></section></div>
          <div><Cog /><h3>Finishing &amp; inspection</h3></div>
        </aside>
        <div className={s.range}>
          <header><Layers /><h3>Our Product Range</h3><p>LED lighting solutions for industrial &amp; infrastructure needs.</p></header>
          <div className={s.viewport}>
            <div className={s.track}>
              {[false, true].map(duplicate => (
                <div key={String(duplicate)} className={s.cards} aria-hidden={duplicate || undefined}>
                  {products.map(item => (
                    <Link key={item.slug} href={categoryHref(item.slug)} className={s.card} tabIndex={duplicate ? -1 : undefined}>
                      <div><Image src={item.image} alt={duplicate ? "" : item.imageAlt} fill sizes="(max-width: 600px) 35vw, 10vw" /></div>
                      <section><h4>{item.name}</h4><p>{item.tagline}</p></section>
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={s.actions}><Link href="/about">More about us <ArrowUpRight size={16} /></Link><Link href="/contact#business-enquiry">Request a quote</Link></div>
      </div>
    </section>
  );
}
