export async function generateStaticParams() {
  const WP_BASE_URL = "http://api.momentor.in/wp-json/wp/v2";
  try {
    const res = await fetch(`${WP_BASE_URL}/journalism?_embed&per_page=100`);
    const posts = await res.json();
    if (!Array.isArray(posts)) return [];
    return posts.map((post) => ({
      slug: post.slug,
    }));
  } catch (err) {
    console.error("Failed to generate static params for journalism articles", err);
    // If the API is unreachable during build (like api.momentor.in right now), 
    // we must return at least one dummy object so Next.js doesn't crash the export.
    return [{ slug: 'coming-soon' }];
  }
}

export default function ArticleLayout({ children }) {
  return children;
}
