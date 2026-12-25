import SectionTitle from "./sectionTitle";
import FeatureCard from "./featureCard";
import { program } from "../data/program";

export default function Program() {
  return (
    <section id="programme" className="mx-auto max-w-[1152px] px-4 py-[72px] lg:py-[88px]">
      <SectionTitle
        kicker="Le programme"
        title="Apprendre, pratiquer, livrer."
        text="Trois temps forts, un même objectif : rendre chaque étudiant autonome."
      />

      <div className="mt-9 grid gap-5 md:grid-cols-3">
        {program.map((item) => (
          <FeatureCard
            key={item.id}
            number={item.number}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
}
