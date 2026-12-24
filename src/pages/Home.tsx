import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/sections/HeroSection';
import FeaturesSection from '../components/sections/FeaturesSection';
import WorkflowSection from '../components/sections/WorkflowSection';
import TestimonialsSection from '../components/sections/TestimonialsSection';
import SignupSection from '../components/sections/SignupSection';
export default function Home(){return <><a className="skip" href="#content">Skip to content</a><Header/><main id="content"><HeroSection/><FeaturesSection/><WorkflowSection/><section className="shell section four" aria-label="Statistics"><p>Faster to a first real insight</p><p>Saved per team, every week</p><p>Ingestion pipeline uptime</p><p>Native sources and sinks</p></section><TestimonialsSection/><SignupSection/></main><Footer/></>}
