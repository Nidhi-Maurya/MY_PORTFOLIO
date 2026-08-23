// @flow strict
import { servicesData } from "@/utils/data/servicesData";
import Image from "next/image";
import Link from "next/link";
import { BsCheckCircleFill } from "react-icons/bs";
import { FaCode, FaCogs, FaLayerGroup, FaRocket, FaServer, FaTools } from "react-icons/fa";
import developmentLottie from '../../../assets/lottie/development.json';
import AnimationLottie from "../../helper/animation-lottie";
import GlowCard from "../../helper/glow-card";

const iconMap = {
  1: <FaCode className="text-pink-500" size={24} />,
  2: <FaLayerGroup className="text-[#16f2b3]" size={24} />,
  3: <FaServer className="text-violet-400" size={24} />,
  4: <FaRocket className="text-amber-400" size={24} />,
  5: <FaCogs className="text-cyan-400" size={24} />,
  6: <FaTools className="text-rose-400" size={24} />,
};

function Services() {
  return (
    <div id="services" className="relative z-50 border-t my-12 lg:my-24 border-[#25213b] px-2 sm:px-0">
      <Image
        src="/section.svg"
        alt="Hero"
        width={1572}
        height={795}
        className="absolute top-0 -z-10"
        priority
      />

      <div className="flex justify-center -translate-y-[1px]">
        <div className="w-3/4">
          <div className="h-[1px] bg-gradient-to-r from-transparent via-violet-500 to-transparent w-full" />
        </div>
      </div>

      <div className="flex justify-center my-5 lg:py-8">
        <div className="flex items-center">
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
          <span className="bg-[#1a1443] w-fit text-white p-2 px-4 sm:px-5 text-lg sm:text-xl rounded-md font-medium text-center">
            Services I Offer
          </span>
          <span className="w-12 sm:w-24 h-[2px] bg-[#1a1443]"></span>
        </div>
      </div>

      <div className="py-4 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
          {/* Left Side: Professional Illustration Image & Freelance Card */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative lg:sticky lg:top-24">
            <div className="w-full max-w-[280px] sm:max-w-[360px] lg:max-w-none mx-auto">
              <AnimationLottie animationPath={developmentLottie} />
            </div>

            <div className="w-full bg-[#101123] border border-[#2a2e5a] rounded-xl p-4 sm:p-5 mt-2 lg:mt-4 text-center relative overflow-hidden">
              <Image
                src="/blur-23.svg"
                alt="Blur"
                width={1080}
                height={200}
                className="absolute bottom-0 opacity-80 left-0 pointer-events-none"
              />
              <span className="text-[11px] sm:text-xs text-[#16f2b3] bg-[#16f2b3]/10 px-3 py-1 rounded-full border border-[#16f2b3]/20 font-semibold uppercase tracking-wider inline-block mb-2 sm:mb-3">
                Available for Freelancing
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1.5 sm:mb-2">Have a project in mind?</h4>
              <p className="text-xs text-[#d3d8e8] mb-3 sm:mb-4 leading-relaxed">
                I can help you build scalable, responsive web applications from concept to production deployment.
              </p>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:scale-105"
              >
                <span>{"Let's Talk"}</span>
                <BsCheckCircleFill size={14} />
              </Link>
            </div>
          </div>

          {/* Right Side: Services Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {servicesData.map((service) => (
              <GlowCard key={service.id} identifier={`service-${service.id}`}>
                <div className="p-4 sm:p-5 flex flex-col justify-between h-full text-white relative">
                  <Image
                    src="/blur-23.svg"
                    alt="Hero"
                    width={1080}
                    height={200}
                    className="absolute bottom-0 opacity-40 right-0 pointer-events-none"
                  />
                  <div>
                    <div className="flex items-center justify-between mb-2.5 sm:mb-3">
                      <div className="p-2 sm:p-2.5 bg-[#181d3d] rounded-lg border border-[#2a2e5a]">
                        {iconMap[service.id] || <FaCode className="text-pink-500" size={24} />}
                      </div>
                      <span className="text-[10px] text-[#16f2b3] bg-[#16f2b3]/10 px-2 py-0.5 rounded-full border border-[#16f2b3]/20 font-medium">
                        Service
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2 group-hover:text-[#16f2b3] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#d3d8e8] leading-relaxed mb-3 sm:mb-4">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-2 border-t border-[#25213b] pt-2.5 sm:pt-3">
                    <div className="flex flex-wrap gap-1">
                      {service.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] bg-[#181a36] text-[#16f2b3] px-2 py-0.5 rounded border border-[#252a56]"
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
        </div>
      </div>
    </div>
  );
}

export default Services;
