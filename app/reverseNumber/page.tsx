'use client'

import { useEffect } from "react";


export default function page() {


  const reverseNumber = (n: number) => {
    const reversed = n.toString().split('').reverse().join('');
    const parsed = parseInt(reversed);

    const normalized = parsed * Math.sign(n);
    console.log(normalized)
  }

  useEffect(() => {
    reverseNumber(-15);
  }, [])

  const factorial = (n: number) => {
  }


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
