import { Link } from 'react-router-dom';
import { CapabilityCard } from './CapabilityCard.js';

export default function NotFound() {
  return <CapabilityCard title="Page not found" description="There is no page at this address.">
    <Link to="/activities" className="btn btn-primary">Go to Activities</Link>
  </CapabilityCard>;
}
