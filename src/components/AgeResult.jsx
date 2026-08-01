function AgeResult({ years, months, days }) {
    return (
        <h1 className="text-2xl font-bold mt-4">
            {years} Years
            {months} Months
            {days} Days
        </h1>
    );
}
export default AgeResult;