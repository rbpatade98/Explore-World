import { FaLongArrowAltRight } from "react-icons/fa";
export const Home = () => {
    return <main className="hero-section main">
        <div className="container grid grid-two-cols">
        <div className="hero-content">
            <h1 className="heading-xl">
                Explore the World, one country at a time
            </h1>
            <p className="paragraph">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Veritatis eaque beatae dolor veniam deserunt nisi cupiditate
            </p>
            <button className="btn btn-darken btn-inline bg-white-box">
                Start Exploring <FaLongArrowAltRight />
            </button>

        </div>
        <div className="hero-image">
            <img src="/images/world.webp" alt="world"  className="banner-image" />
        </div>
        </div>
    </main>
}