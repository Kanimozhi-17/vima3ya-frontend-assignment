import { useFormikContext } from "formik";
import type { MyFormValues } from "../Form/MainForm";


const FormField = ({ name, placeholder, errorMessage , styles}: { name: keyof MyFormValues; placeholder: string; errorMessage?: string ; styles ?: React.CSSProperties}) => {
    const { values, errors, handleChange, handleBlur, submitCount } =
        useFormikContext<MyFormValues>();

    const showError = submitCount > 0 && errors[name];
    
    return (
        <div>
            <input
                name={name}
                value={values[name] || ""}
                placeholder={placeholder}
                onChange={handleChange}
                onBlur={handleBlur}
                style={{
                    padding: "10px",
                    border: showError ? "1px solid red" : "1px solid #ddd",
                    width: "300px",
                    borderRadius: "5px",
                    ...styles
                }}
            />
            {showError && (
                <p style={{ color: "red", fontSize: "12px" }}>
                    {errors[name] || errorMessage || "This field is required"}
                </p>
            )}
        </div>
    );
};

export default FormField;