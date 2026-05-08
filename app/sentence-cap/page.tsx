'use client'

import { useEffect } from "react";


export default function page() {

  const sentenceCapx = (str: string) => {//!works but special characters broke it
    const capWord = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;

    let wordsInStr: string[] | RegExpMatchArray = str.match(/\w+/g) as RegExpMatchArray;

    wordsInStr = wordsInStr?.map((word) => `${capWord(word)} `);
    const capStr = wordsInStr.join('').trim();

    console.log(capStr)
  }

  const sentenceCap = (str: string) => {
    const capWord = (s: string) => `${s.charAt(0).toUpperCase()}${s.slice(1)}`;

    let wordsInStr = str.split(' ');

    // wordsInStr = wordsInStr.map((word) => `${capWord(word)} `);
    // const capStr = wordsInStr.join('').trim();

    // !OR (which is better with join (' '))
    wordsInStr = wordsInStr.map((word) => `${capWord(word)}`);
    const capStr = wordsInStr.join(' ').trim();

    console.log(capStr)
  }


  useEffect(() => {
    sentenceCap('a short sentence');
    sentenceCap(`look, it's working!`);
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
