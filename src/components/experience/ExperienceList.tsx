import { type Experience } from "@/config/Experience";
import { ExperienceEntry } from "@/components/landing/Experience";

interface ExperienceListProps {
    experiences: Experience[];
}

export function ExperienceList({ experiences }: ExperienceListProps) {
    if (experiences.length === 0) {
        return (
            <p className="font-mono text-sm text-ink-faint">No experience found.</p>
        )
    }

    return (
        <div className="flex flex-col gap-10">
            {experiences.map((experience, index) => (
                <ExperienceEntry key={experience.company} exp={experience} index={index} />
            ))}
        </div>
    );
}
