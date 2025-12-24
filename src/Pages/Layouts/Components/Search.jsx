const Search = ({ type, name, value, onChange, readOnly=false, required = false, placeholder, className = '' }) => {
    return (
      <input
        type={type}
        name={name}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        readOnly={readOnly}
        className={`border px-3 py-1 rounded flex-grow focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`}
      />
    );
  };
  
  export default Search;