export interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  gradient: string;
  image?: string; // path relative to public/, e.g. "/portfolio/my-tattoo.jpg"
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Serpent Mandala",
    category: "Geometric",
    gradient: "radial-gradient(ellipse at 30% 40%, #1a1410 0%, #050505 70%)",
    image: "/portfolio/test.png",
  },
  {
    id: 2,
    title: "Dark Forest",
    category: "Blackwork",
    gradient: "radial-gradient(ellipse at 70% 60%, #0f1208 0%, #050505 65%)",
    image: "/portfolio/test2.png",
  },
  {
    id: 3,
    title: "Moth & Moon",
    category: "Illustrative",
    gradient: "radial-gradient(ellipse at 50% 20%, #181210 0%, #050505 70%)",
    image: "/portfolio/test3.png",
  },
  {
    id: 4,
    title: "Memento Mori",
    category: "Blackwork",
    gradient: "linear-gradient(145deg, #100d0a 0%, #050505 60%)",
  },
  {
    id: 5,
    title: "Celestial Eye",
    category: "Geometric",
    gradient: "radial-gradient(ellipse at 60% 70%, #13100c 0%, #050505 65%)",
  },
  {
    id: 6,
    title: "Ancient Symbols",
    category: "Ornamental",
    gradient: "radial-gradient(ellipse at 20% 80%, #0e0b08 0%, #050505 70%)",
  },
  {
    id: 7,
    title: "Crow & Bones",
    category: "Blackwork",
    gradient: "radial-gradient(ellipse at 80% 20%, #14110d 0%, #050505 65%)",
  },
  {
    id: 8,
    title: "Sacred Heart",
    category: "Illustrative",
    gradient: "linear-gradient(160deg, #160f0a 0%, #050505 55%)",
  },
  {
    id: 9,
    title: "Spider Web Sleeve",
    category: "Ornamental",
    gradient: "radial-gradient(ellipse at 40% 30%, #0d0d0d 0%, #050505 70%)",
  },
  {
    id: 10,
    title: "Wolf Totem",
    category: "Blackwork",
    gradient: "radial-gradient(ellipse at 55% 65%, #121008 0%, #050505 65%)",
  },
  {
    id: 11,
    title: "Ouroboros",
    category: "Geometric",
    gradient: "linear-gradient(120deg, #0f0c09 0%, #050505 50%)",
  },
  {
    id: 12,
    title: "Ruin Flowers",
    category: "Illustrative",
    gradient: "radial-gradient(ellipse at 65% 45%, #130e0b 0%, #050505 70%)",
  },
];
