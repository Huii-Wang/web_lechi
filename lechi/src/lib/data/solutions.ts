import type { Solution } from "@/types";

export const solutions: Solution[] = [
  {
    id: "sol-industrial-001",
    title: "工业电机控制方案",
    category: "工业",
    description: "基于FOC算法的三相电机控制方案，适用于变频器、伺服驱动等应用",
    chipIds: ["lc-asic-001", "lc-mcu-001"],
  },
  {
    id: "sol-smart-home-001",
    title: "智能家居控制方案",
    category: "消费电子",
    description: "完整的智能家居解决方案，支持多协议互联与本地/云端控制",
    chipIds: ["lc-soc-001"],
  },
  {
    id: "sol-bms-001",
    title: "电池管理系统方案",
    category: "新能源",
    description: "高精度BMS方案，支持多串锂电管理、均衡与安全保护",
    chipIds: ["lc-mcu-001"],
  },
];
