import React, { useId } from "react";
function SelecBtn(
    {
        options=[],
        label,
        className = "",
        ...props
    }, ref) {
    const id = useId();
    return (
        <div className="w-full">
            {
                label &&
                <label className="inline-block mb-1" htmlFor={id}>{label}</label>
            }
            <select {...props} ref={ref} id={id} className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-white ${className}`}>
                {
                    options?.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))
                }
            </select>

        </div>
    )
}
export default React.forwardRef(SelecBtn);