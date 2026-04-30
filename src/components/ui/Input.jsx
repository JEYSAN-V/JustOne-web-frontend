const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  className = "",
  ...props
}) => {
  return (
    <div className="form-control w-full">
      {label && (
        <label className="label">
          <span className="label-text text-gray-700 font-medium">{label}</span>
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className={`input input-bordered w-full bg-white text-gray-900 border-gray-200 focus:border-blue-500 focus:outline-none rounded-lg ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
