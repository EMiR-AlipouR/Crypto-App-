import React, { useState } from "react";
function Pagination({ page, setPage }) {
  const previousHandler = () => {
    if (page <= 1) return;
    setPage((page) => page - 1);
  };
  const nextHandler = () => {
    if (page >= 10) return;
    setPage((page) => page + 1);
  };

  return (
    <div className="flex   justify-center items-center gap-4 pt-8">
      <button
        className={
          (page === 1 ? "  opacity-[0.3] " : " opacity-100 ") +
          " bg-[#3874ff]  cursor-pointer border-[#3874ff] rounded-sm p-0.5 px-1  "
        }
        onClick={previousHandler}>
        previous
      </button>
      <p
        className={
          (page === 1 ? "bg-[#3874ff]" : "inherit") +
          " border-2 border-[#3874ff]  rounded-md px-2.5 py-0.5"
        }>
        1
      </p>
      <p
        className={
          (page === 2 ? "bg-[#3874ff]" : "inherit") +
          " border-2 border-[#3874ff] rounded-md px-2.5 py-0.5"
        }>
        2
      </p>

      {page > 2 && page < 9 && (
        <>
          <span>...</span>
          <p className=" bg-[#3874ff] border-2 border-[#3874ff] rounded-md px-2.5 py-0.5">
            {page}
          </p>
        </>
      )}
      <span>...</span>

      <p
        className={
          (page === 9 ? "bg-[#3874ff]" : "inherit") +
          " border-2 border-[#3874ff] rounded-md px-2.5 py-0.5"
        }>
        9
      </p>
      <p
        className={
          (page === 10 ? "bg-[#3874ff]" : "inherit") +
          " border-2 border-[#3874ff] rounded-md px-2.5 py-0.5"
        }>
        10
      </p>

      <button
        className={
          (page === 10 ? "  opacity-[0.3] " : " opacity-100 ") +
          " cursor-pointer border-[#3874ff] rounded-sm py-0.5 px-5 bg-[#3874ff]"
        }
        onClick={nextHandler}>
        next
      </button>
    </div>
  );
}

export default Pagination;
