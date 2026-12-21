// Blog posts for /blog. To add a post, copy one of the objects below, give it
// a new unique `slug` (used in the URL: /blog/<slug>), and put the newest post
// first. Each entry in `body` is one block: a paragraph, a subheading
// ({ heading: "..." }) or a bullet list ({ list: [...] }).

export type BlogBlock = string | { heading: string } | { list: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // YYYY-MM-DD
  readMinutes: number;
  image: string;
  imageAlt: string;
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-your-iv-drip",
    title: "How to choose the right IV drip for how you feel today",
    excerpt:
      "Nine signature blends, one simple question: what do you want to walk out feeling? Here's how our menu is organized around your goal.",
    category: "Drip Guide",
    date: "2026-12-21",
    readMinutes: 4,
    image: "/media/client-moments/two-women-lounge.jpeg",
    imageAlt: "Two DC Drip clients relaxing in the IV lounge",
    body: [
      "Our menu has nine signature drips, and the most common question we hear at the front desk is, \"Which one is for me?\" The answer starts with your goal, not the ingredient list.",
      { heading: "Start with how you want to feel" },
      "Every DC Drip blend is grouped by the reason guests come in. Pick the one that sounds most like your week:",
      {
        list: [
          "Run down or heading into a busy season: Immune Boost (Defense).",
          "Foggy or facing a big deadline: Brain Boost (Focus).",
          "Thinking long-term about how you age: Longevity (Anti-Age).",
          "Rough morning after a late night: Hangover Rescue (Recovery).",
          "Training hard or recovering from a race: The Athlete (Performance).",
          "Wound up and sleeping badly: Stress & Sleep (Calm).",
          "Digestion feels off: Gut Health (Reset).",
          "Want to brighten and refresh: Detox (Cleanse).",
          "Expecting or postpartum: Mama Glow (Pre & Post).",
        ],
      },
      { heading: "Not sure? Ask us" },
      "You don't have to figure it out alone. Before any drip, our clinical team reviews your health history and talks through what you're hoping for, then recommends the protocol that fits. If two goals overlap, they'll tell you which to start with.",
      { heading: "Book or text the concierge" },
      "Book online and note your goal, or text our WhatsApp concierge and a real person will help you choose before you arrive.",
    ],
  },
  {
    slug: "first-iv-therapy-visit-what-to-expect",
    title: "Your first IV therapy visit: what to expect at DC Drip",
    excerpt:
      "Booking, check-in, the drip itself and the ride home. A walkthrough of a first visit to our Capitol Hill lounge, so nothing is a surprise.",
    category: "First Visit",
    date: "2026-12-14",
    readMinutes: 5,
    image: "/media/client-moments/drip-chairs.jpeg",
    imageAlt: "Clients relaxing in DC Drip treatment chairs",
    body: [
      "If you've never had IV therapy, it's normal to have questions. Here's what a first visit to DC Drip looks like from start to finish.",
      { heading: "1. Booking" },
      "Book online through our booking page, call us, or text the WhatsApp concierge. Mention any goal you have in mind, and we'll make sure the right time is set aside.",
      { heading: "2. Arriving" },
      "We're at 600 Pennsylvania Ave SE, Suite 490, in Washington, DC. Plan to arrive a few minutes early for check-in. Eating a light meal and drinking water beforehand helps many guests feel more comfortable.",
      { heading: "3. Health review" },
      "Before anything else, our clinical team reviews your health history, medications and any concerns, and checks that IV therapy is a good fit for you. This is the moment to ask questions. If something isn't right for you, we'll say so.",
      { heading: "4. The drip" },
      "You'll settle into one of our lounge chairs while a trained clinician places the IV. Most sessions take around 45 minutes. Bring a book, catch up on email, or simply rest. The lounge is designed to feel like a spa, not a clinic.",
      { heading: "5. After your session" },
      "Once the drip is finished, we remove the IV, check in with you, and you're free to head back to your day. If you have questions afterward, call or text us.",
      { heading: "Ready when you are" },
      "Book your first session online, or reach out and a real person will help you plan it.",
    ],
  },
  {
    slug: "dc-drip-premier-membership-explained",
    title: "DC Drip Premier Membership, explained",
    excerpt:
      "If you drip more than once a month, membership is built for you. Here's what's included and who it makes sense for.",
    category: "Membership",
    date: "2026-12-07",
    readMinutes: 3,
    image: "/media/client-moments/group-lounge.jpeg",
    imageAlt: "DC Drip clients gathered in the lounge",
    body: [
      "Many of our regulars treat their drip like a standing appointment rather than a one-off. The DC Drip Premier Membership is designed for them.",
      { heading: "What's included" },
      {
        list: [
          "Two drips every month.",
          "Two shots every month.",
          "Member perks, with savings of up to 40% compared with booking individually.",
        ],
      },
      "Premier Membership is $299 per month. Ask our team for the current perks and membership terms.",
      { heading: "Who it's for" },
      "Membership makes the most sense if you already come in regularly, for example to support training, a demanding work schedule, or a wellness routine you want to keep consistent.",
      { heading: "How to join" },
      "Sign up through our booking page, or ask about membership at your next visit.",
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function formatPostDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
