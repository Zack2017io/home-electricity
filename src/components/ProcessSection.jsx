const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Deep dive into technical requirements, constraints, and stakeholder objectives.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Advanced CAD modeling and system architecture developed by senior engineers.",
  },
  {
    number: "03",
    title: "Execution",
    description:
      "Precision implementation on-site using specialized equipment and certified teams.",
  },
  {
    number: "04",
    title: "Delivery",
    description:
      "Rigorous testing, final sign-off, and comprehensive hand-over documentation.",
  },
];


function ProcessSection() {
  return (
    <section className="bg-surface-container py-section-padding-desktop overflow-hidden">

      <div className="px-edge-margin max-w-container-max mx-auto">


        <div className="
          flex
          flex-col
          md:flex-row
          md:items-end
          justify-between
          mb-16
          gap-8
        ">

          <div className="max-w-xl">

            <h2 className="font-headline-lg text-headline-lg text-deep-navy mb-4">
              Execution Protocol
            </h2>


            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Our standardized four-step methodology ensures project integrity
              from initial concept to final deployment.
            </p>

          </div>


          <div className="
            font-label-caps
            text-label-caps
            text-deep-navy/20
            text-8xl
            leading-none
            select-none
            hidden
            lg:block
          ">
            01-04
          </div>

        </div>



        <div className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-4
          gap-gutter
          relative
        ">


          <div className="
            hidden
            lg:block
            absolute
            top-16
            left-0
            w-full
            h-px
            bg-outline/20
          ">
          </div>



          {steps.map((step,index)=>(

            <div
              key={index}
              className="
                relative
                z-10
                group
              "
            >

              <div className="
                w-16
                h-16
                rounded-full
                bg-deep-navy
                text-safety-white
                flex
                items-center
                justify-center
                mb-8
                border-4
                border-surface-container

                group-hover:bg-electric-amber
                transition-colors
                duration-300
              ">

                <span className="font-headline-md">
                  {step.number}
                </span>

              </div>


              <h4 className="
                font-headline-md
                text-headline-md
                text-deep-navy
                mb-2
              ">
                {step.title}
              </h4>


              <p className="
                font-body-md
                text-body-md
                text-on-surface-variant
              ">
                {step.description}
              </p>


            </div>

          ))}


        </div>

      </div>

    </section>
  );
}


export default ProcessSection;