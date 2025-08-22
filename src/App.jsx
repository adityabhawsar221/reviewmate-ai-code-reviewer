import React, { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import CodeEditor from "./components/CodeEditor";
import ResponseViewer from "./components/ResponseViewer";
import { GoogleGenAI } from "@google/genai";

const API_KEY = import.meta.env.VITE_API_KEY;

const App = () => {
  const options = [
    { value: "cpp", label: "C++" },
    { value: "python", label: "Python" },
    { value: "javascript", label: "JavaScript" },
    { value: "java", label: "Java" },
    { value: "typescript", label: "TypeScript" },
    { value: "go", label: "Go" },
    { value: "rust", label: "Rust" },
    { value: "kotlin", label: "Kotlin" },
    { value: "swift", label: "Swift" },
  ];

  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [code, setCode] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const ai = new GoogleGenAI({ apiKey: API_KEY });

async function reviewCode() {

    setLoading(true);

    try {
      const response  = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `You are an expert software engineer and code reviewer. Review the following code thoroughly & systematically. 

      Give your response in the following format and give in well structured way :
      1. **Code Quality Overview**
      2. **Bugs / Logical Issues**
      3. **Code Optimization Suggestions**
      4. **Best Practices**
      5. **Security Concerns**
      6. **Overall Rating** 

      Now review this code written in ${selectedOption.value} below : \n${code}`,

      });
      console.log(response.text);
      setResponse(response.text);
    } catch (error) {
      console.log("Error generating content : " , error);
      setResponse("Something went wrong. Please try again");
    }
    setLoading(false);
  }

  const customStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "#1f1f1f",
      borderColor: "#333",
      color: "#fff",
      width: "100%",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#1f1f1f",
      width: "100%",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#333" : "#1f1f1f",
      color: "#fff",
      cursor: "pointer",
    }),
    singleValue: (base) => ({
      ...base,
      color: "#fff",
      width: "30%",
    }),
    placeholder: (base) => ({
      ...base,
      color: "#aaa",
      width: "30%",
    }),
    input: (base) => ({
      ...base,
      color: "#fff",
      width: "30%",
    }),
  };

  return (
    <>
      <Navbar />
      <div
        className="main flex justify-between"
        style={{ height: "calc(100vh - 90px)" }}
      >
        <CodeEditor
          code={code}
          setCode={setCode}
          selectedOption={selectedOption}
          setSelectedOption={setSelectedOption}
          options={options}
          customStyles={customStyles}
          onReview={reviewCode}
        />
        <ResponseViewer loading={loading} response={response} />
      </div>
    </>
  );
};

export default App;