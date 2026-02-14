import P from "./P.jsx";

const Sponsors = () => {
    return (
        <section className="flex flex-col lg:h-dvh  justify-center overflow-x-hidden text-white px-15 md:px-30 lg:px-42 bg-black w-screen h-[70vh] items-start ">
            <div>
                <P text="Powering the world’s best product teams.
From next-gen startups to established enterprises."/>
            </div>
            <div className="lg:grid lg:grid-cols-4 flex gap-3  lg:gap-8  px-10 mt-10 w-full">
                <div className="w-32 h-22 rounded-lg bg-red-400"></div>
                <div className="w-32 h-22 rounded-lg bg-blue-400"></div>
                <div className="w-32 h-22 rounded-lg bg-amber-400"></div>
                <div className="w-32 h-22 rounded-lg bg-green-400"></div>
                <div className="w-32 h-22 rounded-lg bg-cyan-400"></div>
                <div className="w-32 h-22 rounded-lg bg-violet-600"></div>
                <div className="w-32 h-22 rounded-lg bg-white"></div>
                <div className="w-32 h-22 rounded-lg bg-green-400"></div>

            </div>
        </section>
    )
}

export default Sponsors