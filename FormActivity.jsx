import { useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z
  .object({
    name: z
      .string()
      .min(1, "Name is required")
      .min(3, "Minimum length must be 3")
      .max(20, "Maximum length must be 20"),

    email: z
      .string()
      .min(1, "Email is required")
      .email("Enter a valid email"),

    password: z
      .string()
      .min(1, "Password is required")
      .min(6, "Password must be at least 6 characters"),

    confirmPassword: z
      .string()
      .min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export default function FormActivity() {
  const {register , handleSubmit ,formState: { errors }} = useForm({
        resolver: zodResolver(formSchema)
    });
    

  function submitForm(data) {
    console.log(data);
    alert("Registration Successful!");
  }

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit(submitForm)}>
        <div>
          <label>Name:</label>
          <br />
          <input
            type="text"
            placeholder="Enter Name"
            {...register("name")}
          />
          <br />
          {errors.name && (
            <span style={{ color: "red" }}>{errors.name.message}</span>
          )}
        </div>

        <br />

        <div>
          <label>Email:</label>
          <br />
          <input
            type="email"
            placeholder="Enter Email"
            {...register("email")}
          />
          <br />
          {errors.email && (
            <span style={{ color: "red" }}>{errors.email.message}</span>
          )}
        </div>

        <br />

        <div>
          <label>Password:</label>
          <br />
          <input
            type="password"
            placeholder="Enter Password"
            {...register("password")}
          />
          <br />
          {errors.password && (
            <span style={{ color: "red" }}>{errors.password.message}</span>
          )}
        </div>

        <br />

        <div>
          <label>Confirm Password:</label>
          <br />
          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword")}
          />
          <br />
          {errors.confirmPassword && (
            <span style={{ color: "red" }}>
              {errors.confirmPassword.message}
            </span>
          )}
        </div>

        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}