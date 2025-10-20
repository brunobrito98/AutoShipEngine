import Header from '../Header';

export default function HeaderExample() {
  return <Header onCalculateClick={() => console.log('Calculate clicked')} />;
}
