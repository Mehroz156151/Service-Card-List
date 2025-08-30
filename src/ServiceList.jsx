import React from "react";
import ServiceCard from "./ServiceCard";
import { FaPaintBrush, FaSearch, FaBullhorn, FaMobileAlt, FaCode, FaChartLine, FaCloud, FaShieldAlt } from "react-icons/fa";

const iconMap = {
  "Web Design": <FaPaintBrush />,
  "SEO Optimization": <FaSearch />,
  "Digital Marketing": <FaBullhorn />,
  "UI/UX Design": <FaMobileAlt />,
  "Web Development": <FaCode />,
  "Analytics & Reporting": <FaChartLine />,
  "Cloud Services": <FaCloud />,
  "Cybersecurity": <FaShieldAlt />
};

const ServiceList = () => {
  const services = [
    { title: "Web Design", description: "We build modern, responsive websites tailored to your brand." },
    { title: "SEO Optimization", description: "Improve your website's visibility on search engines." },
    { title: "Digital Marketing", description: "Grow your audience through online campaigns." },
    { title: "UI/UX Design", description: "Create user-friendly interfaces for apps and websites." },
    { title: "Web Development", description: "Develop robust websites and web applications." },
    { title: "Analytics & Reporting", description: "Track your performance and make data-driven decisions." },
    { title: "Cloud Services", description: "Leverage cloud solutions for scalability and flexibility." },
    { title: "Cybersecurity", description: "Protect your business with top-notch security solutions." },
  ];

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "25px"
    }}>
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          description={service.description}
          icon={iconMap[service.title]}
        />
      ))}
    </div>
  );
};

export default ServiceList;
