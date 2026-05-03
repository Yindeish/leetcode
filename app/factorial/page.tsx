'use client'

import { useEffect } from "react";


export default function page() {

  const factorial = (n: number) => {
    const numbers = Array.from({ length: n }).map((_, index) => index + 1).reverse();

    const fact = numbers.reduce((acc, number) => acc * number, numbers[numbers.length - 1]);

    console.log(fact)
  }

  useEffect(() => {
    factorial(7);
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
