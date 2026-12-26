import Container from "@/components/shared/container";
import Heading from "@/components/shared/heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_DATA } from "@/data/faq";

export default function FAQ() {
  return (
    <section id="faq" className="py-16">
      <Container>
        <Heading
          title="Questions? We've got you covered."
          description="From setting up your services to getting jobs booked. Find answers to the most common questions about using Rief to run your business smoothly."
        />

        <Accordion className="border-t border-b">
          {FAQ_DATA.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={`item-${index}`}
              className="py-2"
            >
              <AccordionTrigger className="text-base font-medium hover:no-underline">
                {item.question}
              </AccordionTrigger>

              <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
