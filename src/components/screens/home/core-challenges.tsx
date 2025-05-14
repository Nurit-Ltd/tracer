import Image from "next/image";

// Define the type for our challenge data
interface CoreChallenge {
  id: string;
  number: string;
  title: string;
  description: string;
  imageUrl: string;
}

// Sample challenge data
const challenges: CoreChallenge[] = [
  {
    id: "challenge-1",
    number: "01",
    title: "Information lost between teams",
    description:
      "Metadata and crucial context get lost during handovers—leading to confusion, rework, and slower collaboration",
    imageUrl: "/images/core-challenge.png",
  },
  {
    id: "challenge-2",
    number: "02",
    title: "Siloed knowledge and expertise",
    description:
      "Critical insights remain trapped in individual teams, making it difficult to leverage collective knowledge effectively",
    imageUrl: "/images/core-challenge.png",
  },
  {
    id: "challenge-3",
    number: "03",
    title: "Inefficient resource allocation",
    description:
      "Without clear visibility into team capacity and workload, organizations struggle to optimize resource distribution",
    imageUrl: "/images/core-challenge.png",
  },
  {
    id: "challenge-4",
    number: "04",
    title: "Delayed decision making",
    description:
      "Lack of real-time insights and fragmented communication channels slow down critical business decisions",
    imageUrl: "/images/core-challenge.png",
  },
];

// Challenge Card Component
const ChallengeCard = ({ challenge }: { challenge: CoreChallenge }) => {
  return (
    <div className="md:flex">
      <div className="traking-[-9px] border border-b-0 border-[#404040] font-chakra-petch text-[40px] md:w-44 md:border-0 md:text-center md:text-[112px]">
        <span className="inline-block w-20 border-r border-[#404040] p-2 text-center md:hidden">
          {challenge.number}
        </span>
        <span className="hidden md:inline">{challenge.number}</span>
      </div>
      <div className="flex-1 border-x border-b border-t lg:border-t-0 border-[#404040] lg:border-b-0">
        <div className="m-4 border border-[#404040]">
          <Image
            width={477}
            height={259}
            src={challenge.imageUrl}
            alt={challenge.title}
          />
        </div>
        <div className="space-y-2 border-t border-[#404040] px-4 pb-16 pt-4">
          <h2 className="text-[clamp(1.25rem,5vw,2rem)] leading-none">
            {challenge.title}
          </h2>
          <p>{challenge.description}</p>
        </div>
      </div>
    </div>
  );
};

const CoreChallengeSection = () => {
  return (
    <section className="bg-foreground py-6 text-background">
      <h2 className="mx-auto mb-4 max-w-[1440px] pl-4 text-[clamp(1.25rem,5vw,2rem)] leading-none lg:pl-0">
        Most organizations face <br className="block lg:hidden" /> the same core
        challenges
      </h2>
      <div className="relative mx-auto max-w-[1440px] border-[#404040] px-4 lg:border-y lg:border-l 1440:px-0">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-0">
          {challenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreChallengeSection;
