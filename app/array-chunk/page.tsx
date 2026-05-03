'use client'

import { useEffect } from "react";


export default function page() {

  const chunk = (megaList: number[], lengthSize: number) => {
    const megaListSize = megaList.length;
    const equalSplits = megaListSize / lengthSize;
    const equalSplitsArr = Array.from({ length: equalSplits }).map((_, index) => index + 1);

    let splitsIndices: Record<number, { start: number, end: number }> = {};

    for (let index of equalSplitsArr) {
      const previousSplitIndex = splitsIndices[index - 1];

      splitsIndices[index] = {
        start: previousSplitIndex?.end + 1 || 0,
        end: (previousSplitIndex?.end + 1 || 0) + (lengthSize - 1)
      }
    }

    const subLists = [];
    for (let index of Object.keys(splitsIndices)) {
      const splitIndex = splitsIndices[index as unknown as number];
      subLists.push(megaList.slice(splitIndex?.start, splitIndex?.end + 1))
    }

    console.log(subLists, 'subLists')
  }

  useEffect(() => {
    chunk([10, 20, 30, 40, 50, 60], 1);
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
