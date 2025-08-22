import React from "react";
import { BrainCircuit } from "lucide-react";
import { SunDim } from 'lucide-react';



const Navbar = () => {
  return (
    <>
      <div
        className="flex items-center   h-[90px]  bg-linear-to-t from-sky-500 to-indigo-500"
        style={{ padding: "0px 50px" }}
      >
        <div className="logo flex items-center  gap-[10px]">
          <BrainCircuit size={30} />
          <span className="text-2xl font-bold text-white ml-2">
            {" "}
            REVIEWMATE{" "}
          </span>
        </div>
        
      </div>
    </>
  );
};

export default Navbar;
