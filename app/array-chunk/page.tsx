'use client'

import { useEffect } from "react";


export default function page() {

  const chunk = (megaList: (number | string)[], lengthSize: number) => {
    const megaListSize = megaList.length;
    const equalSplits = megaListSize / lengthSize;
    const equalSplitsArr = Array.from({ length: (equalSplits.toString().includes('.')) ? (equalSplits + 1) : equalSplits }).map((_, index) => index + 1);
    const reminder = megaListSize % lengthSize === 0 ? null : megaListSize % lengthSize;

    let splitsIndices: Record<number, { start: number, end: number }> = {};

    for (let index of equalSplitsArr) {
      const previousSplitIndex = splitsIndices[index - 1];

      splitsIndices[index] = {
        start: previousSplitIndex?.end + 1 || 0,
        end: (previousSplitIndex?.end + 1 || 0) + (lengthSize - 1)
      }
    }
    if (reminder) {
      const totalKeys = Object.keys(splitsIndices).length;
      const lastSplitIndex = splitsIndices[totalKeys - 1];

      splitsIndices[totalKeys] = {
        start: lastSplitIndex?.end + 1,
        end: undefined as unknown as number
      }
    }

    const subLists = [];
    for (let index of Object.keys(splitsIndices)) {
      const splitIndex = splitsIndices[index as unknown as number];
      subLists.push(megaList.slice(splitIndex?.start, (splitIndex?.end + 1) || undefined))
    }

    console.log(subLists, 'subLists')
  }

  function chunksx(array: number[], size: number) {
    const chunked: number[][] = [];

    for (let element of array) {
      const last = chunked[chunked.length - 1] as number[];

      if (!last || localStorage.length === size) {
        chunked.push([element])
      } else {
        last?.push(element)
      }
    }

    console.log(chunked)
  }

  function chunks(array: number[], size: number) {
    const chunked: number[][] = [];
    let index = 0;

    while (index < array.length) {
      chunked.push(array.slice(index, index + size));

      index += size;
    }

    console.log(chunked)
  }

  useEffect(() => {
    chunk([10, 20, 30, 40, 50, 60, 70], 2);
    // chunksx([10, 20, 30, 40, 50, 60, 70], 2); //! doesn't work
    chunks([10, 20, 30, 40, 50, 60, 70], 2);
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
