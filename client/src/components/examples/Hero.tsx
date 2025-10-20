import Hero from '../Hero';

export default function HeroExample() {
  return <Hero onCalculateClick={() => console.log('Calculate clicked')} />;
}
