interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const cohortMember: CohortMember = {
  name: "Alex Akili",
  location: "Nairobi, Kenya",
  goals: [
    "build full-stack applications with the MERN stack",
    "master TypeScript and backend architecture",
    "ship real-world projects with my cohort"
  ],
  githubUrl: "https://github.com/akilialex"
};

function introduce(member: CohortMember): string {
  const formattedGoals =
    member.goals.length > 1
      ? `${member.goals.slice(0, -1).join(", ")}, and ${member.goals[member.goals.length - 1]}`
      : member.goals[0] ?? "grow as a software engineer";

  return `Hi, I'm ${member.name} from ${member.location}, and my goals in this cohort are to ${formattedGoals}.`;
}

console.log(introduce(cohortMember));