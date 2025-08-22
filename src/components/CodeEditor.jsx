// components/CodeEditor.jsx
import React from "react";
import Editor from "@monaco-editor/react";
import Select from "react-select";

const CodeEditor = ({
  code,
  setCode,
  selectedOption,
  setSelectedOption,
  options,
  customStyles,
  onReview,
}) => {
  return (
    <div className="left h-[87%] w-[50%]">
      <div className="tabs !mt-3 !px-5 !mb-3 w-full flex items-center gap-[10px]">
        <Select
          value={selectedOption}
          onChange={(e) => setSelectedOption(e)}
          options={options}
          styles={customStyles}
        />
        <button
          onClick={() => {
            if (code === "") {
              alert("Write code first");
            } else {
              onReview();
            }
          }}
          className="btnNormal"
        >
          Review
        </button>
      </div>
      <Editor
        height="100%"
        theme="vs-dark"
        language={selectedOption.value}
        value={code}
        onChange={(value) => setCode(value)}
      />
    </div>
  );
};

export default CodeEditor;
