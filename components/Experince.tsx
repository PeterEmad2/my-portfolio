import Image from "next/image";
import { workExperience } from "@/data";
import { Button } from "./ui/moving-border";

const Experience = () => {
  return (
    <div className="py-20 w-full" id="experience">
      <h1 className="font-bold text-4xl md:text-5xl text-center">
        My <span className="text-purple">work experience</span>
      </h1>

      <div className="max-w-7xl mx-auto mt-12 grid lg:grid-cols-4 grid-cols-1 gap-6 md:gap-10 px-5">
        {workExperience.map((card) => (
          <Button
            key={card.id}
            as="div"
            duration={10000 + card.id * 2200}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundImage:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem * 0.96)`,
            }}
            className="flex-1 text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex flex-col lg:flex-row lg:items-center p-6 md:p-5 lg:p-10 gap-4">
              <Image
                src={card.thumbnail}
                alt={card.title}
                width={128}
                height={128}
                className="lg:w-32 md:w-20 w-16 h-auto mx-auto lg:mx-0"
              />
              <div className="lg:ms-5 text-center lg:text-start">
                <h2 className="text-xl md:text-2xl font-bold">{card.title}</h2>
                <p className="text-white-100 mt-3 font-bold text-sm md:text-base leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Experience;
