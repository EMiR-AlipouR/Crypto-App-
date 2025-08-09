
function layout({ children }) {
  return <>

  <header className=" flex items-center justify-between bg-[#3874ff] px-5 py-2.5 !mb-[150px] border-[10px] rounded-2xl border-[#3874ff] ">
    <h1 className=" font-bold text-3xl">Crypto App</h1>
    <p>
        <a className=" text-black font-bold size-4" href="#">EMiRWeB.ir | React.js Full Course</a>
    </p>
  </header>
  {children}
  <footer className=" flex items-center justify-center bg-[#3874ff] p-4 !mt-20 border-[10px] rounded-2xl border-[#3874ff] ">
    <p>Developed by EMiR with ❤︎ </p>
  </footer>
  </>;
}

export default layout;
