import { useState } from "react";

import WizardLayout from "./components/layout/WizardLayout";

import ProgressBar from "./components/common/ProgressBar";

import Step1LoanType from "./components/steps/Step1LoanType";
import Step2PersonalInfo from "./components/steps/Step2PersonalInfo";
import Step3KYC from "./components/steps/Step3KYC";
import Success from "./components/steps/Success";

function App() {

  const [currentStep, setCurrentStep] = useState(1);

  const nextStep = () => {
    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };

  return (

    <WizardLayout>

      <ProgressBar currentStep={currentStep} totalSteps={4} />

      {currentStep === 1 && <Step1LoanType />}

      {currentStep === 2 && <Step2PersonalInfo />}

      {currentStep === 3 && <Step3KYC />}

      {currentStep === 4 && <Success />}

      <div className="flex justify-between mt-10">

        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className="bg-gray-400 text-white px-6 py-3 rounded-lg disabled:opacity-50"
        >
          Previous
        </button>

        <button
          onClick={nextStep}
          disabled={currentStep === 4}
          className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-lg"
        >
          Next
        </button>

      </div>

    </WizardLayout>

  );
}

export default App;