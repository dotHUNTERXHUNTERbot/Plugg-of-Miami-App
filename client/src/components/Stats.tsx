const stats = [
  { value: "15,000+", label: "Happy Customers" },
  { value: "500+", label: "Vehicles" },
  { value: "4.9/5", label: "Customer Rating" },
  { value: "#1", label: "In Miami" },
];

export default function Stats() {
  return (
    <section className="py-20 bg-primary text-primary-foreground" data-testid="section-stats">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center" data-testid={`stat-${index}`}>
              <div className="text-4xl md:text-5xl font-bold mb-2" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </div>
              <div className="text-lg opacity-90" data-testid={`text-stat-label-${index}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
