import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FaReact } from "react-icons/fa";
import { LuGraduationCap } from "react-icons/lu";
import corpcommentImg from "@/public/corpcomment.png";
import mccall from "@/public/mccall.png";
import wordanalyticsImg from "@/public/wordanalytics.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    title: "Graduated Northern Michigan University",
    location: "Marquette, MI",
    description:
      "Bachelor of Science in Business Computer Information Systems.",
    icon: React.createElement(LuGraduationCap),
    date: "2008-2012",
  },
  {
    title: "Computer Technician - Peninsula InfoMed",
    location: "Marquette, MI",
    description:
      "Internship transitioned to full-time Computer Technician role after graduation. Supported over 25 practices.",
    icon: React.createElement(CgWorkAlt),
    date: "2010-2015",
  },
  {
    title: "Remote Client Technology Technician - Mt. Hood Community College",
    location: "Gresham, OR",
    description:
      "First point-of-contact for administration, staff, faculty, and students. Account access and security, software troubleshooting, hardware, and classroom support. ",
    icon: React.createElement(CgWorkAlt),
    date: "2016 - 2018",
  },
  {
    title: "IT Technician - Upper Peninsula Health Plan",
    location: "Marquette, MI",
    description:
      "Software and hardware technician for healthcare office supporting approximately 55,000 members",
    icon: React.createElement(CgWorkAlt),
    date: "2019-2022",
  },
  {
    title: "IT Administrator - Return LLC.",
    location: "Remote",
    description:
      "Remote IT Administrator for Return LLC., a passionate team specializing in sustainable, regenerative soil products.",
    icon: React.createElement(CgWorkAlt),
    date: "2023-2024",
  },
  {
    title: "Data-Entry / Data Quality Analyst - Able Medical",
    location: "Remote",
    description:
      "Entered manufacturing time sequences into MS Dynamics GP prior to ERP migration. Maintain accuracy and quality of data.",
    icon: React.createElement(CgWorkAlt),
    date: "2024-Present",
  },
] as const;

export const projectsData = [
  /*{
    title: "CorpComment",
    description:
      "I worked as a full-stack developer on this startup project for 2 years. Users can give public feedback to companies.",
    tags: ["React", "Next.js", "MongoDB", "Tailwind", "Prisma"],
    imageUrl: corpcommentImg,
  },*/
  {
    title: "McCall Impact Assessment",
    description:
      "This map illustrates runoff potential for wetlands in and around McCall, Idaho.",
    tags: ["ArcGIS Pro", "ArcGIS Online", "web maps"],
    imageUrl: mccall,
    linkUrl:"https://arcg.is/1yrqSe4",
  },
  {
    title: "Word Analytics",
    description:
      "A public web app for quick analytics on text. It shows word count, character count and social media post limits.",
    tags: ["React", "Next.js", "SQL", "Tailwind", "Framer"],
    imageUrl: wordanalyticsImg,
    linkUrl:"",
  },

] as const;

export const skillsData = [
  "ArcGIS",
  "ArcGIS Online",
  "QGIS",
  "PostGIS/PostgreSQL",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "Git",
  "Scripting",
  "Windows/Windows Server",
  "MacOS",
  "SCCM and various other administrative tools",
] as const;
