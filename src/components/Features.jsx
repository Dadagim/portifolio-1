import P from "./P.jsx";
import Button from "./Button.jsx";

const Card = ({image, paragraph}) => {
    return (
        <div className="flex flex-col hover:bg-white/15 duration-50 w-85 h-85 rounded-xl bg-white/10 ">
            <div className="w-full h-[80%] relative  ">
                <img src={image} className="absolute top-0 left-0 object-cover object-center" />

            </div>
            <div className="flex gap-3 justify-around items-center px-2">
                <P text={paragraph} />
                <div className="w-8 h-8 border rounded-full border-white"></div>
            </div>
        </div>
    )
}



const Features = () => {
    return (
        <section className="bg-black lg:h-2dvh w-screen md:pt-30 px-15 md:px-30 lg:px-42  overflow-x-hidden">
            <div className="flex gap-10 flex-wrap">
                <h1 className="text-5xl font-bold text-white ">Made for modern product teams</h1>
                <P text="Linear is shaped by the practices and principles that distinguish world-class product teams from the rest: relentless focus, fast execution, and a commitment to the quality of craft. Make the switch" />
            </div>

            <div className="flex pb-10  flex-wrap md:flex-nowrap items-center justify-around mt-5 gap-2">
                <Card paragraph="Purpose built for product developments" image="src/assets/images/one.png" />
                <Card paragraph="Designed to move fast" image="src/assets/images/two.png"/>
                <Card  paragraph="Crafted to perfection" image="src/assets/images/three.png"/>

            </div>
        </section>

    )
}

export default Features