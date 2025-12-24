const InputCheckbox = ({name, checked, onChange, label, readOnly = false, required = false, className = ''}) => {
  return (
    <div className={`flex items-center space-x-2 mt-1 ${className}`}>
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(e) => {
          if (!readOnly) onChange(e);
        }}
        required={required}
        readOnly={readOnly}
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-300"
      />
      {label && (
        <label htmlFor={name} className="text-sm text-gray-700 select-none">
          {label}
        </label>
      )}
    </div>
  );
};

export default InputCheckbox;
