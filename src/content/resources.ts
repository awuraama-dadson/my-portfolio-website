/**
 * "My Little Corner of Resources", the Resources page.
 * Add a new object to the array to add a new resource.
 */
export interface Resource {
  name: string;
  kind: string;
  description: string;
  url: string;
  image?: string;
  /** Where the picture is anchored inside its 4:3 frame, e.g. 'top' or 'center 45%'. Defaults to 'top'. */
  imagePosition?: string;
  /** The link's words. Defaults to "Visit". */
  cta?: string;
}

export const resources: Resource[] = [
  {
    name: "Awuraama's Reads",
    kind: 'Book recommendations',
    description:
      'Books that changed the way I think, live, love and grow, gathered across personal growth, mindset and manifestation, money, and love and relationships.',
    url: 'https://awuraama-s-reads.vercel.app/',
    image: '/images/shot-reads-favorites.jpg',
  },
  {
    name: 'Petalle',
    kind: 'Personal growth & productivity app · Coming soon',
    description:
      'A space where your goals, habits, daily tasks and bigger visions come together, so the person you want to become becomes the person you are actively becoming, one little step at a time.',
    url: '/petalle',
    image: '/images/petalle-post.jpg',
    imagePosition: 'center 20%',
    cta: 'Explore Petalle',
  },
];
