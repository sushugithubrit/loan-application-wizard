import { useForm } from "react-hook-form";

function Step1LoanType() {
  const {
    register,
    handleSubmit,
    watch,
  } = useForm();

  const selectedLoan = watch("loanType");

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <h1 className="text-3xl font-bold mb-6">
        Step 1 - Loan Type
      </h1>

      <div className="space-y-4">

        <label className="block border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            value="Personal Loan"
            {...register("loanType")}
            className="mr-2"
          />
          Personal Loan
        </label>

        <label className="block border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            value="Home Loan"
            {...register("loanType")}
            className="mr-2"
          />
          Home Loan
        </label>

        <label className="block border p-4 rounded-lg cursor-pointer">
          <input
            type="radio"
            value="Business Loan"
            {...register("loanType")}
            className="mr-2"
          />
          Business Loan
        </label>

      </div>

      {selectedLoan && (
        <div className="mt-6">
          <p className="text-lg font-medium">
            Selected Loan:
            <span className="text-blue-600 ml-2">
              {selectedLoan}
            </span>
          </p>
        </div>
      )}

      <button
        type="submit"
        className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg"
      >
        Continue
      </button>
    </form>
  );
}

export default Step1LoanType;
