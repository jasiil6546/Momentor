// This is the bridge between Next.js and WordPress
export const WP = 'http://api.momentor.in/wp-json/wp/v2';

// Fetch blog posts FROM WordPress
export async function getPosts() {
  const res = await fetch(`${WP}/posts?_embed`);
  return res.json();
  // Returns data stored in WordPress database
}

// Fetch single page FROM WordPress  
export async function getPage(slug) {
  const res = await fetch(`${WP}/pages?slug=${slug}`);
  const data = await res.json();
  return data[0];
}
