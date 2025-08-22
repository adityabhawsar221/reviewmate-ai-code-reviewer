// components/ResponseViewer.jsx
import React from "react";
import Markdown from "react-markdown";
import { HashLoader } from "react-spinners";

const ResponseViewer = ({ loading, response }) => {
  return (
    <div className="right overflow-scroll !p-[10px] bg-black w-[50%] h-[100%]">
      <div className="toptab border-b-[1px] border-[#27272a] flex items-center justify-between h-[60px]">
        <p className="font-[700] text-[17px] !pl-[47%]">Response</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-full">
          <HashLoader color="#ffffff" />
        </div>
      ) : (
        <div className="markdown-body">
          <Markdown>{response}</Markdown>
        </div>


      )}
    </div>
  );
};

export default ResponseViewer;
