function LeadershipTeam() {
  const team = [
    {
      name: "Denis Stephen Ngaiza",
      position: "Managing Director",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      name: "Bruno David Nungu",
      position: "Operations Manager",
      image: "https://randomuser.me/api/portraits/men/45.jpg",
    },
    {
      name: "David Cuthbert Nungu",
      position: "Sales & Marketing Officer",
      image: "https://randomuser.me/api/portraits/men/57.jpg",
    },
    {
      name: "Filbert David Nungu",
      position: "Finance & Administration Officer",
      image: "https://randomuser.me/api/portraits/men/68.jpg",
    },
  ];

  return (
    <section className="bg-[#f8f8f8] py-24">
      <div className="mx-auto max-w-7xl px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-[#0C4059]">
            Leadership Team
          </span>

          <h2 className="mt-4 text-5xl font-bold text-[#0C4059]">
            Meet Our Leadership
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-gray-600">
            Our experienced leadership team is committed to delivering
            professional electrical, renewable energy, and security solutions
            while maintaining the highest standards of quality, safety, and
            customer satisfaction.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member) => (
            <div
              key={member.name}
              className="group overflow-hidden rounded-xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Member Image */}
              <div className="h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Member Information */}
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold text-[#0C4059]">
                  {member.name}
                </h3>

                <p className="mt-2 font-semibold text-[#F2994A]">
                  {member.position}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default LeadershipTeam;

