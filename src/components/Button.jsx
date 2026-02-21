function Button({
    children,
    type="button",
    bgColor= "bg-blue-500",
    textColor="text-white",
    hoverBgColor="hover:bg-blue-600",
    padding="px-4 py-2",
    rounded="rounded",
    ...props
})
{
    return(
        <button className={`${bgColor} ${textColor} ${hoverBgColor} ${padding} ${rounded}`} type={type} {...props}>{children}</button>
    )
}
export default Button;