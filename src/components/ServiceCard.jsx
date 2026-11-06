
function ServiceCard({ service, index }) {
  const {
    slug,
    icon,
    title,
    text,
    items,
    featured,
  } = service;

  return (
    <div
      id={slug}
      className={`
        group
        relative
        scroll-mt-24
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-8
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#F2994A]/40
        hover:shadow-2xl

        ${featured ? "lg:col-span-2" : ""}
      `}
    >
      {/* Animated Top Accent */}
      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-0
          bg-[#F2994A]
          transition-all
          duration-500
          group-hover:w-full
        "
      />

      {/* Background Glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          h-40
          w-40
          rounded-full
          bg-[#F2994A]/5
          blur-3xl
          transition-all
          duration-500
          group-hover:bg-[#F2994A]/10
        "
      />

      <div className="relative z-10">

        {/* Header */}
        <div className="flex items-start justify-between">

          {/* Icon */}
          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-xl
              bg-[#0C4059]/5
              text-[#0C4059]
              transition-all
              duration-500
              group-hover:scale-110
              group-hover:bg-[#0C4059]
              group-hover:text-[#F2994A]
            "
          >
            <span className="material-symbols-outlined text-3xl">
              {icon}
            </span>
          </div>

          {/* Number */}
          <span
            className="
              text-4xl
              font-black
              leading-none
              text-gray-100
              transition-colors
              duration-500
              group-hover:text-[#F2994A]/20
            "
          >
            {String(index + 1).padStart(2, "0")}
          </span>

        </div>

        {/* Title */}
        <h3
          className="
            mt-7
            text-2xl
            font-bold
            leading-tight
            text-[#0C4059]
            transition-colors
            duration-300
            group-hover:text-[#F2994A]
          "
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className="
            mt-4
            text-sm
            leading-7
            text-gray-600
          "
        >
          {text}
        </p>

        {/* Service Items */}
        {items && items.length > 0 && (
          <div className="mt-7 border-t border-gray-100 pt-6">

            <p
              className="
                mb-4
                text-xs
                font-bold
                uppercase
                tracking-[0.18em]
                text-gray-400
              "
            >
              What We Provide
            </p>

            <ul className="space-y-3">

              {items.map((item) => (
                <li
                  key={item}
                  className="
                    flex
                    items-center
                    gap-3
                    text-sm
                    font-semibold
                    text-[#0C4059]
                  "
                >
                  {/* Check Icon */}
                  <span
                    className="
                      flex
                      h-5
                      w-5
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#F2994A]/10
                      text-[#F2994A]
                      transition-all
                      duration-300
                      group-hover:bg-[#F2994A]
                      group-hover:text-white
                    "
                  >
                    <span className="material-symbols-outlined text-sm">
                      check
                    </span>
                  </span>

                  <span>{item}</span>
                </li>
              ))}

            </ul>

          </div>
        )}

      </div>

      {/* Bottom Animated Line */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          bg-[#F2994A]
          transition-all
          duration-500
          group-hover:w-full
        "
      />

    </div>
  );
}

export default ServiceCard;

