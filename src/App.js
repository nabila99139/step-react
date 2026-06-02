import { useState } from "react";

const message = ["Learn React", "Apply for jobs", "Invest your new income"];

export default function App() {
  return (
    <div>
      <Steps />
      <Steps />
    </div>
  )
}

function Steps() {
  const [step, setStep] = useState(1);
  // const [test, setTest] = useState({name: 'Nabila'});
  const [isOpen, setIsOpen] = useState(true);

  function handlePrevious() {
    if (step > 1) setStep((s) => step - 1);
    // if (step > 1) setStep(step - 1);
  }
  function handleNext() {
    if (step < 3) setStep((s) => step + 1);
    // if (step < 3) setStep(step + 1);
    // setTest({name: 'Anindya'});
  }
 
  return (
    <div>
      <button className="close" onClick={() => setIsOpen(!isOpen)}>&times;</button>
      {isOpen && (
        <div className="steps">
          <div className="numbers">
            <div className={step >= 1 ? "active" : ""}>1</div>
            <div className={step >= 2 ? "active" : ""}>2</div>
            <div className={step >= 3 ? "active" : ""}>3</div>
          </div>

          <p className="message">
            Step {step} : {message[step - 1]}
            {/* {test.name} */}
          </p>

          <div className="buttons">
            <button
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
              onClick={handlePrevious}
            >
              previous
            </button>
            <button
              style={{ backgroundColor: "#7950f2", color: "#fff" }}
              onClick={handleNext}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
