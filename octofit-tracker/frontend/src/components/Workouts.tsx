import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { ResourceList } from './ResourceList.js';

type Suggestion = { _id?: string; title: string; reason: string; minutes?: number; difficulty?: string };

// The app has no sign-in yet, so suggestions are shown for a seeded demo user.
const userEmail = 'mona@example.com';

const loadSuggestions = () => getJson<{ suggestions: Suggestion[] }>(`/api/workouts/suggestions/${encodeURIComponent(userEmail)}`)
  .then((data) => data.suggestions);

export default function Workouts() {
  return <CapabilityCard title="Workout suggestions" description={`Recommended for ${userEmail} from activity patterns.`}>
    <ResourceList name="workout suggestions" emptyText="No workout suggestions yet." load={loadSuggestions}
      itemKey={(suggestion) => suggestion._id ?? suggestion.title}
      renderItem={(suggestion) => <>
        <h3 className="h6">{suggestion.title}</h3>
        {suggestion.minutes !== undefined && <p className="mb-1">{suggestion.minutes} minutes, {suggestion.difficulty}</p>}
        <p className="mb-0">{suggestion.reason}</p>
      </>} />
  </CapabilityCard>;
}
