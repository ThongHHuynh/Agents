import { Bot, Camera, Factory, Waypoints } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Product = {
  name: string;
  summary: string;
  description: string;
  capabilities: string[];
  useCases: string[];
  icon: LucideIcon;
};

export const products: Product[] = [
  {
    name: "Autonomous Mobile Robot Platform",
    summary: "Indoor AMR platform for warehouse and factory movement.",
    description: "A mobile base concept grounded in mapping, localization, lidar sensing, teleoperation, and hardware status monitoring workflows.",
    capabilities: ["SLAM-ready mapping workflows", "Nav2-style route planning", "Lidar and robot pose context", "Battery and motor readiness monitoring"],
    useCases: ["Internal material movement", "Lab and production floor transport", "Mapping repeatable indoor routes"],
    icon: Bot
  },
  {
    name: "AI Vision Inspection System",
    summary: "Camera-based inspection workflows for quality checks.",
    description: "Vision surfaces for camera streams, inspection overlays, and production review flows that can connect to AI models and operator feedback.",
    capabilities: ["Camera topic visualization", "Inspection overlay UI", "Defect review workflow planning", "Operator-ready status panels"],
    useCases: ["Part presence checks", "Assembly verification", "Visual quality screening"],
    icon: Camera
  },
  {
    name: "Factory Automation Robot",
    summary: "Robotic arms and cell integration for production lines.",
    description: "Automation planning for stations that need robot motion, sensors, safety states, and clear operator control surfaces.",
    capabilities: ["Robot cell workflow design", "Sensor and actuator integration", "Operator controls", "Production status visibility"],
    useCases: ["Pick and place", "Machine tending", "Assisted production steps"],
    icon: Factory
  },
  {
    name: "Custom Robotics Integration",
    summary: "Tailored systems for unique workflows and existing equipment.",
    description: "Custom integration for teams that need robotics software, hardware interfaces, dashboards, or ROS-based automation connected to real operations.",
    capabilities: ["ROS and web UI integration", "Custom hardware interfaces", "Telemetry dashboards", "Prototype-to-pilot support"],
    useCases: ["Legacy equipment integration", "Custom mobile platforms", "Robotics proof-of-concept builds"],
    icon: Waypoints
  }
];
