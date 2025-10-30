const stats = [
  { value: "25+", label: "Premium Vehicles" },
  { value: "24/7", label: "Concierge" },
  { value: "100%", label: "Fully Insured" },
];

export default function Stats() {
  return (
    <section className="py-16 bg-background" data-testid="section-stats">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-5xl font-bold mb-3 text-foreground" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-lg text-muted-foreground" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
