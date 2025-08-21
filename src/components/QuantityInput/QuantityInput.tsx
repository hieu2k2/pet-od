import React, { useState, useEffect } from 'react';
import './QuantityInput.css';

interface Props {
  value: number;
  onChange: (value: number) => void;
}

const QuantityInput: React.FC<Props> = ({ value, onChange }) => {
  const [inputValue, setInputValue] = useState(value.toString());

  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const handleBlur = () => {
    const parsed = Number(inputValue);
    const final = parsed >= 1 ? parsed : 1;
    onChange(final);
    setInputValue(final.toString());
  };

  return (
    <div className="quantity-input-wrapper">
      <input
        type="number"
        min={1}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={(e) => {
          if (e.key === 'Enter') e.currentTarget.blur();
        }}
        className="qty-input"
      />
    </div>
  );
};

export default QuantityInput;
