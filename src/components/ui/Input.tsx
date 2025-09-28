import React from "react";

type BaseInputProps = React.InputHTMLAttributes<HTMLInputElement>;

interface InputProps extends BaseInputProps {
  className?: string;
  label?: string;
}

const Input = ({ className, label, ...props }: InputProps) => {
  return (
    <div>
      {label && <label>{label}</label>}
      <input className={className} onChange={props.onChange} />
    </div>
  );
};

export default Input;
