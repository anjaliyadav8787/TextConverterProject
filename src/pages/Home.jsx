import React, { useState } from 'react'

const Home = () => {
    const[text,setText]=useState("");
    const handleUpperCase=()=>{
        setText(text.toUpperCase());
    }
    const handlelowerCase=()=>{
        setText(text.toLocaleLowerCase());
    }
    const handleClear=()=>{
        setText("");
    }

    const handleCopyText=()=>{
        if(text.trim() === ""){
            alert("TextArea is empty");
            return;
        }
        navigator.clipboard.writeText(text);
        alert("text copied to clipboard")
    }
    const handleRemoveExtraSpace = () => {
  // 1️⃣ saare extra spaces (2 ya zyada) ko ek single space se replace karega
  // 2️⃣ .trim() start aur end ke space hata dega
  const newText = text.replace(/\s+/g, ' ').trim();
  setText(newText);
};


 const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const readTime = (0.008 * wordCount).toFixed(2);

  return (
    <div>
        <div className='flex flex-col  w-full h-full'>
        <h1 className='text-center text-5xl sm:text-4xl lg:text-5xl font-semibold mt-8'>Enter the text to analyze below</h1>
        <textarea className='border-2 border-gray-400 h-64 w-[80%] mt-8 m-auto   ' onChange={(e)=>setText(e.target.value)} name="" value={text} id=""></textarea>
        <div className='flex flex-col sm:flex-row lg: flex-wrap sm:gap-4 sm:ml-16 m-auto gap-5 lg:gap-3 mt-5 lg:ml-8 xl:ml-16   '>
        <button onClick={handleUpperCase} className='bg-yellow-500 px-5 sm:py-0 sm:text-[12px] lg:text-[18px] lg:ml-16 py-2 text-white text-[20px] rounded-[8px]'>Convert To UpperCase</button>
        <button onClick={handlelowerCase} className='bg-blue-900 px-5 py-2 rounded-[8px] text-white text-[18px] '>Convert TO lowerCase</button>
        <button onClick={handleClear} className='bg-teal-500 rounded-[8px] px-5 py-2 text-white text-[18px] '>Clear Text</button>
        <button onClick={handleCopyText} className='bg-red-600 rounded-[8px] px-5 py-2 text-white text-[18px] '>Copy Text</button>
        <button onClick={handleRemoveExtraSpace} className='bg-black rounded-[8px] px-5 py-2 text-white text-[18px] '>Remove Extra Space</button></div></div>
        <div className="mt-4 sm:ml-16 lg:ml-[100px] xl:ml-[150px] ml-[190px]">
        <h3 className='text-2xl font-bold'>Your Text Summary</h3>
        <p>{wordCount} words and {charCount} characters</p>
        <p>{readTime} minutes read time</p>

        <h4 className='text-2xl font-bold'>Preview</h4>
        <p>{text.length > 0 ? text : 'Enter something to preview it'}</p>
      </div>
    </div>
  )
}

export default Home


// import React, { useState } from 'react';

// const Home = () => {
//   const [text, setText] = useState("");

//   const handleUpperCase = () => {
//     setText(text.toUpperCase());
//   };

//   const handlelowerCase = () => {
//     setText(text.toLowerCase());
//   };

//   const handleClear = () => {
//     setText("");
//   };

//   const handleCopyText = () => {
//     if (text.trim() === "") {
//       alert("TextArea is empty");
//       return;
//     }
//     navigator.clipboard.writeText(text);
//     alert("Text copied to clipboard");
//   };

//   const handleRemoveExtraSpace = () => {
//     const newText = text.replace(/\s+/g, ' ').trim();
//     setText(newText);
//   };

//   return (
//     <div className="flex flex-col items-center p-4">
//       {/* Heading */}
//       <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-semibold mt-8">
//         Enter the text to analyze below
//       </h1>

//       {/* Textarea */}
//       <textarea
//         className="border-2 border-gray-400 h-64 w-full sm:w-[90%] md:w-[80%] lg:w-[70%] mt-8 p-2 rounded"
//         value={text}
//         onChange={(e) => setText(e.target.value)}
//       />

//       {/* Buttons */}
//       <div className="flex flex-col sm:flex-row flex-wrap m-auto gap-3 sm:gap-5 mt-5">
//         <button
//           onClick={handleUpperCase}
//           className="bg-teal-700 px-5 py-2 sm:text-[14px] text-[12px] rounded-[8px] text-white hover:opacity-80 transition"
//         >
//           Convert To UpperCase
//         </button>
//         <button
//           onClick={handlelowerCase}
//           className="bg-teal-700 px-5 py-2 sm:text-[14px] text-[12px] rounded-[8px] text-white hover:opacity-80 transition"
//         >
//           Convert To lowerCase
//         </button>
//         <button
//           onClick={handleClear}
//           className="bg-teal-700 px-5 py-2 sm:text-[14px] text-[12px] rounded-[8px] text-white hover:opacity-80 transition"
//         >
//           Clear Text
//         </button>
//         <button
//           onClick={handleCopyText}
//           className="bg-teal-700 px-5 py-2 sm:text-[14px] text-[12px] rounded-[8px] text-white hover:opacity-80 transition"
//         >
//           Copy Text
//         </button>
//         <button
//           onClick={handleRemoveExtraSpace}
//           className="bg-teal-700 px-5 py-2 sm:text-[14px] text-[12px] rounded-[8px] text-white hover:opacity-80 transition"
//         >
//           Remove Extra Space
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Home;
