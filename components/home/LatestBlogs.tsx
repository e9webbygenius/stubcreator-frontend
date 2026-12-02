
import styles from "./LatestBlogs.module.css";

type WordPressPost = {
  id: number;
  date: string;
  slug: string;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
    }>;
    "wp:term"?: Array<
      Array<{
        name: string;
      }>
    >;
  };
};

async function getLatestPosts(): Promise<WordPressPost[]> {
  try {
    const response = await fetch(
      "https://stubcreator.com/wp-json/wp/v2/posts?per_page=3&_embed",
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      console.error("WordPress posts API error:", response.status);
      return [];
    }

    return await response.json();
  } catch (error) {
    console.error("Unable to fetch WordPress posts:", error);
    return [];
  }
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim();
}

export default async function LatestBlogs() {
  const posts = await getLatestPosts();

  if (posts.length === 0) {
    return null;
  }

  return (
    <section className={styles.blogSection}>
      <div className={styles.container}>

        {/* Section Heading */}
        <div className={styles.sectionHeader}>
          <div className={styles.eyebrow}>
            <span className={styles.dot}></span>
            FROM OUR BLOG
          </div>

          <h2 className={styles.heading}>
            Latest Insights &amp;
            <span> Payroll Tips</span>
          </h2>

          <p className={styles.subtitle}>
            Explore helpful guides, payroll tips, and useful information
            to make paystub creation easier.
          </p>
        </div>

        {/* Blog Cards */}
        <div className={styles.blogGrid}>
          {posts.map((post) => {
            const image =
              post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

            const category =
              post._embedded?.["wp:term"]?.[0]?.[0]?.name ||
              "Payroll Tips";

            return (
              <article className={styles.blogCard} key={post.id}>
                <a
                  href={post.link}
                  className={styles.imageLink}
                  aria-label={`Read ${stripHtml(post.title.rendered)}`}
                >
                  {image ? (
                    <img
                      src={image}
                      alt={
                        post._embedded?.["wp:featuredmedia"]?.[0]
                          ?.alt_text ||
                        stripHtml(post.title.rendered)
                      }
                      className={styles.blogImage}
                      loading="lazy"
                    />
                  ) : (
                    <div className={styles.imagePlaceholder}>
                      <span>StubCreator</span>
                    </div>
                  )}

                  <span className={styles.category}>{category}</span>
                </a>

                <div className={styles.blogContent}>
                  <div className={styles.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </div>

                  <h3 className={styles.blogTitle}>
                    <a href={post.link}>
                      {stripHtml(post.title.rendered)}
                    </a>
                  </h3>

                  <p className={styles.excerpt}>
                    {stripHtml(post.excerpt.rendered).slice(0, 145)}
                    {stripHtml(post.excerpt.rendered).length > 145
                      ? "..."
                      : ""}
                  </p>

                  <a href={post.link} className={styles.readMore}>
                    Read Article <span>→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All */}
        <div className={styles.blogFooter}>
          <a
            href="https://stubcreator.com/blog/"
            className={styles.viewAllButton}
          >
            View All Articles <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}
