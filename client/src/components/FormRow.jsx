const FormRow = ({ type, name, labelText, defaultValue, required }) => {
  return (
    <div className="form-context">
      <label htmlFor={name} className="form-label">
        {name && labelText}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        defaultValue={defaultValue}
        required={required}
        className="form-input"
      />
    </div>
  );
};

export default FormRow;
