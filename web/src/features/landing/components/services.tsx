import Container from "@/components/shared/container";
import Heading from "@/components/shared/heading";
import { SERVICE_FLEXIBILITY, SERVICE_LOCATIONS } from "@/data/services";

export default function Services() {
  return (
    <section className="py-16">
      <Container>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <Heading
              title="Price it your way"
              description="No rigid templates or industry dropdowns. Every service uses the
                pricing model that makes sense to your clients."
              size="md"
            />
            <div className="divide-y border-t border-b">
              {SERVICE_FLEXIBILITY.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-center gap-4 py-4"
                >
                  <h3 className="text-lg font-medium">{service.title}</h3>
                  <p className="text-end font-semibold text-xl">
                    {service.price}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <Heading
              title="Work anywhere"
              description="Set the location per service. Rief only asks your client for
                their address when the job happens at their place."
              size="md"
            />
            <div className="divide-y border-t border-b">
              {SERVICE_LOCATIONS.map((service) => (
                <div
                  key={service.id}
                  className="flex justify-between items-center gap-4 py-4"
                >
                  <h3 className="text-lg font-medium">{service.title}</h3>
                  <p className="text-end text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
