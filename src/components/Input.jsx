import React,{useId} from "react"
 const Input=React.forwardRef(function Input({
    label,
    type="text",
    className=" ",
    ...props
 },ref)
    {
        const id=useId();
        return (
            <div className="w-full">
               {label && (
    <label 
        className='inline-block mb-1 pl-1 text-slate-200' // Added text-slate-200
        htmlFor={id}
    >
        {label}
    </label>
)}
                <input type={type} className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${className}`} ref={ref} {...props}></input>
            </div>
        )
    }
    )
export default Input;