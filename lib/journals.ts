// NeernMom keepsake journals. Used by the home page and /journals.
// To add a cover: put the image in /public and set `cover` (e.g. "/journal-mom-cover.jpg").
// A journal with an empty `url` is hidden until its Amazon link is added.
export type Journal = {
  id: string;
  title: string;
  forWho: string;
  blurb: string;
  url: string;
  cover?: string;
};

export const JOURNALS: Journal[] = [
  {
    id: "dad",
    title: "The Moments That Made Me Dad",
    forWho: "A gift for a new dad",
    blurb: "A 120-page guided keepsake journal for the first-year moments you never want to forget.",
    url: "https://www.amazon.com/dp/B0HKZFCG91",
    cover: "/journal-cover.jpg",
  },
  {
    id: "mom",
    title: "The Moments That Made Me Mom",
    forWho: "A gift for a new mom",
    blurb: "A guided keepsake journal for a mom's first-year moments, with prompts that make it easy to start.",
    url: "https://www.amazon.com/dp/B0HPCVD8ZX",
  },
  {
    id: "pregnancy",
    title: "The Moments Before You",
    forWho: "A gift for an expecting mom",
    blurb: "A 120-page guided journal for the months before baby arrives.",
    url: "", // add the Amazon link to show this book
  },
];

export const LIVE_JOURNALS = JOURNALS.filter((j) => j.url);
