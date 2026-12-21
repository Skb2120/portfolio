const now = new Date().toISOString();

export const demoAdminSkills = [
  { id: 'demo-skill-cpp', name: 'C/C++', category: 'Embedded & Firmware', level: 95, description: 'Production firmware for microcontrollers and embedded Linux.', display_order: 1 },
  { id: 'demo-skill-freertos', name: 'FreeRTOS', category: 'Embedded & Firmware', level: 90, description: 'Real-time task design, scheduling, and synchronization.', display_order: 2 },
  { id: 'demo-skill-firmware', name: 'Firmware Architecture', category: 'Embedded & Firmware', level: 90, description: 'Maintainable firmware architecture and hardware abstraction.', display_order: 3 },
  { id: 'demo-skill-esp32', name: 'ESP32 / ESP32-S3', category: 'Microcontrollers', level: 95, description: 'Wi-Fi and Bluetooth microcontroller development.', display_order: 4 },
  { id: 'demo-skill-stm32', name: 'STM32 Cortex-M', category: 'Microcontrollers', level: 90, description: 'STM32 peripheral, DMA, and low-power development.', display_order: 5 },
  { id: 'demo-skill-rp2040', name: 'RP2040', category: 'Microcontrollers', level: 85, description: 'Dual-core microcontroller applications and PIO.', display_order: 6 },
  { id: 'demo-skill-mqtt', name: 'MQTT', category: 'Connectivity & Protocols', level: 95, description: 'Reliable device messaging and telemetry.', display_order: 7 },
  { id: 'demo-skill-lora', name: 'LoRaWAN', category: 'Connectivity & Protocols', level: 90, description: 'Low-power long-range wireless device networks.', display_order: 8 },
  { id: 'demo-skill-kicad', name: 'PCB Design (KiCad)', category: 'Hardware Design', level: 90, description: 'Schematic capture and multilayer PCB layout.', display_order: 9 },
  { id: 'demo-skill-schematic', name: 'Schematic Capture', category: 'Hardware Design', level: 95, description: 'Circuit design, review, and documentation.', display_order: 10 },
  { id: 'demo-skill-node', name: 'Node.js', category: 'Cloud & Backend', level: 80, description: 'REST APIs and connected product backends.', display_order: 11 },
  { id: 'demo-skill-postgres', name: 'PostgreSQL', category: 'Cloud & Backend', level: 80, description: 'Relational data modeling and SQL.', display_order: 12 },
  { id: 'demo-skill-react', name: 'React', category: 'Web & Mobile', level: 85, description: 'Responsive interfaces and portfolio dashboards.', display_order: 13 },
  { id: 'demo-skill-tailwind', name: 'Tailwind CSS', category: 'Web & Mobile', level: 90, description: 'Responsive component styling and design systems.', display_order: 14 }
];

export const demoAdminProjects = [
  {
    id: 'demo-environment-monitor',
    title: 'Connected Environment Monitor',
    short_description: 'Low-power indoor air and climate monitoring node.',
    description: 'A connected sensor concept with on-device filtering and MQTT telemetry.',
    domain: 'IoT',
    tech_stack: ['ESP32', 'Embedded C', 'MQTT'],
    image_url: '/projects/environment-monitor.svg',
    featured: true,
    created_at: now
  },
  {
    id: 'demo-lorawan-tracker',
    title: 'LoRaWAN Asset Tracker',
    short_description: 'Battery-conscious tracking device concept for remote equipment.',
    description: 'A tracking concept exploring GNSS sampling, deep sleep, and LoRaWAN uplinks.',
    domain: 'Wireless',
    tech_stack: ['STM32', 'LoRaWAN', 'GNSS'],
    image_url: '/projects/lorawan-tracker.svg',
    featured: false,
    created_at: now
  },
  {
    id: 'demo-energy-monitor',
    title: 'Smart Energy Monitor',
    short_description: 'Connected power monitoring concept with local processing.',
    description: 'A power monitoring concept that summarizes measurements on-device.',
    domain: 'Embedded',
    tech_stack: ['STM32', 'C/C++', 'Modbus'],
    image_url: '/projects/energy-monitor.svg',
    featured: false,
    created_at: now
  }
];

export const demoAdminServices = [
  { id: 'demo-service-firmware', title: 'Custom Firmware Development', description: 'Bare-metal to RTOS firmware for microcontrollers, optimized for reliability and power efficiency.', domain: 'Embedded', tech_stack: ['C/C++', 'FreeRTOS', 'Zephyr'], availability: true, price: 'From $2,500', features: ['Bootloader & OTA', 'Power Optimization', 'Security Hardening'], timeline: '4–8 weeks', display_order: 1 },
  { id: 'demo-service-iot', title: 'IoT System Architecture', description: 'End-to-end IoT solutions from sensor hardware to cloud services and dashboards.', domain: 'IoT', tech_stack: ['MQTT', 'LoRaWAN', 'AWS IoT'], availability: true, price: 'From $5,000', features: ['Device Provisioning', 'Telemetry Pipeline', 'Edge Computing'], timeline: '6–12 weeks', display_order: 2 },
  { id: 'demo-service-pcb', title: 'PCB Design & Prototyping', description: 'Schematic capture, PCB layout, and prototype bring-up for embedded products.', domain: 'Hardware', tech_stack: ['KiCad', 'Altium', 'JLCPCB'], availability: true, price: 'From $1,500', features: ['High-speed Design', 'EMI Review', 'BOM Optimization'], timeline: '3–6 weeks', display_order: 3 },
  { id: 'demo-service-wireless', title: 'BLE & Wireless Connectivity', description: 'Bluetooth Low Energy, Thread, Matter, and custom RF connectivity.', domain: 'Wireless', tech_stack: ['nRF Connect', 'Zephyr', 'ESP-IDF'], availability: true, price: 'From $3,000', features: ['Mesh Networking', 'OTA Updates', 'Power Tuning'], timeline: '4–8 weeks', display_order: 4 },
  { id: 'demo-service-dashboard', title: 'IoT Dashboard Development', description: 'Device management dashboards with telemetry, alerts, and analytics.', domain: 'Software', tech_stack: ['React', 'Node.js', 'PostgreSQL'], availability: true, price: 'From $3,500', features: ['Device Fleet View', 'Real-time Charts', 'Role-based Access'], timeline: '4–6 weeks', display_order: 5 },
  { id: 'demo-service-security', title: 'Embedded Security Review', description: 'Security assessment and hardening for connected embedded devices.', domain: 'Security', tech_stack: ['Secure Boot', 'ARM TrustZone', 'mbedTLS'], availability: true, price: 'From $4,000', features: ['Threat Modeling', 'Secure Boot Review', 'Hardening Plan'], timeline: '3–5 weeks', display_order: 6 }
];

export const demoDashboardMetrics = {
  totalSkills: demoAdminSkills.length,
  totalProjects: demoAdminProjects.length,
  totalServices: demoAdminServices.length,
  totalMessages: 0,
  unreadMessages: 0
};

export function paginateDemoItems(items, query = {}, searchableFields = []) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(500, Math.max(1, Number.parseInt(query.limit, 10) || 20));
  const search = String(query.search || '').trim().toLowerCase();
  const category = String(query.category || '').trim();
  const domain = String(query.domain || '').trim();
  let filtered = items.filter(item => {
    if (category && category !== 'all' && item.category !== category) return false;
    if (domain && domain !== 'all' && item.domain !== domain) return false;
    return !search || searchableFields.some(field => String(item[field] || '').toLowerCase().includes(search));
  });

  const sort = String(query.sort || 'display_order');
  const descending = sort.startsWith('-');
  const sortKey = descending ? sort.slice(1) : sort;
  if (sortKey) {
    filtered = [...filtered].sort((a, b) => {
      const left = a[sortKey] ?? '';
      const right = b[sortKey] ?? '';
      return (left > right ? 1 : left < right ? -1 : 0) * (descending ? -1 : 1);
    });
  }

  const total = filtered.length;
  return {
    data: filtered.slice((page - 1) * limit, page * limit),
    meta: { page, limit, total, total_pages: Math.max(1, Math.ceil(total / limit)) }
  };
}
