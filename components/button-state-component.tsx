"use client";

import { useState } from "react";

export default function ButtonStateComponent() {
  // handle click
  let count = 0;

  function handleClick() {
    count = count + 1;
    console.log("-> count with normal variable: ", count);
  }

  //   state
  let [stateCount, setStateCount] = useState<number>(0);
  function handleStateClick() {
    stateCount = stateCount + 1;
    setStateCount(stateCount);
    console.log("-> count with state variable: ", count);
  }

  return (
    <section className="flex gap-2.5">
      <button
        className="bg-blue-800 text-white px-5 py-2.5 rounded-[9px] hover:bg-blue-700 active:bg-blue-800"
        onClick={handleClick}
      >
        Count : {count}
      </button>

      <button
        className="bg-blue-800 text-white px-5 py-2.5 rounded-[9px] hover:bg-blue-700 active:bg-blue-800"
        onClick={handleStateClick}
      >
        Count : {stateCount}
      </button>
    </section>
  );
}
