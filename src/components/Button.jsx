const Button = ({text, active}) => {
    return (<button className={`${active ? "bg-white " : "bg-black/20 text-white/20"} font-bold text-black px-3 py-2 text-sm md:text-md  rounded-lg `}>
            {text}
        </button>
    )
}

export default Button