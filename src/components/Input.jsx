import React from 'react';
function Input({label,name,value,onChange,placeholder,type,error}) {
  return (
    <div className=''>
        <label className="block mb-2 font-semibold">{label}</label>
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} className='w-full border p-3 rounded mb-4'/>
        {error && (<p className="text-red-500 text-sm mt-1">{error}</p>)}
    </div>
  );
};
export default Input;
