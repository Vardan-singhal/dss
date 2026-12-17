import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { insightTopics } from "@/lib/insights";
import styles from "./BlogSection.module.css";
import pillStyles from "./HomeSectionPill.module.css";

export function BlogSection({ archive = false }: { archive?: boolean }) {
  const Heading = archive ? "h1" : "h2";
  const ArticleHeading = archive ? "h2" : "h3";

  return (
    <section id="blogs" aria-labelledby="blogs-title" className={styles.section} data-archive={archive}>
      <svg className={styles.wave} viewBox="0 0 1774 210" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1145C1028 20 937 69 878 81C747 111 684 64 513 28C362-3 183-11 0 20Z" fill="#ffffff" opacity=".33" />
        <path d="M161 0H1145C1028 20 937 69 878 81C747 111 684 64 513 28C406 5 289-5 161 0Z" fill="#a7d9fb" opacity=".22" />
      </svg>
      <div className={styles.layout}>
        <header className={styles.heading}>
          <div>
            <p className={pillStyles.pill}>Insights &amp; Blogs</p>
            <Heading id="blogs-title">Knowledge &amp; Insights</Heading>
            <p className={styles.intro}>Technical guides, manufacturing insights and product updates from our experts.</p>
          </div>
          {!archive && (
            <Link href="/insights" className={styles.archiveLink}>
              View All Articles <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </header>

        <ul className={styles.cards} aria-label="Insights and blogs">
          {insightTopics.map(({ slug, category, tag, title, excerpt, image, imageAlt, href, linkLabel, Icon }) => (
            <li key={slug}>
              <article className={styles.card}>
                <div className={styles.visual} data-category={category}>
                  <div className={styles.image}>
                    <Image src={image} alt={imageAlt} fill sizes="(max-width: 699px) 88vw, 31vw" />
                  </div>
                  <span className={styles.category}>
                    <Icon aria-hidden="true" />
                    {category}
                  </span>
                </div>
                <div className={styles.content}>
                  <p className={styles.tag}>{tag}</p>
                  <ArticleHeading>{title}</ArticleHeading>
                  <p className={styles.excerpt}>{excerpt}</p>
                  <Link href={href} className={styles.articleLink}>
                    {linkLabel} <ArrowRight aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
