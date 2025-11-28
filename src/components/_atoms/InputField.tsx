import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { FormInput } from "../_molecules/FormInput";
import { InputLabel } from "./InputLabel";

type Props = {
    label: string,
    className?: string,
    placeholder?: string,
    type: string,
    error?: FieldError,
    required?: boolean,
    registerName: UseFormRegisterReturn
}

export const InputField = ({ className, label, placeholder, error, type, required = true, registerName }: Props) => {

    return (
        <InputLabel title={label} error={error?.message}>
            <FormInput
                required={required}
                className={`px-4 py-6 ${error ? 'border border-red-500' : ""} ${className}`}
                placeholder={placeholder}
                type={type}
                {...registerName}
            />
            {/* {error && <p className="text-red-600 text-xs">{error.message}</p>} */}
        </InputLabel>

    )
}

