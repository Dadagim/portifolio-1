import Button from "./Button.jsx";

const Link = ({text, to}) => {
    return (
        <a href={to} className="text-white/20 text-sm hover:bg-white/20 duration-7 rounded-lg px-3 py-1 hover:text-white">{text}</a>
    )
}

const Navbar = () => {
    return (
        <header className="flex-around px-15 md:px-30 lg:px-42 bg-black w-screen overflow-x-hidden h-20 py-2 border border-white/10 ">
            <div className="flex gap-2 justify-between items-center">
                <div className="w-12 h-12  rounded-full">
                    <img src="src/assets/images/icon_180.png" alt="Icon logo" className="w-full h-full object-cover object-center"/>
                </div>
                <h1 className="text-white text-2xl font-bold">Linear</h1>
            </div>
            <nav className="hidden md:flex  gap-2 justify-between items-center">
                <Link to="/" text="Products"/>
                <Link to="/" text="Resources"/>
                <Link to="/" text="Pricing"/>
                <Link to="/" text="Customers"/>
                <Link to="/" text="Now"/>
                <Link to="/" text="Contact"/>


            </nav>
            <div className="flex gap-2 ">
                <Button text="Log in" />
                <Button text="Sign up" active />
            </div>
        </header>
    )
}
export default Navbar