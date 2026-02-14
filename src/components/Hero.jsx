import Button from "./Button.jsx";
import P from "./P.jsx";

const Hero = () => {
    return (
        <section className="bg-black w-screen  h-[110vh] overflow-hidden">
            <div className="flex flex-col justify-center px-15 md:px-30 lg:px-42 text-white  mt-15 items-start ">
                <h1 className="text-white text-6xl hidden md:block lg:block">Linear is a purpose-built tool for planning and building products</h1>
                <h1 className="text-white text-4xl md:hidden">plan and building products</h1>
                <P text="Meet the system for modern software development. Streamline issues, projects, and product roadmaps." className="hidden" active={true} />
                <div className="flex  flex-wrap justify-center items-center gap-2 ">
                    <Button text="Start Building" active/>
                    <Button text="New: Linear Reviews (Beta)"/>

                </div>

            </div>
            <div className="w-screen  relative overflow-hidden h-[20%] md:h-full lg:h-full">
                <img src="src/assets/images/name.webp" alt="shot.jpeg" className="absolute top-0 left-0 object-cover object-center" />
            </div>
        </section>
    )
}
export default Hero