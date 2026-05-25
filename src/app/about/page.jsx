import Image from "next/image";
import natureImg from "../../assets/images/nature.jpg";

const AboutPage = () => {
  return (
    <div>
      <h2 className="text-center text-6xl text-red-700">This is about page</h2>

      {/* remote image */}
      {/* https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f */}
      <Image
        src="https://plus.unsplash.com/premium_photo-1666874442994-d360ade2f3b0"
        alt="natural"
        width="350"
        height="500"
      ></Image>
      <Image
        src="https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f"
        alt="natural"
        width="350"
        height="500"
      ></Image>

      {/* local: any folder (import) */}
      <Image src={natureImg} alt="natural" width="400"></Image>

      {/* local: public folder */}
      <Image src="/flower.jpg" alt="flower" width="300" height="500"></Image>
    </div>
  );
};

export default AboutPage;
