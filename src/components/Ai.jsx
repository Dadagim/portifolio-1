import Button from "./Button.jsx";
import P from "./P.jsx"

const Ai = () => {
    return (
        <section className="bg-black/95 py-20 flex flex-col justify-start  w-screen pt-30 px-10  overflow-x-hidden">
            <div className="flex gap-10 flex-col justify-start items-start ">
                <Button text="Artifitial Intellegence" />
                <h2 className="text-5xl font-bold text-white">AI-assisted Product development</h2>
                <P active text="Linear for Agents.Choose from variety of AI agents and start delegating work, from code generation to other thechncal tasks." />
                <Button text="Learn More" active={true} />
            </div>
            <div id="grid" className=" w-full  mt-5 flex flex-wrap lg:grid  gap-2 lg:grid-cols-2">
                <div className="border-t-1 border-white/20 col-span-2 w-full h-[70vh]"></div>
                <div className="border-y-1 border-white/20  col-span-1 w-full py-8 h-96">
                    <h2 className="text-2xl text-white ">Self driving Product operations</h2>
                    <P text="Streamline you product development workflows with AI assistants with routine, manualtasks" active={true} />
                </div>

                <div className="border-y-1 border-white/20 border-l col-span-1 w-full p-8 h-96">
                    <h2 className="text-2xl text-white ">Linear MCP</h2>
                    <P text="Connect Linear with your favorite tools including Cursor, Claude, ChatGPT, and more." active={true} />
                </div>

            </div>
        </section>
    )
 }

 export default Ai