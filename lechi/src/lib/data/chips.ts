import type { Chip } from "@/types";

export const chips: Chip[] = [
  {
    id: "lc-mcu-001",
    name: "LC-MCU-001",
    category: "MCU",
    description: "高性能32位微控制器，适用于工业控制与智能家居应用",
    specs: ["ARM Cortex-M4", "256KB Flash", "64KB RAM", "工作温度 -40°C~85°C"],
  },
  {
    id: "lc-soc-001",
    name: "LC-SoC-001",
    category: "SoC",
    description: "集成Wi-Fi/蓝牙的智能芯片，支持多种物联网协议",
    specs: ["双核处理器", "内置2.4GHz射频", "低功耗设计", "支持OTA升级"],
  },
  {
    id: "lc-asic-001",
    name: "LC-ASIC-001",
    category: "专用芯片",
    description: "针对电机控制优化的专用芯片，集成驱动与保护功能",
    specs: ["三相驱动", "过流/过压保护", "FOC算法硬件加速", "工业级封装"],
  },
];
