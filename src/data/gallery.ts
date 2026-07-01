import cherubino from "../assets/img/work/cherubino-bn.jpg";
import orsoBambina from "../assets/img/work/orso-bambina-bn.jpg";
import volpe from "../assets/img/work/volpe-colore.jpg";
import pinguino from "../assets/img/work/pinguino-colore.jpg";
import rana from "../assets/img/work/rana-acdc-colore.jpg";
import medusa from "../assets/img/work/medusa-bn.jpg";
import cuoreTeschio from "../assets/img/work/cuore-teschio-colore.jpg";

export type GalleryCategory = "neotraditional-colore" | "black-and-grey" | "custom";

export const galleryCategories: Record<GalleryCategory, string> = {
  "neotraditional-colore": "Neotraditional colore",
  "black-and-grey": "Black & grey",
  custom: "Custom",
};

export const galleryItems = [
  {
    image: cuoreTeschio,
    alt: "Tatuaggio neotraditional a colori di un cuore anatomico con teschio, pugnale e foglie, braccio, Black Sun Tattoo Bolzano",
    category: "neotraditional-colore" as GalleryCategory,
  },
  {
    image: volpe,
    alt: "Tatuaggio neotraditional a colori di una testa di volpe con piuma, avambraccio, Black Sun Tattoo Bolzano",
    category: "neotraditional-colore" as GalleryCategory,
  },
  {
    image: rana,
    alt: "Tatuaggio neotraditional a colori di una rana rocker con scritta ACS su fondo sole, gamba, Black Sun Tattoo Bolzano",
    category: "neotraditional-colore" as GalleryCategory,
  },
  {
    image: pinguino,
    alt: "Tatuaggio neotraditional a colori di un pinguino con gabbia toracica a vista, costato, Black Sun Tattoo Bolzano",
    category: "custom" as GalleryCategory,
  },
  {
    image: orsoBambina,
    alt: "Tatuaggio black and grey realistico di una bambina abbracciata a un orso, avambraccio, Black Sun Tattoo Bolzano",
    category: "black-and-grey" as GalleryCategory,
  },
  {
    image: cherubino,
    alt: "Tatuaggio black and grey realistico di un cherubino con ali, avambraccio, Black Sun Tattoo Bolzano",
    category: "black-and-grey" as GalleryCategory,
  },
  {
    image: medusa,
    alt: "Tatuaggio black and grey di Medusa con serpenti, fianco, Black Sun Tattoo Bolzano",
    category: "black-and-grey" as GalleryCategory,
  },
];
