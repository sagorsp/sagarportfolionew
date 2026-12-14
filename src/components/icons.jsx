import {
  FiBarChart2, FiCamera, FiFigma, FiFilm, FiImage, FiLayers, FiLayout,
  FiPenTool, FiScissors, FiShoppingBag, FiSliders, FiTarget,
} from "react-icons/fi";

// Clean line icons used instead of emoji. Keyed by the names/ids in data/portfolio.js.
export const toolIcons = {
  Photoshop: FiImage,
  Illustrator: FiPenTool,
  "Premiere Pro": FiFilm,
  "After Effects": FiLayers,
  Canva: FiLayout,
  Figma: FiFigma,
  Lightroom: FiSliders,
  CapCut: FiScissors,
};

export const projectIcons = {
  1: FiShoppingBag,
  2: FiCamera,
  3: FiTarget,
  4: FiPenTool,
  5: FiFilm,
  6: FiBarChart2,
};
