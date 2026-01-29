import { expect, test, describe } from "vitest";
import { numberToChinese } from "../src";

describe("numberToChinese", () => {
  describe("基本数字转换", () => {
    test("个位数", () => {
      expect(numberToChinese(0)).toBe("零");
      expect(numberToChinese(1)).toBe("一");
      expect(numberToChinese(5)).toBe("五");
      expect(numberToChinese(9)).toBe("九");
    });

    test("十位数", () => {
      expect(numberToChinese(10)).toBe("十");
      expect(numberToChinese(11)).toBe("十一");
      expect(numberToChinese(25)).toBe("二十五");
      expect(numberToChinese(99)).toBe("九十九");
    });

    test("百位数", () => {
      expect(numberToChinese(100)).toBe("一百");
      expect(numberToChinese(101)).toBe("一百零一");
      expect(numberToChinese(110)).toBe("一百一十");
      expect(numberToChinese(123)).toBe("一百二十三");
      expect(numberToChinese(999)).toBe("九百九十九");
    });

    test("千位数", () => {
      expect(numberToChinese(1000)).toBe("一千");
      expect(numberToChinese(1001)).toBe("一千零一");
      expect(numberToChinese(1010)).toBe("一千零一十");
      expect(numberToChinese(1100)).toBe("一千一百");
      expect(numberToChinese(1234)).toBe("一千二百三十四");
      expect(numberToChinese(9999)).toBe("九千九百九十九");
    });

    test("万位数", () => {
      expect(numberToChinese(10000)).toBe("一万");
      expect(numberToChinese(10001)).toBe("一万零一");
      expect(numberToChinese(10010)).toBe("一万零一十");
      expect(numberToChinese(10100)).toBe("一万零一百");
      expect(numberToChinese(11000)).toBe("一万一千");
      expect(numberToChinese(12345)).toBe("一万二千三百四十五");
      expect(numberToChinese(99999)).toBe("九万九千九百九十九");
    });

    test("十万位数", () => {
      expect(numberToChinese(100000)).toBe("十万");
      expect(numberToChinese(100001)).toBe("十万零一");
      expect(numberToChinese(123456)).toBe("十二万三千四百五十六");
      expect(numberToChinese(999999)).toBe("九十九万九千九百九十九");
    });

    test("百万位数", () => {
      expect(numberToChinese(1000000)).toBe("一百万");
      expect(numberToChinese(1000001)).toBe("一百万零一");
      expect(numberToChinese(1234567)).toBe("一百二十三万四千五百六十七");
      expect(numberToChinese(9999999)).toBe("九百九十九万九千九百九十九");
    });

    test("千万位数", () => {
      expect(numberToChinese(10000000)).toBe("一千万");
      expect(numberToChinese(10000001)).toBe("一千万零一");
      expect(numberToChinese(12345678)).toBe("一千二百三十四万五千六百七十八");
      expect(numberToChinese(99999999)).toBe("九千九百九十九万九千九百九十九");
    });

    test("亿位数", () => {
      expect(numberToChinese(100000000)).toBe("一亿");
      expect(numberToChinese(100000001)).toBe("一亿零一");
      expect(numberToChinese(123456789)).toBe(
        "一亿二千三百四十五万六千七百八十九",
      );
      expect(numberToChinese(999999999)).toBe(
        "九亿九千九百九十九万九千九百九十九",
      );
    });

    test("十亿位数", () => {
      expect(numberToChinese(1000000000)).toBe("十亿");
      expect(numberToChinese(1234567890)).toBe(
        "十二亿三千四百五十六万七千八百九十",
      );
    });
  });

  describe("特殊数字处理", () => {
    test("中间零的处理", () => {
      expect(numberToChinese(1001)).toBe("一千零一");
      expect(numberToChinese(1010)).toBe("一千零一十");
      expect(numberToChinese(1101)).toBe("一千一百零一");
      expect(numberToChinese(10001)).toBe("一万零一");
      expect(numberToChinese(10010)).toBe("一万零一十");
      expect(numberToChinese(10100)).toBe("一万零一百");
      expect(numberToChinese(100001)).toBe("十万零一");
    });

    test("连续零的处理", () => {
      expect(numberToChinese(100001)).toBe("十万零一");
      expect(numberToChinese(1000001)).toBe("一百万零一");
      expect(numberToChinese(10000001)).toBe("一千万零一");
      expect(numberToChinese(100000001)).toBe("一亿零一");
    });

    test("末尾零的处理", () => {
      expect(numberToChinese(10)).toBe("十");
      expect(numberToChinese(100)).toBe("一百");
      expect(numberToChinese(1000)).toBe("一千");
      expect(numberToChinese(10000)).toBe("一万");
    });
  });

  describe("大写数字转换", () => {
    test("大写个位数", () => {
      expect(numberToChinese(0, { useCapital: true })).toBe("零");
      expect(numberToChinese(1, { useCapital: true })).toBe("壹");
      expect(numberToChinese(5, { useCapital: true })).toBe("伍");
      expect(numberToChinese(9, { useCapital: true })).toBe("玖");
    });

    test("大写十位数", () => {
      expect(numberToChinese(10, { useCapital: true })).toBe("拾");
      expect(numberToChinese(11, { useCapital: true })).toBe("拾壹");
      expect(numberToChinese(25, { useCapital: true })).toBe("贰拾伍");
      expect(numberToChinese(99, { useCapital: true })).toBe("玖拾玖");
    });

    test("大写百位数", () => {
      expect(numberToChinese(100, { useCapital: true })).toBe("壹佰");
      expect(numberToChinese(101, { useCapital: true })).toBe("壹佰零壹");
      expect(numberToChinese(123, { useCapital: true })).toBe("壹佰贰拾叁");
    });

    test("大写千位数", () => {
      expect(numberToChinese(1000, { useCapital: true })).toBe("壹仟");
      expect(numberToChinese(1234, { useCapital: true })).toBe(
        "壹仟贰佰叁拾肆",
      );
    });

    test("大写万位数", () => {
      expect(numberToChinese(10000, { useCapital: true })).toBe("壹万");
      expect(numberToChinese(12345, { useCapital: true })).toBe(
        "壹万贰仟叁佰肆拾伍",
      );
    });

    test("大写亿位数", () => {
      expect(numberToChinese(100000000, { useCapital: true })).toBe("壹亿");
      expect(numberToChinese(123456789, { useCapital: true })).toBe(
        "壹亿贰仟叁佰肆拾伍万陆仟柒佰捌拾玖",
      );
    });
  });

  describe("字符串输入", () => {
    test("数字字符串", () => {
      expect(numberToChinese("0")).toBe("零");
      expect(numberToChinese("123")).toBe("一百二十三");
      expect(numberToChinese("1001")).toBe("一千零一");
      expect(numberToChinese("123456789")).toBe(
        "一亿二千三百四十五万六千七百八十九",
      );
    });

    test("带负号的字符串", () => {
      expect(numberToChinese("-123")).toBe("一百二十三");
      expect(numberToChinese("-1001")).toBe("一千零一");
    });
  });

  describe("边界情况和错误处理", () => {
    test("最大安全整数", () => {
      // 测试安全整数范围内的数字
      expect(() => numberToChinese(1234567890)).not.toThrow();

      // 测试超出安全整数范围的数字
      const unsafeNumber = Number.MAX_SAFE_INTEGER + 1;
      expect(() => numberToChinese(unsafeNumber)).toThrow();
    });

    test("最大支持数字限制", () => {
      // 最大支持数字（999,999,999,999）应该正常工作
      expect(numberToChinese(999999999999)).toBe(
        "九千九百九十九亿九千九百九十九万九千九百九十九",
      );
      expect(numberToChinese(-999999999999)).toBe(
        "九千九百九十九亿九千九百九十九万九千九百九十九",
      );

      // 超出最大支持数字应该抛出错误
      expect(() => numberToChinese(1000000000000)).toThrow(
        "[numberToChinese] Number exceeds maximum supported value of 999,999,999,999",
      );
      expect(() => numberToChinese(-1000000000000)).toThrow(
        "[numberToChinese] Number exceeds maximum supported value of 999,999,999,999",
      );
      expect(() => numberToChinese("1000000000000")).toThrow(
        "[numberToChinese] Number exceeds maximum supported value of 999,999,999,999",
      );
      expect(() => numberToChinese("-1000000000000")).toThrow(
        "[numberToChinese] Number exceeds maximum supported value of 999,999,999,999",
      );

      // 边界值测试
      expect(numberToChinese(999999999998)).toBe(
        "九千九百九十九亿九千九百九十九万九千九百九十八",
      );
      expect(() => numberToChinese(1234567890123)).toThrow(
        "[numberToChinese] Number exceeds maximum supported value of 999,999,999,999",
      );
    });

    test("无效输入", () => {
      expect(() => numberToChinese(NaN)).toThrow(
        "[numberToChinese] Invalid number",
      );
      expect(() => numberToChinese(Infinity)).toThrow(
        "[numberToChinese] Invalid number",
      );
      expect(() => numberToChinese(-Infinity)).toThrow(
        "[numberToChinese] Invalid number",
      );
      expect(() => numberToChinese("abc")).toThrow(
        "[numberToChinese] Invalid numeric string",
      );
      expect(() => numberToChinese("123.45")).toThrow(
        "[numberToChinese] Invalid numeric string",
      );
    });

    test("负数", () => {
      expect(numberToChinese(-1)).toBe("一");
      expect(numberToChinese(-123)).toBe("一百二十三");
      expect(numberToChinese(-1001)).toBe("一千零一");
    });

    test("超大数字", () => {
      expect(() => numberToChinese(Number.MAX_SAFE_INTEGER + 1)).toThrow();
      expect(() => numberToChinese("9007199254740992")).toThrow();
    });
  });

  describe("综合测试", () => {
    test("各种边界值", () => {
      expect(numberToChinese(0)).toBe("零");
      expect(numberToChinese(1)).toBe("一");
      expect(numberToChinese(10)).toBe("十");
      expect(numberToChinese(100)).toBe("一百");
      expect(numberToChinese(1000)).toBe("一千");
      expect(numberToChinese(10000)).toBe("一万");
      expect(numberToChinese(100000)).toBe("十万");
      expect(numberToChinese(1000000)).toBe("一百万");
      expect(numberToChinese(10000000)).toBe("一千万");
      expect(numberToChinese(100000000)).toBe("一亿");
      expect(numberToChinese(1000000000)).toBe("十亿");
    });

    test("复杂数字", () => {
      expect(numberToChinese(1001001)).toBe("一百万一千零一");
      expect(numberToChinese(100010001)).toBe("一亿零一万零一");
      expect(numberToChinese(1001001001)).toBe("十亿零一百万一千零一");
    });
  });
});
