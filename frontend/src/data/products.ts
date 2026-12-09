

export type Product = {
  id: number;
  nameAr: string;
  nameHe: string;
  price: number;
  category: string;
  image: string;
};

export const products: Product[] = [
  {
    id: 1,
    nameAr: "طعام جاف للكلاب",
    nameHe: "מזון יבש לכלבים",
    price: 120,
    category: "dogs",
    image: "/images/products/dog-food.jpg",
  },
  {
    id: 2,
    nameAr: "لعبة للكلاب",
    nameHe: "צעצוע לכלבים",
    price: 35,
    category: "dogs",
    image: "/images/products/dog-toy.jpg",
  },
  {
    id: 3,
    nameAr: "طعام للقطط",
    nameHe: "מזון לחתולים",
    price: 85,
    category: "cats",
    image: "/images/catFood.jpg",
  },
  {
    id: 4,
    nameAr: "لعبة للقطط",
    nameHe: "צעצוע לחתולים",
    price: 25,
    category: "cats",
    image: "/images/products/cat-toy.jpg",
  },
  {
    id: 5,
    nameAr: "طعام للطيور",
    nameHe: "מזון לציפורים",
    price: 40,
    category: "birds",
    image: "/images/products/bird-food.jpg",
  },
  {
    id: 6,
    nameAr: "طعام للأسماك",
    nameHe: "מזון לדגים",
    price: 30,
    category: "fish",
    image: "/images/products/fish-food.jpg",
  },
];
