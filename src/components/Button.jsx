import React from 'react';
function Button({ text, onClick, type = "submit" }) {
  return (
    <button type={type} onClick={onClick} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 mt-4">
      {text}
    </button>
  );
};
export default Button;