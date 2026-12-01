import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// theme/tokens.css의 글자 토큰. 등록하지 않으면 text-caption1-r을 글자 색으로 보고 text-danger와 합칠 때 하나를 지운다
const TYPOGRAPHY = [
  "digit-b",
  "display1-b",
  "heading1-b",
  "heading2-b",
  "heading2-sb",
  "heading3-sb",
  "title1-sb",
  "title2-sb",
  "title3-sb",
  "body1-r",
  "body1-m",
  "body1-sb",
  "body2-r",
  "body2-m",
  "body2-sb",
  "body3-r",
  "body3-m",
  "label1-sb",
  "label2-sb",
  "label3-sb",
  "caption1-r",
  "caption1-m",
];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: TYPOGRAPHY }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
