import { useState } from "react"

function App() {
  const [color, setColor] = useState("olive");

  let colors = ["black", "red", "green", "lavender", "olive", "pink", "orange", "brown", "white"
  , "yellow", "darkslategray"];

  return (
    <div className="w-full h-screen"
    style={{backgroundColor: color}}>

      <div className="fixed flex flex-wrap justify-center
       bottom-12 inset-x-0 px-2 ">
        <div className="flex flex-wrap justify-center
         gap-3 shadow-lg bg-gray-400 px-3 py-2 rounded-full">
          {colors.map((colorCurr =>
            <button
              key={colorCurr}
              className="outline-none px-4 py-1 rounded-full text-white shadow-lg"  
              onClick={()=> setColor(colorCurr)}
              style={{backgroundColor:colorCurr}}          
            >{colorCurr}</button>
          ))}

          {/* <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "red"}} onClick={() => setColor("red")}
          >Red</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "blue"}} onClick={() => setColor("blue")}
          >Blue</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "green"}} onClick={() => setColor("green")}
          >Green</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "orange"}} onClick={() => setColor("orange")}
          >Orange</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "olive"}} onClick={() => setColor("olive")}
          >Olive</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "darkslategray"}} onClick={() => setColor("darkslategray")}
          >Dark Slate Gray</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-white shadow-lg"
          style={{backgroundColor: "black"}} onClick={() => setColor("black")}
          >black</button>

          <button className="outline-none px-4 py-1 rounded-full
          text-black shadow-lg"
          style={{backgroundColor: "lavender"}} onClick={() => setColor("lavender")}
          >Lavender</button> */}
          
        </div>
      </div>
    </div>      
  )
}

export default App
