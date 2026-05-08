'use client'

import { useEffect } from "react";


export default function page() {

  const anagrams = (strA: string, strB: string) => {
    const trimmed = (str: string) => str.replaceAll(' ', '');
    const toArr = (str: string) => str.split('');
    const comp = (str1: string, str2: string) => toArr(str1).every((letter) => str2.toLowerCase().includes(letter.toLowerCase()))

    const strAComp = comp(trimmed(strA), trimmed(strB));
    const strBComp = comp(trimmed(strB), trimmed(strA));

    const anag = strAComp && strBComp;
    console.log(anag)
  }

  const anagramsx = (strA: string, strB: string) => {//!doesn't work
    const worsdsInStr = (str: string) => str.match(/\w+/g);
    // const comp = (str1: string, str2: string) => worsdsInStr(str1.toLowerCase())?.every((word) => str2.toLowerCase().includes(word));
    const comp = (str1: string, str2: string) => worsdsInStr(str1.toLowerCase())?.every((word) => str2.toLowerCase().includes(word) || (toArr(word).every((letter) => str2.includes(letter))));
    const toArr = (str: string) => str.split('');

    const anags = comp(strA, strB) && comp(strB, strA);
    console.log(anags)
  }

  useEffect(() => {
    anagrams('fairy tales', 'rail safety');
    anagrams('FAIRY TALES', 'rail safety');
    anagrams('Hi there', 'bye there');
    anagrams('Hi! there', 'hi there!');
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
