export const validateField = (value :string, type :string) => {
  if (!value) return "This field is required";

  if (type === "email") {
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(value)) return "Invalid email";
  }

  if (type === "phone") {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(value)) return "Invalid phone number";
  }

  return "";
};