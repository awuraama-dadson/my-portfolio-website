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
];
