import { describe, it, expect } from "vitest";
import { merge, mergeTwo, reverseList } from "./merge";

describe("merge", () => {
  it("รวม 3 ลิสต์ตามตัวอย่างในโจทย์", () => {
    expect(merge([1, 4, 7], [2, 3, 9], [8, 6, 5])).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  it("ลิสต์ว่างทั้งสามตัว", () => {
    expect(merge([], [], [])).toEqual([]);
  });

  it("มีตัวเลขซ้ำกัน", () => {
    expect(merge([1, 1], [1], [1])).toEqual([1, 1, 1, 1]);
  });

  it("ลิสต์ขนาดไม่เท่ากันและตัวซ้ำหลายตัว", () => {
    expect(merge([1, 1], [1, 2, 3, 4, 5, 6], [9, 5, 4, 3])).toEqual([1, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6, 9]);
  });

  it("ตัวซ้ำข้ามลิสต์ และลิสต์ที่สามมีตัวเดียว", () => {
    expect(merge([1, 2, 3], [2, 3], [1])).toEqual([1, 1, 2, 2, 3, 3]);
  });
});
