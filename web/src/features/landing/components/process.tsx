import Container from "@/components/shared/container";
import Heading from "@/components/shared/heading";
import { PROCESS_STEPS } from "@/data/process";

export default function Process() {
  return (
    <section id="process" className="py-16 bg-sidebar">
      <Container>
        <Heading
          title="From first enquiry to confirmed booking"
          description="You never write a quote by hand. Clients never create an account."
        />
        <div className="divide-y border-t border-b">
          {PROCESS_STEPS.map((step, index) => (
            <div
              key={step.id}
              className="flex flex-col md:grid grid-cols-[1fr_1fr] gap-2 py-4"
            >
              <h3 className="text-xl font-medium">
                {index + 1}. {step.title}
              </h3>
              <p className="text-start text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
