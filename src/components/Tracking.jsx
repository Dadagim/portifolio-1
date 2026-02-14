import Button from "./Button.jsx";
import P from "./P.jsx";

const Bottom = ({ bolder, sub}) =>{
    return (
        <div className="flex  px-3 h-30 flex-col justify-start items-start">
            <p className="text-white">{bolder}</p>
            <P text={sub} active={true} />
        </div>
    )
}
const List = ({ text, active }) => {
    return <div className="flex gap-1 justify-start h-10 p-0 items-center ">
        <div className={`${active ? 'bg-white/25': 'bg-green-500'} w-1 h-4 rounded-lg`}></div>
        <P text={text} active={active} />
    </div>
}

const Tracking = () => {
    return <section className='w-screen flex flex-col justify-center gap-3 bg-black/99 px-10 md:px-30 lg:px-42 h-3dvh md:h-2dvh lg:h-2dvh'>
        <div className='flex flex-col items-start justify-start my-8'>
            <Button text="Task tracking and string planning" />
            <h2 className="text-white text-4xl font-bold md:text-5xl lg:text-6xl my-3">Issue tracking you'll enjoy using</h2>
            <P text="Optimized for speed and efficiency. Create tasks in seconds, discuss issues in context, and breeze through your work in viewws tailored to you team." active={true} />
        </div>
        <div className='w-full h-[80vh] border border-t-white/25'>

        </div>

        <div id="grid" className="grid grid-cols-1 w-full  lg:grid-cols-2 ">

            <div className="border border-t-white/20 col-span-2 lg:col-span-1 border-b-white/25 p-3   border-r-white/25 w-full  h-90 ">
                <h2 className="text-white text-lg">Build momentum with Cycles</h2>
                <P text="Create healthy routines and focus your team on what work shoukd happen next." active={true} />

            </div>
            <div className="border border-t-white/20 border-b-white/25  w-full  h-90 p-3 ">
                <h2 className="text-white text-lg">Managing incoming work with Triage</h2>
                <P text="Review and assign incoming bug reports, feature, requests, and other unplanned work" active={true} />

            </div>
            <div className="w-full col-span-2 border-b-white/20 flex-wrap h-90 flex gap-5 justify-around items-center border">
                <div className="flex flex-col ">
                    <h2 className='text-white'>Ideate and specifiy what to build next</h2>
                    <P text={"Take the guesswork out of product plannin with realtime analytics and reporting dashboard."} active />
                    <Button text={"Learn more"} active={true} />
                </div>
                <div>
                    <img src="src/assets/images/icon_180.png" alt="" />
                </div>
            </div>
            <div className=" my-5  flex flex-wrap md:flex-nowrap lg:flex-nowrap w-full col-span-2 h-30 border">
                <Bottom bolder={"initiative"} sub="Coordinate strategic product efforts"/>
                <Bottom bolder={"Cross-team projects"} sub="Collaborate across teams and deprtments."/>
                <Bottom bolder={"Milestone"} sub="Breake projects down into concrete phrases"/>
                <Bottom bolder={"Progress insights"} sub="Track, scope, velocity and progress over time."/>

                <div></div>


            </div>

        </div>
    </section>
}

export default Tracking;