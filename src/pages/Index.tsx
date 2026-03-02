import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedCategories from "@/components/FeaturedCategories";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandStory from "@/components/BrandStory";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Testimonials from "@/components/Testimonials";
import WhyChooseUs from "@/components/WhyChooseUs";
import AboutUs from "@/components/AboutUs";
import LatestBlogs from "@/components/LatestBlogs";
import WorkProcess from "@/components/WorkProcess";
const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
           <AboutUs/>
         
      <FeaturedCategories />
        <WhyChooseUs/>
      
<Testimonials/>

      <LatestBlogs/>
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;