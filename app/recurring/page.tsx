'use client'

import { useEffect } from "react";


export default function page() {

  const recur = (number: number) => {
    let val = number - 1;
    let steps = number;

    console.log(number);

    steps -= 1;

    if (val < number && steps > 0) {
      recur(val)
    }
  }



  useEffect(() => {
    recur(15)
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
