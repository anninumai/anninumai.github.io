import PortfolioV2Home, { metadata } from './v2/page';
import V2Layout from './v2/layout';

export { metadata };

export const dynamic = 'force-static';

export default function Home() {
  return <V2Layout><PortfolioV2Home /></V2Layout>;
}
