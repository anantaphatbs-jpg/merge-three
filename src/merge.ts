export function mergeTwo(a: number[], b: number[]): number[] {
  const result: number[] = [];
  let i = 0;
  let j = 0;

  while (i < a.length && j < b.length) {
    if (a[i] <= b[j]) {
      result.push(a[i]);
      i++;
    } else {
      result.push(b[j]);
      j++;
    }
  }

  if (i === a.length) {
    for (let k = j; k < b.length; k++) {
      result.push(b[k]);
    }
  } else {
    for (let k = i; k < a.length; k++) {
      result.push(a[k]);
    }
  }

  return result;
}

export function reverseList(list: number[]): number[] {
  const result: number[] = [];
  for (let i = list.length - 1; i >= 0; i--)
    result.push(list[i]);
  return result;
}

export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  const resultAB: number[] = mergeTwo(collection_1, collection_2);
  collection_3 = reverseList(collection_3);
  const result: number[] = mergeTwo(resultAB, collection_3);
  return result;
}
