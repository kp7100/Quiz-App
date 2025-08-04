import React from "react";
import { useState, useEffect, useRef } from "react";

export default function Quiz() {
  const [data, setData] = useState([]); //initial state for data var is empty array
  const [questions, setQuestions] = useState();
  const [loading, setLoading] = useState(true)//initally data is loading..so true
  const [showSpinner, setShowSpinner] = useState(false)

  const option1 = useRef(null);
  const option2 = useRef(null);
  const option3 = useRef(null);
  const option4 = useRef(null);
  const option5 = useRef(null);

  const optionArr = [option1, option2, option3, option4, option5];

  useEffect(() => {
    //runs once when component mounts [ ]
    const fetchData = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve,2000));
        const response = await fetch("http://localhost:5055/questions");
        const json = await response.json();
        setData(json); //sets data using useState in data var array
        setQuestions(json[0]); //first question in json array
        setLoading(false);
      } catch {
        console.error("Error fetching api", error);
      }
    };
    fetchData();
    const timer = setTimeout(()=>{
      setShowSpinner(true)
    }, 300)
    return () => clearTimeout(timer)
  }, []); 

  console.log(data)
  console.log(data[0])
  if(loading || !questions){
    return(
      <>
      {
        showSpinner && (
          <p>Data Loading...</p>
        )
      }
      </>
    )
  }


  return (
    <div className="container">
      <h1>Quiz App</h1>
      <h2>{questions.question}</h2>
      <ul>
        <li ref={option1} onClick={(e)=>checkAnswer(e, 1)}>{questions.option1}</li>
        <li ref={option2} onClick={(e)=>checkAnswer(e, 2)}>{questions.option2}</li>
        <li ref={option3} onClick={(e)=>checkAnswer(e, 3)}>{questions.option3}</li>
        <li ref={option4} onClick={(e)=>checkAnswer(e, 4)}>{questions.option4}</li>
        <li ref={option5} onClick={(e)=>checkAnswer(e, 5)}>{questions.option5}</li>
      </ul>
      <button className="btn">Next</button>
      <p className="questionsLeft">
        <span>1</span> out of <span>10</span> question
      </p>
    </div>
  );
}
