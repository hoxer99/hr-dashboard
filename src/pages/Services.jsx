import ServiceCard from "../components/cards/ServiceCard";
import FeatureCard from "../components/cards/FeatureCard";

import services from "../data/services";
import features from "../data/features";

function Services() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Services</h1>

      <p className="text-gray-500 mt-2">
        Lorem ipsum dolor sit amet
      </p>

      {/* Large Cards */}
      <div className="mt-8 flex gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            title={service.title}
            color={service.color}
            icon={service.icon}
          />
        ))}
      </div>

      {/* Small Cards */}
      <div className="mt-6 grid grid-cols-6 gap-4">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            icon={feature.icon}
          />
        ))}
      </div>
    </div>
  );
}

export default Services;