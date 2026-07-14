import Navbar from "../components/Navbar";
import UploadCard from "../components/UploadCard";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <div className="container">
        <UploadCard />
      </div>

      <Footer />
    </>
  );
}

export default Home;