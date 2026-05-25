import { useForm } from "react-hook-form";

function Step2PersonalInfo() {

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
        Step 2 - Personal Information
      </h1>

      <div className="space-y-6">

        {/* Full Name */}

        <div>

          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter Full Name"
            {...register("fullName", {
              required: "Full Name is required",
              minLength: {
                value: 3,
                message: "Minimum 3 characters required",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.fullName && (
            <p className="text-red-500 mt-1">
              {errors.fullName.message}
            </p>
          )}

        </div>

        {/* Email */}

        <div>

          <label className="block mb-2 font-medium">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.email && (
            <p className="text-red-500 mt-1">
              {errors.email.message}
            </p>
          )}

        </div>

        {/* Phone Number */}

        <div>

          <label className="block mb-2 font-medium">
            Phone Number
          </label>

          <input
            type="tel"
            placeholder="Enter Phone Number"
            {...register("phone", {
              required: "Phone Number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone Number must be 10 digits",
              },
            })}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {errors.phone && (
            <p className="text-red-500 mt-1">
              {errors.phone.message}
            </p>
          )}

        </div>

      </div>

      <button
        type="submit"
        className="mt-8 bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl"
      >
        Save Personal Info
      </button>

    </form>
  );
}

export default Step2PersonalInfo;