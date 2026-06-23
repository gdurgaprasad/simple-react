import React from "react";
import "./button.css"

type ButtonType = "primary" | "secondary" | "warn";

interface ButtonProps {
  buttonText: string;
  type: ButtonType;
  onClick: () => void;
  disabled?: boolean;
  title?: string;
  icon?: React.ElementType;
}

const Button: React.FC<ButtonProps> = ({
  buttonText,
  type = "primary",
  title = '',
  icon: Icon,
  onClick,
  disabled = false,
}) => {
  return (
    <button className={`btn btn-${type}`} onClick={onClick} disabled={disabled} title = {title}>
      {Icon && <Icon className="btn-icon" />}
      <span>{buttonText}</span>
    </button>
  );
};

export default Button;
