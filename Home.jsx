import Carousel from "../components/Carousel";
import pouch from "../assets/pouch.jpeg";
import Bangles from "../assets/bangles.jpeg";
import Painting from "../assets/mudpainting.jpeg";
import Runner from "../assets/runner.jpeg";
import Wall from "../assets/walldecor.jpeg";
import dori from '../assets/dori.jpg';

export default function Home() {
  const images = [pouch, Bangles, Painting, Runner, Wall];

  return (
    <section class="min-h-screen flex items-center justify-center p-6" style={{ backgroundImage: `url(${dori})` }}>
      
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4 text-white">Welcome to Dori Hastkala</h2>
      <p className="mb-6 text-white">Discover unique, handcrafted goods made with love.</p>
      <Carousel images={images} />
    </div>
    </section>

  );
}

