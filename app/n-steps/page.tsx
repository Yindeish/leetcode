'use client'

import { useEffect } from "react";


export default function page() {

  const nSteps = (n: number) => {
    const steps = Array.from({ length: n })
      .map((_, colum) => colum + 1)
      .map((colum) => {
        const spaces = Array.from({ length: n }).map((_, i) => ({ sp: ' ', row: i + 1 }));
        const filled = spaces.map(({ sp, row }) => (row <= n && row <= colum) ? '#' : sp);

        return `'${filled.join('')}'`;
      });

    console.log(`steps (${n})`);
    steps.forEach(step => console.log(step))
  }

  const grid = (n: number) => {
    const list = Array.from({ length: n }).map((_, index) => index);
    const table = [];

    for (let column of list) {
      let cells = [];

      for (let row of list) {
        const cell = (row <= column && column < n) ? '#' : ` `;
        cells.push(cell)
      }

      table.push(cells);
    }

    const tableStr = table.flatMap((cells) => `'${cells.join('')}'`)

    console.log(`steps (${n})`);
    tableStr.forEach((tableStr) => console.log(tableStr))
  }

  // !Recusrsive method
  const recur = (n: number) => {
    const lines: string[][] = [];

    const build = (
      row: number,
      col: number,
      currentLine: string[]
    ) => {
      // finished all rows
      if (row === n) {
        return;
      }

      // finished current row
      if (col === n) {
        lines.push(currentLine);

        return build(row + 1, 0, []);
      }

      currentLine.push(col <= row ? "#" : " ");

      return build(row, col + 1, currentLine);
    };

    build(0, 0, []);

    console.log(`steps (${n})`)
    lines.forEach((line => {
      console.log(`"${line.join('')}"`)
    }))

    // return lines;
  };

  // !Recusrsive method

  useEffect(() => {
    nSteps(7);
    grid(7);
    recur(7)
  }, [])


  return (
    <div className="w-screen h-screen bg-white">

    </div>
  );
}
