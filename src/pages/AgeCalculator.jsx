import React from 'react';
import { useState } from 'react';
// import { useEffect } from 'react';
import { calculateAge } from "../utils/calculateAge";
import { validateAgeForm } from "../utils/validators";
// import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Input from '../components/Input';
function AgeCalculator() {
    // const navigate = useNavigate();
    const [date, setDate] = useState("");
    const [month, setMonth] = useState("");
    const [year, setYear] = useState("");
    const [errors, setErrors] = useState({});
    const [age, setAge] = useState({
        years: 0,
        months: 0,
        days: 0
    });
    function handleCalculate() {
        const errors = validateAgeForm(date, month, year);
        if (Object.keys(errors).length > 0) {
            setErrors(errors);
            return;
        }
        const dateString = `${year}-${month}-${date}`;
        const result = calculateAge(dateString);
        setErrors({});
        setAge(result);
    }
    return (
        <div className='min-h-screen flex justify-center items-center bg-gray-100'>
            <div className='bg-white shadow-lg p-8 rounded-lg text-center'>
                <h1 className='text-3xl font-bold'>Age Calculator</h1>
                <div className="flex justify-center gap-4 my-4">
                    {/* <button onClick={() => navigate('/-1')}>Back</button>
                    <button onClick={() => navigate('/dashboard')}>Dashboard</button> */}
                </div>
                <div className='grid grid-cols-3 gap-4 mb-6'>
                    <Input label="Date" type="number" name="date" value={date} onChange={(e) => setDate(e.target.value)} placeholder="DD" error={errors.date} />
                    <Input label="Month" type="number" name="month" value={month} onChange={(e) => setMonth(e.target.value)} placeholder="MM" error={errors.month} />
                    <Input label="Year" type="number" name="year" value={year} onChange={(e) => setYear(e.target.value)} placeholder="YYYY" error={errors.year} />
                </div>
                <h1 className='text-2xl font-bold mt-4'>{age.years} Years {age.months} Months {age.days} Days</h1>
                <Button text="Calculate Age" onClick={handleCalculate} />
            </div>
        </div >
    );
};
export default AgeCalculator;