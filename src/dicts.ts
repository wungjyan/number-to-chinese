import type { ChineseDictionary } from "./types";

export const COMMON_DICT: ChineseDictionary = {
  digits: ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"],
  units: ["", "十", "百", "千"],
  bigUnits: ["", "万", "亿"],
};

export const FINANCIAL_DICT: ChineseDictionary = {
  digits: ["零", "壹", "贰", "叁", "肆", "伍", "陆", "柒", "捌", "玖"],
  units: ["", "拾", "佰", "仟"],
  bigUnits: ["", "万", "亿"],
};
