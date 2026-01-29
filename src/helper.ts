/**
 * 规范化输入的数字，支持数字或数字字符串
 *
 * @param value - 输入的数字或数字字符串
 * @returns 规范化后的数字
 * @throws 当输入不是有效数字时抛出错误
 */
export function normalizeNumber(value: number | string): number {
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new Error("[numberToChinese] Invalid number");
    }
    return value;
  }

  if (typeof value === "string") {
    if (!/^-?\d+$/.test(value.trim())) {
      throw new Error("[numberToChinese] Invalid numeric string");
    }
    return Number(value);
  }

  throw new Error("[numberToChinese] Unsupported input type");
}

/**
 * 处理连续零和末尾零
 *
 * @param str - 包含零的中文字符串
 * @returns 处理后的字符串
 */
export function handleZero(str: string): string {
  return str.replace(/零+/g, "零").replace(/零$/g, "");
}

/**
 * 转换四位数字为中文表示
 *
 * @param str - 四位数字字符串
 * @param units - 单位数组
 * @param digits - 数字字符数组
 * @returns 转换后的中文数字字符串
 */
export function convertFourDigit(
  str: string,
  units: string[],
  digits: string[],
): string {
  let res = "";
  let zeroFlag = false;

  for (let i = 0; i < str.length; i++) {
    const n = Number(str[i]);
    const unit = units[str.length - 1 - i];

    if (n === 0) {
      zeroFlag = true;
    } else {
      if (zeroFlag) {
        res += "零";
        zeroFlag = false;
      }
      res += digits[n] + unit;
    }
  }
  return res;
}
