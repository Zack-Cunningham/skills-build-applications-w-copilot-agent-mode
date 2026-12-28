import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { ResourceList } from './ResourceList.js';

type Activity = { _id?: string; type: string; minutes: number; points: number };

const loadActivities = () => getJson<{ activities: Activity[] }>('/api/activities').then((data) => data.activities);

export default function Activities() {
  return <CapabilityCard title="Activities" description="Track student activity minutes and points.">
    <ResourceList name="activities" emptyText="No activities recorded yet." load={loadActivities}
      itemKey={(activity) => activity._id ?? `${activity.type}-${activity.minutes}`}
      renderItem={(activity) => `${activity.type}: ${activity.minutes} minutes, ${activity.points} points`} />
  </CapabilityCard>;
}
