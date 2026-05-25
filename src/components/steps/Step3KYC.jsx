import { useForm } from "react-hook-form";

function Step3KYC() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (

    <form onSubmit={handleSubmit(onSubmit)}>

      <h1 className="text-3xl font-bold mb-8">
        Step 3 - KYC Verification
      </h1>

      <div className="space-y-6">

        {/* PAN Number */}

        <div>

          <label className="block mb-2 font-medium">
            PAN Number
          </label>

          <input
            type="text"
            placeholder="Enter PAN Number"
            {...register("pan", {
              required: "PAN Number is required",
              pattern: {
                value: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
                message: "Invalid PAN Format",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.pan && (
            <p className="text-red-500 mt-1">
              {errors.pan.message}
            </p>
          )}

        </div>

        {/* Aadhaar */}

        <div>

          <label className="block mb-2 font-medium">
            Aadhaar Number
          </label>

          <input
            type="text"
            placeholder="Enter Aadhaar Number"
            {...register("aadhaar", {
              required: "Aadhaar Number is required",
              pattern: {
                value: /^[0-9]{12}$/,
                message: "Aadhaar must be 12 digits",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.aadhaar && (
            <p className="text-red-500 mt-1">
              {errors.aadhaar.message}
            </p>
          )}

        </div>

      </div>

      <button
        type="submit"
        className="mt-8 bg-purple-600 hover:bg-purple-700 transition text-white px-6 py-3 rounded-xl"
      >
        Verify KYC
      </button>

    </form>
  );
}

export default Step3KYC;