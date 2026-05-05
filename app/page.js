
import Banner from "./components/Banner";
import Explore from "./components/Explore";
import Footer from "./components/Footer";
import Header from "./components/Header";
import InstantCoffee from "./components/InstantCoffee";
import OrderCoffee from "./components/OrderCoffee";
import SellingCoffee from "./components/SellingCoffee";
import Testimonial from "./components/Testimonial";

export default function Home() {
  return (
    <div>
      <Header />
      <Banner />
      <Explore />
      <OrderCoffee />
      <SellingCoffee />
      <InstantCoffee />
      <Testimonial />
      <Footer/>
    </div>
  );
}
