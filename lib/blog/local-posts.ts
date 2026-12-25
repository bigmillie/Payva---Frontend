import type { BlogCategory, BlogPost } from "@/lib/zoho-desk/types";
import { slugify } from "@/lib/zoho-desk/seo";
import christmasAwayFromHome from "@/content/blog/christmas-away-from-home";

// Articles published straight from the website instead of Zoho Desk.
// They appear on /blog alongside Zoho articles, sorted by date. If a Zoho
// article has the same slug, the website version wins.
//
// To add one: put the HTML in content/blog/<name>.ts, photos in
// public/blog/<name>/, and add an entry below.

const GENERAL: BlogCategory = { id: "general", title: "General", slug: "general" };

export const LOCAL_POSTS: BlogPost[] = [
  {
    _id: "local-christmas-away-from-home",
    source: "local",
    slug: "christmas-away-from-home-14-ways-to-make-the-holidays-yours-in-canada-and-the-uk",
    title:
      "Christmas Away From Home? 14 Ways to Make the Holidays Yours in Canada and the UK",
    excerpt:
      "Spending Christmas away from home? 14 ways to enjoy the holidays in Canada and the UK, from the Northern Lights to festive markets.",
    publishedAt: "2026-12-25T13:04:41.000Z",
    updatedAt: "2026-12-25T13:04:41.000Z",
    author: { name: "The Payva Team" },
    categories: [GENERAL],
    coverImageUrl: "/blog/christmas-away-from-home/01.jpg",
    bodyHtml: christmasAwayFromHome,
  },
];

export function localPostDate(post: BlogPost) {
  return new Date(post.updatedAt || post.publishedAt || 0).getTime();
}

export function localPostMatches(
  post: BlogPost,
  options: { category?: string; search?: string } = {},
) {
  const category = slugify(options.category);
  if (category && !post.categories?.some((c) => c.slug === category)) return false;

  const search = options.search?.trim().toLowerCase();
  if (search) {
    const haystack = `${post.title} ${post.excerpt || ""}`.toLowerCase();
    if (!haystack.includes(search)) return false;
  }

  return true;
}

export function toCard(post: BlogPost) {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { bodyHtml, tags, faqs, sourceUrl, ...card } = post;
  return card;
}
