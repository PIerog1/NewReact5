function Button({
  label,
  variant = "primary",
  size = "md",
  disabled = false,
}) {
  const className = `btn btn-${variant} btn-${size}`;

  return (
    <button
      className={className}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default Button;