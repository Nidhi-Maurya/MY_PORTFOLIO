// @flow strict
import { servicesData } from "@/utils/data/servicesData";
import Link from "next/link";
import { BsCheckCircleFill } from "react-icons/bs";
import {
  FaCode,
  FaCogs,
  FaLayerGroup,
  FaRocket,
  FaServer,
  FaTools,
} from "react-icons/fa";
import GlowCard from "../../helper/glow-card";

const iconMap = {
  1: <FaCode className="text-pink-500" size={32} />,
  2: <FaLayerGroup className="text-[#16f2b3]" size={32} />,
  3: <FaServer className="text-violet-400" size={32} />,
  4: <FaRocket className="text-amber-400" size={32} />,
  5: <FaCogs className="text-cyan-400" size={32} />,
  6: <FaTools className="text-rose-400" size={32} />,
};

function Services() {
  return (
    <div
      id="services"
      className="relative z-50 border-t my-12 lg:my-24 border-[#25213b]"
    >
      <div className="w-[100px] h-[100px] bg-violet-100 rounded-full absolute top-6 left-[42%] translate-x-1/2 filter blur-3xl opacity-20"></div>

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-5 text-xl rounded-md font-medium">
            Services I Offer
          </span>
          <span className="w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6">
        {servicesData.map((service) => (
          <GlowCard key={service.id} identifier={`service-${service.id}`}>
            <div className="p-5 flex flex-col justify-between h-full min-h-[260px] text-white relative">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-[#181d3d] rounded-lg border border-[#2a2e5a]">
                    {iconMap[service.id] || (
                      <FaCode className="text-pink-500" size={32} />
                    )}
                  </div>
                  <span className="text-xs text-[#16f2b3] bg-[#16f2b3]/10 px-2.5 py-1 rounded-full border border-[#16f2b3]/20 font-medium">
                    Freelance
                  </span>
                </div>
                <h3 className="text-lg lg:text-xl font-semibold text-white mb-2 group-hover:text-[#16f2b3] transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[#d3d8e8] leading-relaxed mb-4">
                  {service.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[#25213b] pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] bg-[#181a36] text-[#16f2b3] px-2 py-0.5 rounded border border-[#252a56]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </GlowCard>
        ))}
      </div>

      <div className="flex justify-center mt-8 lg:mt-12">
        <Link
          className="flex items-center gap-2 hover:gap-4 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-10 py-3 md:py-4 text-center text-xs md:text-sm font-medium uppercase tracking-wider text-white no-underline transition-all duration-200 ease-out hover:text-white hover:no-underline md:font-semibold"
          role="button"
          href="#contact"
        >
          <span>Hire Me </span>
          <BsCheckCircleFill size={18} />
        </Link>
      </div>
    </div>
  );
}

export default Services;
