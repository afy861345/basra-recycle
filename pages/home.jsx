import Layout from '../components/Layout';
import Hero from '../components/sections/Hero';
import Products from '../components/sections/Products';
import Experience from '../components/sections/Experience';
import Vision from '../components/sections/Vision';
import Contact from '../components/sections/Contact';
import StarsCanvas from '../components/Stars';

const Home = () => {
  return (
    <Layout>
      <div className="-mx-3 -my-3 sm:-mx-4 sm:-my-4">
        <Hero />
        <Vision />
        <Contact/>
        {/* <Products />
        
        <Experience/>
        <Contact/>
        <StarsCanvas/> */}
      </div>
    </Layout>
  )
}

export default Home