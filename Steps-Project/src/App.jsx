import { useState } from "react";

const messages = ["Learn React", "Pratice React", "Apply to jobs"];

function App() {
  const [step, setStep] = useState(1);
  const [isOpen, setIsOpen] = useState(true);

  const handleNext = () => {
    if (step != 3) {
      setStep((step) => step + 1);
    }
  };

  const handlePrevious = () => {
    if (step != 1) {
      setStep((step) => step - 1);
    }
  };

  const handleIsOpen = () => {
    setIsOpen(!isOpen);
    setStep(1)
  }

  return (
    <>

    <button className="close" onClick={handleIsOpen}>
      &times;
    </button>

    {isOpen &&
    <div className="steps">
      <div className="numbers">
        <div className={step >= 1 ? "active" : ""}>1</div>
        <div className={step >= 2 ? "active" : ""}>2</div>
        <div className={step >= 3 ? "active" : ""}>3</div>
      </div>
      <p className="message">
        Step {step} : {messages[step - 1]}
      </p>
      <div className="buttons">
        <button onClick={handlePrevious} style={{color:"white", backgroundColor: "#7950f2" }}>
          Previous
        </button>
        <button onClick={handleNext} style={{color:"white", backgroundColor: "#7950f2" }}>Next</button>
      </div>
    </div>
    }
    </>
  );
}

export default App;
