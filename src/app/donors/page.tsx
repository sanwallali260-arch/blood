export default function DonorsPage() {
  const donors = [
    { name: "Ali Khan", blood: "A+", location: "Lahore" },
    { name: "Sara Ahmed", blood: "O-", location: "Karachi" },
    { name: "John Doe", blood: "B+", location: "Islamabad" },
  ];

  return (
    <section className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Available Donors</h2>
      <ul className="space-y-4">
        {donors.map((d, i) => (
          <li key={i} className="bg-white p-4 rounded-lg shadow flex justify-between">
            <span className="font-semibold">{d.name}</span>
            <span className="text-red-600">{d.blood}</span>
            <span className="text-gray-600">{d.location}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
