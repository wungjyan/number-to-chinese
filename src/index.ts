import type { NumberToChineseOptions } from "./types";
import { COMMON_DICT, FINANCIAL_DICT } from "./dicts";
import { convertFourDigit, handleZero, normalizeNumber } from "./helper";

/**
 * 将数字转换为中文表示
 *
 * @param value - 要转换的数字，可以是数字或数字字符串
 * @param options - 转换选项
 * @returns 转换后的中文数字字符串
 *
 * @example
 * numberToChinese(12345) // "一万二千三百四十五"
 * numberToChinese(12345, { useCapital: true }) // "壹万贰仟叁佰肆拾伍"
 */
export function numberToChinese(
  value: number | string,
  options: NumberToChineseOptions = {},
): string {
  const { useCapital = false } = options;

  const dict = useCapital ? FINANCIAL_DICT : COMMON_DICT;
  const { digits, units, bigUnits } = dict;

  let num = normalizeNumber(value);

  if (!Number.isSafeInteger(num)) {
    throw new Error("[numberToChinese] Only integer values are supported");
  }

  // 检查数字是否超出支持范围（最大 999,999,999,999）
  const MAX_SUPPORTED_NUMBER = 999999999999;
  if (Math.abs(num) > MAX_SUPPORTED_NUMBER) {
    throw new Error(
      `[numberToChinese] Number exceeds maximum supported value of ${MAX_SUPPORTED_NUMBER.toLocaleString()}`,
    );
  }

  if (num === 0) {
    return "零";
  }

  num = Math.abs(num);

  const parts = num
    .toString()
    .replace(/(?=(\d{4})+$)/g, ",")
    .split(",")
    .filter(Boolean);

  let result = "";
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const unit = bigUnits[parts.length - 1 - i];

    if (Number(part) === 0) {
      result += "零";
    } else {
      result += convertFourDigit(part, units, digits) + unit;
    }
  }

  result = handleZero(result);

  if (useCapital) {
    result = result.replace(/^壹拾/, "拾");
  } else {
    result = result.replace(/^一十/, "十");
  }
  return result;
}

const val = numberToChinese(999999999999);
console.log(val);
