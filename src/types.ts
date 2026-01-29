/**
 * 中文数字字典配置
 */
export interface ChineseDictionary {
  /** 数字字符数组，索引对应数字 0-9 */
  digits: string[];
  /** 单位数组：个、十、百、千 */
  units: string[];
  /** 大单位数组：个、万、亿 */
  bigUnits: string[];
}

/**
 * 数字转中文的配置选项
 */
export interface NumberToChineseOptions {
  /**
   * 是否使用大写（金融）中文数字
   */
  useCapital?: boolean;
}
