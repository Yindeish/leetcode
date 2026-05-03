'use client'

import { useEffect } from "react";


export default function page() {


  const fizzBuzz = (n: number) => {
    const multiples = (digit: number, i: number) => digit % i === 0;

    Array.from({ length: n })
      .map((_, index) => index + 1)
      .map((char) => {
        if (multiples(char, 3) && multiples(char, 5)) return 'fizzbuzz';
        else if (multiples(char, 5)) return 'buzz';
        else if (multiples(char, 3)) return 'fizz';
        else return char;
      }).forEach((char) => {
        console.log(char)
      });
  }

  useEffect(() => {
    fizzBuzz(15);
  }, [])

  const factorial = (n: number) => {
  }


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
