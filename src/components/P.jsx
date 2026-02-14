const P = ({text, active}) => {
    return (
        <p className={`${active ? "text-white/50 " : "text-white"} my-5 text-white text-sm max-w-[580px]`}>{text}</p>

    )
}
export default P