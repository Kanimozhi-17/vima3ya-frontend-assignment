import { Formik, Form, useFormikContext } from "formik";
import FormField from "../Components/FormField";
import { validateField } from "../Components/validator";
import { useRef, useEffect, useState } from "react";

export interface MyFormValues {
  fname: string;
  mname: string;
  lname: string;
  email: string;
  phone: string;
  city: string;
  addressLine: string;
  pincode: string;
  state: string;
  currentCTC: string;
  roleDesc: string;
  role: string;
  cmpyname: string;
  fathername: string;
  mothername: string;
  gender: string;
  github: string;
  linkedin: string;
}

const sections = ["Personal Details", "Contact Details", "Address Details", "Work Details"];

const cardStyle = {
  border: "1px solid #ddd",
  padding: "20px",
  borderRadius: "10px",
  display: "flex",
  flexDirection: "column" as const,
  gap: "15px",
};

// Only trigger after all required fields are valid
const FormObserver = ({ onFormComplete }: { onFormComplete: () => void }) => {
  const formik = useFormikContext<MyFormValues>();

  useEffect(() => {
    // List of required fields
    const requiredFields: (keyof MyFormValues)[] = ["fname", "lname", "cmpyname", "role", "email", "phone"];

    const allValid = requiredFields.every((field) => !validateField(formik.values[field], field === "email" ? "email" : field === "phone" ? "phone" : "required"));

    if (allValid) {
      onFormComplete();
    }
  }, [formik.values]);

  return null;
};

const MainForm = () => {
  const [activeSections, setActiveSections] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);

  const sectionRefs = [useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null), useRef<HTMLDivElement>(null)];

  const initialValues: MyFormValues = {
    fname: "",
    mname: "",
    lname: "",
    email: "",
    phone: "",
    city: "",
    addressLine: "",
    pincode: "",
    state: "",
    roleDesc: "",
    currentCTC: "",
    role: "",
    cmpyname: "",
    fathername: "",
    mothername: "",
    gender: "",
    linkedin: "",
    github: "",
  };

  const validate = (values: MyFormValues) => {
    const errors: Partial<MyFormValues> = {};

    const fieldsToValidate: { [key: string]: string } = {
      fname: "required",
      lname: "required",
      cmpyname: "required",
      role: "required",
      email: "email",
      phone: "phone",
    };

    Object.entries(fieldsToValidate).forEach(([key, rule]) => {
      const error = validateField(values[key as keyof MyFormValues], rule);
      if (error) errors[key as keyof MyFormValues] = error;
    });

    return errors;
  };

  const handleSubmit = (values: MyFormValues) => {
    console.log("Form Submitted:", values);
  };

  const onFormComplete = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 3000);
  };

  // Intersection observer to track visible sections
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          if (entry.isIntersecting) {
            setActiveSections((prev) => (prev.includes(index) ? prev : [...prev, index]));
          }
        });
      },
      { threshold: 0.4 }
    );

    sectionRefs.forEach((ref) => ref.current && observer.observe(ref.current));
    return () => observer.disconnect();
  }, []);

  return (
    <Formik initialValues={initialValues} validate={validate} onSubmit={handleSubmit}>
      <Form style={{ display: "flex", gap: "20px", height: "90vh" }}>
        <FormObserver onFormComplete={onFormComplete} />

        {/* Sidebar */}
        <div style={{ flex: "0 0 220px", position: "sticky", top: 0, height: "100vh", padding: "20px", borderRight: "1px solid #ddd", background: "#fafafa" }}>
          {sections.map((section, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px", fontWeight: activeSections.includes(i) ? "bold" : "normal" }}>
              <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: activeSections.includes(i) ? "#4CAF50" : "#ccc" }} />
              {section}
            </div>
          ))}
        </div>

        {/* Scrollable Form */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: "20px", position: "relative" }}>
          {/* Shimmer loader */}
          {loading && (
            <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", zIndex: 10, background: "rgba(255,255,255,0.6)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: "80%", height: "50px", borderRadius: "6px", background: "linear-gradient(90deg,#eee 25%,#ddd 37%,#eee 63%)", backgroundSize: "400% 100%", animation: "shimmer 1.5s infinite" }} />
            </div>
          )}

          {/* Sections */}
          <div ref={sectionRefs[0]} data-index="0" style={cardStyle}>
            <h3>Personal Details</h3>
            <FormField name="fname" placeholder="First Name *" />
            <FormField name="mname" placeholder="Middle Name" />
            <FormField name="lname" placeholder="Last Name *" />
            <FormField name="fathername" placeholder="Father Name" />
            <FormField name="mothername" placeholder="Mother Name" />
            <FormField name="gender" placeholder="Gender" />
          </div>

          <div ref={sectionRefs[1]} data-index="1" style={cardStyle}>
            <h3>Contact Details</h3>
            <FormField name="email" placeholder="Email *" />
            <FormField name="phone" placeholder="Phone *" />
            <FormField name="linkedin" placeholder="LinkedIn" />
            <FormField name="github" placeholder="Github" />
          </div>

          <div ref={sectionRefs[2]} data-index="2" style={cardStyle}>
            <h3>Address Details</h3>
            <FormField name="addressLine" placeholder="Address Line" />
            <FormField name="city" placeholder="City" />
            <FormField name="state" placeholder="State" />
            <FormField name="pincode" placeholder="Pincode" />
          </div>

          <div ref={sectionRefs[3]} data-index="3" style={cardStyle}>
            <h3>Work Details</h3>
            <FormField name="cmpyname" placeholder="Company Name *" />
            <FormField name="role" placeholder="Role *" />
            <FormField name="roleDesc" placeholder="Description" />
            <FormField name="currentCTC" placeholder="Current CTC" />
          </div>

          <button type="submit" style={{ padding: "10px 20px", borderRadius: "6px", background: "#333", color: "white", opacity: loading ? 0.3 : 1 }} disabled={loading}>
            Submit
          </button>
        </div>
      </Form>
    </Formik>
  );
};


export default MainForm;