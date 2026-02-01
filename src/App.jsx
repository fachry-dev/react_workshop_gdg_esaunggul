import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import BubbleChat from "./components/BubbleChat";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="bg-white h-screen flex flex-col mx-auto shadow-2xl border-x border-gray-200">
        <div className="bg-indigo-600 p-4 text-white flex items-center gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-full items-center flex justify-center text-xl">AIS</div>
          <div>
            <h1 className="font-semibold text-lg">AI Asistant</h1>
            <span className="text-[12px] text-green-300 font-bold tracking-widest uppercase ">Online</span>
          </div>
        </div>
        <div className="p-4 bg-gray-50 flex flex-col flex-1 overflow-y-auto">
          <BubbleChat sender={"anda"} text={"Ada yang bisa saya bantu?"} isAI={false}/>
          <BubbleChat sender={"AI Asistant"} text={"Halo! Ada yang bisa saya bantu?"} isAI={true}/>
        </div>

        <form className="p-4 flex gap-3 bg-gray-50">
          <input type="text" 
          placeholder="tulis pesan disini"
          className="text-black border border-gray-400 rounded-full px4 py-2 text-[13px]
           focus:ring-indigo-500 focus:ring-2"
          />
          <button type="submit" className="bg-indigo-600 text-white py-2 px-6 rounded-full font-bold hover:bg-indigo-800">
            kirim
          </button>
          </form>
      </div>
    </>
  );
}

export default App;
