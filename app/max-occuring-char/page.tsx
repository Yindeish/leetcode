'use client'

import { useEffect } from "react";


export default function page() {

  const mode = (str: string) => {
    const list = str.split('');
    let strObject: Record<string, number> = {};

    list.forEach((char) => {
      strObject[char] = strObject[char] + 1 || 1;
    })
    let modeChar = null;
    let freq = 1;

    for (let item in strObject) {
      if (strObject[item] > freq) {
        modeChar = item;
      }
    }

    console.log(modeChar)
  }

  useEffect(() => {
    mode('1122333444555555677777487');
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
