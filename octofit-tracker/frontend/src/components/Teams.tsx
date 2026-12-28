import { getJson } from '../api/client.js';
import { CapabilityCard } from './CapabilityCard.js';
import { ResourceList } from './ResourceList.js';

type Team = { _id?: string; name: string; mascot?: string; members: string[] };

const loadTeams = () => getJson<{ teams: Team[] }>('/api/teams').then((data) => data.teams);

export default function Teams() {
  return <CapabilityCard title="Teams" description="Manage teams and members.">
    <ResourceList name="teams" emptyText="No teams created yet." load={loadTeams}
      itemKey={(team) => team._id ?? team.name}
      renderItem={(team) => `${team.name}${team.mascot ? ` (mascot: ${team.mascot})` : ''}: ${team.members.length} ${team.members.length === 1 ? 'member' : 'members'}`} />
  </CapabilityCard>;
}
