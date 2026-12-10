import {
  MediaAsset,
  SoftwareRelease,
  LeadRequest,
  SupportTicket,
  LicenseRecord,
} from './bwp-domain';

export const IMAGE_PATHS = {
  hero3d: '/images/bwp_infradesign_3d_editor_hero_1796924474542.jpg',
  rfHeatmap: '/images/bwp_rf_heatmap_blueprint_1796924475292.jpg',
  topologyRack: '/images/bwp_network_topology_rack_1796924476073.jpg',
  hospitality: '/images/industry_hospitality_resort_1796924476528.jpg',
  corporate: '/images/industry_corporate_tower_1796924477448.jpg',
  industrial: '/images/industry_industrial_logistics_1796924477674.jpg',
};

export interface ProfessionalProfile {
  id: string;
  roleEs: string;
  roleEn: string;
  applicationEs: string;
  applicationEn: string;
  detailEs: string;
  detailEn: string;
  targetModuleSlug: string;
}

export const PROFESSIONALS_LIST: ProfessionalProfile[] = [
  {
    id: 'sys-eng',
    roleEs: 'Ingenieros de sistemas',
    roleEn: 'Systems Engineers',
    applicationEs: 'Diseño de infraestructura IT',
    applicationEn: 'IT infrastructure design',
    detailEs: 'Modelado integral de cuartos de servidores, distribución de racks, nodos de red y enlaces troncales por nivel.',
    detailEn: 'End-to-end modeling of server rooms, rack distribution, network nodes, and backbone links per floor.',
    targetModuleSlug: 'network-design',
  },
  {
    id: 'net-eng',
    roleEs: 'Ingenieros de redes',
    roleEn: 'Network Engineers',
    applicationEs: 'Topologías, conectividad y cableado',
    applicationEn: 'Topologies, connectivity & cabling',
    detailEs: 'Asignación puerto a puerto, cálculo de metraje Ethernet Cat6/Cat6A, enlaces de fibra óptica y presupuesto PoE.',
    detailEn: 'Port-to-port assignment, Cat6/Cat6A cable distance metering, fiber optic trunks, and PoE budget calculation.',
    targetModuleSlug: 'network-design',
  },
  {
    id: 'telecom-eng',
    roleEs: 'Ingenieros de telecomunicaciones',
    roleEn: 'Telecommunications Engineers',
    applicationEs: 'Planificación de comunicaciones',
    applicationEn: 'Communications planning',
    detailEs: 'Distribución vertical y horizontal de MDF/IDF, canalizaciones y cobertura radioeléctrica multipiso.',
    detailEn: 'Vertical and horizontal MDF/IDF distribution, pathway routing, and multi-floor radio coverage.',
    targetModuleSlug: 'wifi-planning',
  },
  {
    id: 'elec-eng',
    roleEs: 'Ingenieros electrónicos',
    roleEn: 'Electronics Engineers',
    applicationEs: 'Distribución de dispositivos electrónicos',
    applicationEn: 'Electronic device distribution',
    detailEs: 'Ubicación de sensores, controladores, cerraduras electrónicas, lectores de acceso y periféricos IP.',
    detailEn: 'Placement of sensors, controllers, smart locks, card readers, and IP peripherals.',
    targetModuleSlug: 'access-control',
  },
  {
    id: 'architects',
    roleEs: 'Arquitectos',
    roleEn: 'Architects',
    applicationEs: 'Coordinación de instalaciones tecnológicas',
    applicationEn: 'Technology installation coordination',
    detailEs: 'Integración temprana de espacios técnicos, cuartos IDF y reservas de infraestructura sobre el plano arquitectónico.',
    detailEn: 'Early integration of technical rooms, IDF closets, and infrastructure pathways directly over architectural floor plans.',
    targetModuleSlug: '2d-design',
  },
  {
    id: 'power-eng',
    roleEs: 'Ingenieros eléctricos',
    roleEn: 'Electrical Engineers',
    applicationEs: 'Coordinación de alimentación de equipos y sistemas tecnológicos',
    applicationEn: 'Power coordination for technology systems',
    detailEs: 'Estimación de cargas PoE en switches, ubicación de UPS en racks y coordinación de puntos de alimentación.',
    detailEn: 'PoE switch load estimation, rack UPS placement, and power feed coordination.',
    targetModuleSlug: 'validation',
  },
  {
    id: 'integrators',
    roleEs: 'Integradores tecnológicos',
    roleEn: 'Technology Integrators',
    applicationEs: 'Diseño y presentación de soluciones',
    applicationEn: 'Solution design & client presentation',
    detailEs: 'Recorridos 3D convincentes y propuestas técnicas con cómputo métrico exacto para ganar licitaciones.',
    detailEn: 'Compelling 3D walkthroughs and technical submittals with exact Bill of Materials to win bids.',
    targetModuleSlug: '3d-visualization',
  },
  {
    id: 'it-consultants',
    roleEs: 'Consultores IT',
    roleEn: 'IT Consultants',
    applicationEs: 'Elaboración de propuestas técnicas',
    applicationEn: 'Technical proposal authoring',
    detailEs: 'Documentación estandarizada de activos, presupuestos y memorias de ingeniería para auditorías y pliegos.',
    detailEn: 'Standardized asset documentation, cost estimates, and engineering reports for audits and RFPs.',
    targetModuleSlug: 'inventory-budget',
  },
  {
    id: 'cctv-installers',
    roleEs: 'Instaladores de CCTV',
    roleEn: 'CCTV Installers',
    applicationEs: 'Planificación de videovigilancia',
    applicationEn: 'Video surveillance planning',
    detailEs: 'Definición de ángulos de visión, altura de montaje, orientación de cámaras IP y cobertura perimetral.',
    detailEn: 'Field-of-view definition, mounting height, IP camera orientation, and perimeter coverage.',
    targetModuleSlug: 'video-surveillance',
  },
  {
    id: 'wifi-specialists',
    roleEs: 'Especialistas Wi-Fi',
    roleEn: 'Wi-Fi Specialists',
    applicationEs: 'Diseño preliminar de cobertura',
    applicationEn: 'Preliminary RF coverage design',
    detailEs: 'Simulación de mapas de calor RF considerando atenuación de muros y densidad de puntos de acceso.',
    detailEn: 'RF heatmap simulation accounting for wall attenuation and access point density.',
    targetModuleSlug: 'wifi-planning',
  },
  {
    id: 'it-managers',
    roleEs: 'Gerentes IT',
    roleEn: 'IT Managers',
    applicationEs: 'Planificación de infraestructura empresarial',
    applicationEn: 'Enterprise infrastructure planning',
    detailEs: 'Inventario visual centralizado de la topología física y lógica de todas las sedes corporativas.',
    detailEn: 'Centralized visual inventory of physical and logical topology across corporate branches.',
    targetModuleSlug: 'documentation',
  },
  {
    id: 'project-managers',
    roleEs: 'Gerentes de proyectos',
    roleEn: 'Project Managers',
    applicationEs: 'Organización y documentación de instalaciones',
    applicationEn: 'Installation organization & documentation',
    detailEs: 'Control de cantidades, listas de materiales (BOM) y entregables técnicos antes de iniciar obra.',
    detailEn: 'Quantity tracking, Bill of Materials (BOM), and technical deliverables prior to site execution.',
    targetModuleSlug: 'inventory-budget',
  },
  {
    id: 'construction',
    roleEs: 'Empresas constructoras',
    roleEn: 'Construction Firms',
    applicationEs: 'Coordinación tecnológica de edificios',
    applicationEn: 'Building technology coordination',
    detailEs: 'Prevención de retrabajos en obra civil mediante validación previa de rutas de cableado y ubicación de equipos.',
    detailEn: 'Prevention of civil rework through pre-construction validation of cabling routes and device locations.',
    targetModuleSlug: 'validation',
  },
  {
    id: 'universities',
    roleEs: 'Universidades',
    roleEn: 'Universities & Academia',
    applicationEs: 'Formación y prácticas de ingeniería',
    applicationEn: 'Engineering education & lab training',
    detailEs: 'Entorno visual para laboratorios de diseño de redes, telecomunicaciones y proyectos integradores.',
    detailEn: 'Visual engineering environment for network design labs, telecommunications courses, and capstone projects.',
    targetModuleSlug: '2d-design',
  },
];

export interface FeatureModuleSpec {
  slug: string;
  titleEs: string;
  titleEn: string;
  kickerEs: string;
  kickerEn: string;
  summaryEs: string;
  summaryEn: string;
  capabilitiesEs: string[];
  capabilitiesEn: string[];
  technicalNotesEs: string;
  technicalNotesEn: string;
  imageUrl: string;
}

export const FEATURE_MODULES: FeatureModuleSpec[] = [
  {
    slug: '2d-design',
    titleEs: 'Diseño 2D y Arquitectura',
    titleEn: '2D Architectural & Spatial Design',
    kickerEs: 'MÓDULO 01 · PLANIMETRÍA TÉCNICA',
    kickerEn: 'MODULE 01 · TECHNICAL FLOORPLANS',
    summaryEs:
      'Organiza edificios completos, múltiples niveles, habitaciones, espacios técnicos, muros, puertas, escalas métricas y ubicación milimétrica de dispositivos sobre planos importados.',
    summaryEn:
      'Organize complete buildings, multi-floor levels, rooms, technical closets, walls, doors, metric scales, and precise device placement over imported architectural plans.',
    capabilitiesEs: [
      'Jerarquía estructurada: Proyecto → Edificios → Niveles/Pisos → Habitaciones y zonas',
      'Calibración de escala métrica real sobre planos arquitectónicos base',
      'Trazado de paredes con propiedades de material y espesor para cálculo de atenuación',
      'Definición de puertas, pasillos, shafts verticales y cuartos de telecomunicaciones (MDF/IDF)',
      'Capas independientes por especialidad: Arquitectura, Red Datos, Wi-Fi, CCTV, Acceso y Canalización',
      'Cotas dimensionales y grillas de alineación de ingeniería',
    ],
    capabilitiesEn: [
      'Structured hierarchy: Project → Buildings → Levels/Floors → Rooms and zones',
      'True metric scale calibration over base architectural floor plans',
      'Wall tracing with material and thickness attributes for attenuation modeling',
      'Definition of doors, corridors, vertical risers, and telecom rooms (MDF/IDF)',
      'Independent discipline layers: Architecture, Data Network, Wi-Fi, CCTV, Access, and Pathways',
      'Dimensional callouts and engineering alignment grids',
    ],
    technicalNotesEs:
      'El editor 2D opera como la fuente geométrica maestra del proyecto; cualquier ajuste en cotas, paredes o ubicación de nodos se refleja instantáneamente en la vista 3D y en el cómputo de cableado.',
    technicalNotesEn:
      'The 2D editor acts as the master geometric source of truth; any adjustment to dimensions, walls, or node coordinates immediately synchronizes with the 3D viewport and cable metering.',
    imageUrl: IMAGE_PATHS.rfHeatmap,
  },
  {
    slug: '3d-visualization',
    titleEs: 'Visualización Tecnológica 3D',
    titleEn: '3D Technology Visualization',
    kickerEs: 'MÓDULO 02 · INSPECCIÓN ESPACIAL',
    kickerEn: 'MODULE 02 · SPATIAL INSPECTION',
    summaryEs:
      'Transforma instantáneamente el plano 2D en una maqueta volumétrica 3D interactiva para inspeccionar pisos, muros, cubiertas, altura de montaje de equipos y rutas de cableado.',
    summaryEn:
      'Instantly transform the 2D floor plan into an interactive 3D volumetric model to inspect floors, walls, ceilings, equipment mounting heights, and cabling pathways.',
    capabilitiesEs: [
      'Generación automática de volumetría 3D a partir de los muros y niveles definidos en 2D',
      'Cámaras de inspección isométrica, perspectiva libre y vista por planta',
      'Visualización de alturas reales de montaje para cámaras IP, puntos de acceso y lectores',
      'Trazado tridimensional de canalizaciones, bandejas y rutas de cableado estructurado',
      'Inspección visual de cuartos de racks y distribución vertical entre niveles',
      'Capturas de alta resolución listas para presentaciones ejecutivas y pliegos técnicos',
    ],
    capabilitiesEn: [
      'Automatic 3D volume extrusion from walls and levels defined in the 2D canvas',
      'Isometric inspection cameras, free perspective navigation, and floor-by-floor isolation',
      'True mounting height visualization for IP cameras, access points, and readers',
      '3D routing of conduits, cable trays, and structured cabling runs',
      'Visual inspection of rack rooms and vertical inter-floor distribution',
      'High-resolution captures ready for executive presentations and technical submittals',
    ],
    technicalNotesEs:
      'La visualización 3D facilita la comunicación entre arquitectos, clientes e instaladores antes de perforar o tender cableado en obra.',
    technicalNotesEn:
      '3D visualization bridges communication between architects, clients, and installers before drilling or pulling cable on site.',
    imageUrl: IMAGE_PATHS.hero3d,
  },
  {
    slug: 'network-design',
    titleEs: 'Redes y Cableado Estructurado',
    titleEn: 'Networks & Structured Cabling',
    kickerEs: 'MÓDULO 03 · CONECTIVIDAD Y TOPOLOGÍA',
    kickerEn: 'MODULE 03 · CONNECTIVITY & TOPOLOGY',
    summaryEs:
      'Planifica routers, switches, racks de comunicaciones, enlaces Ethernet y fibra óptica, asignación de puertos, presupuesto PoE y topologías lógicas de extremo a extremo.',
    summaryEn:
      'Plan routers, switches, telecom racks, Ethernet and fiber optic links, port mapping, PoE power budgets, and end-to-end logical topologies.',
    capabilitiesEs: [
      'Modelado de Routers Core, Switches de distribución/acceso y Racks de telecomunicaciones',
      'Trazado de enlaces Ethernet (Cat5e, Cat6, Cat6A) y enlaces troncales de Fibra Óptica',
      'Control de ocupación de puertos físicos y validación de capacidad por switch',
      'Cálculo automático de presupuesto de alimentación PoE / PoE+ / PoE++ por equipo',
      'Generación de diagrama de topología lógica y elevación de racks',
      'Estimación de longitudes de cableado con márgenes de reserva y holgura vertical',
    ],
    capabilitiesEn: [
      'Core Router, distribution/access Switch, and Telecom Rack modeling',
      'Ethernet (Cat5e, Cat6, Cat6A) and Fiber Optic trunk link routing',
      'Physical port occupancy tracking and switch capacity validation',
      'Automatic PoE / PoE+ / PoE++ power budget calculation per switch',
      'Logical topology tree generation and rack elevation diagrams',
      'Cable length estimation including slack margins and vertical riser drops',
    ],
    technicalNotesEs:
      'El sistema alerta automáticamente cuando un enlace de cobre supera el límite estándar de canal o cuando la demanda PoE excede la fuente del switch.',
    technicalNotesEn:
      'The system automatically flags copper runs exceeding standard channel limits or PoE demands surpassing switch power capacity.',
    imageUrl: IMAGE_PATHS.topologyRack,
  },
  {
    slug: 'video-surveillance',
    titleEs: 'Videovigilancia (CCTV IP)',
    titleEn: 'Video Surveillance (IP CCTV)',
    kickerEs: 'MÓDULO 04 · SEGURIDAD ELECTRÓNICA',
    kickerEn: 'MODULE 04 · ELECTRONIC SECURITY',
    summaryEs:
      'Planifica la ubicación estratégica, orientación azimutal, altura de montaje, ángulo de apertura y alcance visual de cámaras IP domo, bullet, PTZ y panorámicas.',
    summaryEn:
      'Plan strategic placement, azimuth orientation, mounting height, viewing angle, and coverage reach for dome, bullet, PTZ, and panoramic IP cameras.',
    capabilitiesEs: [
      'Configuración de altura de instalación, orientación y ángulo de cobertura por cámara',
      'Conos visuales 2D/3D para identificar puntos ciegos en pasillos, accesos y perímetros',
      'Vinculación directa de cada cámara IP con su puerto de switch PoE y grabador NVR',
      'Organización de nomenclatura técnica (ej. CAM-P2-04) y dirección IP planificada',
      'Cálculo de metraje de cableado y consumo eléctrico PoE del subsistema CCTV',
    ],
    capabilitiesEn: [
      'Mounting height, orientation angle, and field-of-view configuration per camera',
      '2D/3D visual cones to identify blind spots in corridors, entrances, and perimeters',
      'Direct binding of each IP camera to its PoE switch port and NVR recorder',
      'Technical naming convention management (e.g., CAM-F2-04) and planned IP addressing',
      'Cabling length calculation and PoE power draw aggregation for the CCTV subsystem',
    ],
    technicalNotesEs:
      'Permite validar la cobertura visual junto con la infraestructura de red que alimenta y transporta el video.',
    technicalNotesEn:
      'Validates visual coverage alongside the underlying network infrastructure powering and transporting video streams.',
    imageUrl: IMAGE_PATHS.hero3d,
  },
  {
    slug: 'wifi-planning',
    titleEs: 'Wi-Fi y Radiofrecuencia (Mapas RF)',
    titleEn: 'Wi-Fi & Radio Frequency (RF Heatmaps)',
    kickerEs: 'MÓDULO 05 · COBERTURA INALÁMBRICA',
    kickerEn: 'MODULE 05 · WIRELESS COVERAGE',
    summaryEs:
      'Visualiza mapas de calor RF y predicción preliminar de cobertura en bandas de 2.4 GHz y 5 GHz considerando la distribución arquitectónica de muros y habitaciones.',
    summaryEn:
      'Visualize RF heatmaps and preliminary coverage prediction across 2.4 GHz and 5 GHz bands accounting for architectural wall layouts and rooms.',
    capabilitiesEs: [
      'Mapas de calor RF interactivos con escala cromática de nivel de señal (dBm)',
      'Consideración de pérdidas por propagación libre y atenuación de muros trazados en el plano',
      'Planificación de densidad de Access Points por habitación (hotelería) o áreas abiertas (oficinas)',
      'Ajuste de potencia de transmisión referencial y banda de operación',
      'Integración directa de cada Access Point con su puerto PoE y cableado estructurado',
    ],
    capabilitiesEn: [
      'Interactive RF heatmaps with chromatic signal strength scale (dBm)',
      'Free-space path loss and wall attenuation modeling from traced architectural walls',
      'Access Point density planning per room (hospitality) or open floorplate (corporate)',
      'Reference transmit power and operating band configuration',
      'Direct integration of each Access Point with its PoE switch port and structured cabling',
    ],
    technicalNotesEs:
      'Nota técnica obligatoria: Las simulaciones y predicciones RF generadas por el software constituyen una herramienta de planificación preliminar de ingeniería y deben complementarse con mediciones reales en sitio (site survey activo/pasivo) cuando el proyecto lo requiera.',
    technicalNotesEn:
      'Mandatory engineering notice: RF simulations and predictions generated by the software serve as preliminary engineering planning tools and must be complemented with on-site physical measurements (active/passive site surveys) where required.',
    imageUrl: IMAGE_PATHS.rfHeatmap,
  },
  {
    slug: 'access-control',
    titleEs: 'Control de Acceso y Automatización',
    titleEn: 'Access Control & Smart Room Systems',
    kickerEs: 'MÓDULO 06 · CONTROL Y SIMULACIÓN',
    kickerEn: 'MODULE 06 · ACCESS & SIMULATION',
    summaryEs:
      'Diseña la distribución de cerraduras inteligentes, lectores de tarjetas/biométricos, controladores de puerta, botones de salida y módulos de ahorro energético por tarjeta.',
    summaryEn:
      'Design the placement of smart locks, card/biometric readers, door controllers, exit buttons, and card-linked room energy/lighting savers.',
    capabilitiesEs: [
      'Ubicación de cerraduras inteligentes, lectores RFID/biométricos y electroimanes en puertas',
      'Modelado de sistemas hoteleros: lector de acceso + ahorrador de energía/iluminación por tarjeta',
      'Simulación visual interactiva de estados de dispositivos y vinculación lógica en el entorno',
      'Conexión con paneles controladores de acceso y red de gestión IP',
      'Inventario detallado por puerta, habitación y zona de seguridad',
    ],
    capabilitiesEn: [
      'Placement of smart locks, RFID/biometric readers, and maglocks on architectural doors',
      'Hospitality room modeling: door reader + card-actuated lighting/energy saver switches',
      'Interactive visual simulation of device states and logical pairing within the studio',
      'Connection to access control panels and IP management network',
      'Detailed per-door, per-room, and security zone device inventory',
    ],
    technicalNotesEs:
      'Ideal para proyectos hoteleros, corporativos y hospitalarios donde la seguridad física converge con la red IT.',
    technicalNotesEn:
      'Ideal for hospitality, corporate, and healthcare projects where physical security converges with the IT network.',
    imageUrl: IMAGE_PATHS.hero3d,
  },
  {
    slug: 'inventory-budget',
    titleEs: 'Inventario Técnico y Presupuesto (BOM)',
    titleEn: 'Technical Inventory & Budgeting (BOM)',
    kickerEs: 'MÓDULO 07 · CÓMPUTO Y COSTOS',
    kickerEn: 'MODULE 07 · BOM & COSTING',
    summaryEs:
      'Consolida automáticamente cada dispositivo, metro de cable, puerto de rack y accesorio colocado en el plano dentro de un inventario cuantificado y valorizado.',
    summaryEn:
      'Automatically consolidate every device, cable meter, rack port, and accessory placed on the floor plan into a quantified and priced Bill of Materials.',
    capabilitiesEs: [
      'Conteo automático en tiempo real de dispositivos por categoría, edificio y nivel',
      'Registro de costos unitarios, marca, modelo y código SKU en el catálogo de equipos',
      'Cálculo de metraje total de cableado estructurado y fibra óptica por tipo de enlace',
      'Consolidación de presupuesto preliminar de equipamiento para propuestas técnico-comerciales',
      'Desglose por partidas: Redes, Wi-Fi, Videovigilancia, Control de Acceso y Racks',
    ],
    capabilitiesEn: [
      'Real-time automatic device count grouped by category, building, and floor level',
      'Unit price, brand, model, and SKU tracking inside the equipment catalog',
      'Total structured cabling and fiber optic length calculation by link type',
      'Preliminary equipment budget consolidation for technical-commercial proposals',
      'Line-item breakdown across Networking, Wi-Fi, Video Surveillance, Access Control, and Racks',
    ],
    technicalNotesEs:
      'Elimina los errores manuales de conteo en hojas de cálculo al sincronizar directamente el plano con el presupuesto.',
    technicalNotesEn:
      'Eliminates manual spreadsheet counting errors by synchronizing the architectural floor plan directly with the BOM.',
    imageUrl: IMAGE_PATHS.topologyRack,
  },
  {
    slug: 'validation',
    titleEs: 'Validación de Ingeniería',
    titleEn: 'Engineering Validation Engine',
    kickerEs: 'MÓDULO 08 · VERIFICACIÓN TÉCNICA',
    kickerEn: 'MODULE 08 · TECHNICAL CHECKS',
    summaryEs:
      'Ejecuta comprobaciones automáticas sobre el diseño para detectar enlaces fuera de rango, sobrecarga PoE, dispositivos desconectados o puertos insuficientes antes de instalar.',
    summaryEn:
      'Run automated design checks to detect out-of-range cable runs, PoE overloads, unlinked devices, or port shortages prior to physical installation.',
    capabilitiesEs: [
      'Verificación de longitud máxima de enlaces Ethernet respecto al estándar de 90m/100m',
      'Auditoría de balance de potencia PoE entre switches e infraestructura conectada',
      'Detección de dispositivos huérfanos (cámaras o APs sin puerto de switch asignado)',
      'Alertas de saturación de puertos en switches y unidades de rack (RU)',
      'Panel de observaciones clasificado por severidad: Crítico, Advertencia e Informativo',
    ],
    capabilitiesEn: [
      'Maximum Ethernet link distance verification against 90m/100m channel standards',
      'PoE power balance audit between switches and connected powered devices',
      'Orphan device detection (cameras or APs missing an assigned switch port)',
      'Port saturation and rack unit (RU) capacity warnings',
      'Observations panel classified by severity: Critical, Warning, and Informational',
    ],
    technicalNotesEs:
      'Aviso importante: Las validaciones internas de BWP InfraDesign Studio son comprobaciones lógicas de asistencia al diseño y no sustituyen la certificación instrumental de cableado en campo ni la firma profesional o normativa local aplicable al proyecto.',
    technicalNotesEn:
      'Important notice: Internal validations in BWP InfraDesign Studio are logical design-assistance checks and do not replace field cable certification testing or licensed professional engineering sign-off required by local regulations.',
    imageUrl: IMAGE_PATHS.topologyRack,
  },
  {
    slug: 'documentation',
    titleEs: 'Documentación y Exportación',
    titleEn: 'Documentation & Deliverables Export',
    kickerEs: 'MÓDULO 09 · ENTREGABLES DE PROYECTO',
    kickerEn: 'MODULE 09 · PROJECT DELIVERABLES',
    summaryEs:
      'Genera reportes técnicos estructurados, tablas de conexiones, inventarios exportables y láminas visuales listas para entregar al cliente o al equipo de instalación.',
    summaryEn:
      'Generate structured technical reports, port patching schedules, exportable inventories, and visual sheets ready for client handoff or installation crews.',
    capabilitiesEs: [
      'Importación de planos arquitectónicos base en formatos de imagen e intercambio compatibles',
      'Exportación de reportes técnicos de proyecto y memoria de dispositivos en PDF',
      'Exportación de listas de materiales (BOM), inventario y matriz de enlaces en CSV/Excel',
      'Exportación de capturas de planos 2D por capas y vistas 3D en alta resolución (PNG)',
      'Almacenamiento local seguro en base de datos de proyecto autocontenida (SQLite)',
    ],
    capabilitiesEn: [
      'Import of base architectural floor plans in supported image and exchange formats',
      'Export of structured project technical reports and device schedules to PDF',
      'Export of Bill of Materials (BOM), inventory, and link patching matrices to CSV/Excel',
      'High-resolution export of layered 2D floor plans and 3D views (PNG)',
      'Secure local project storage in a self-contained SQLite project database',
    ],
    technicalNotesEs:
      'Los archivos de proyecto pertenecen íntegramente al usuario y se almacenan localmente en su estación Windows sin depender de la nube para trabajar.',
    technicalNotesEn:
      'Project files belong entirely to the user and are stored locally on their Windows workstation without cloud lock-in.',
    imageUrl: IMAGE_PATHS.hero3d,
  },
];

export interface IndustrySpec {
  slug: string;
  nameEs: string;
  nameEn: string;
  subtitleEs: string;
  subtitleEn: string;
  applicationsEs: string[];
  applicationsEn: string[];
  infrastructureEs: string[];
  infrastructureEn: string[];
  verificationNoteEs: string;
  verificationNoteEn: string;
  imageUrl: string;
}

export const INDUSTRIES_DATA: IndustrySpec[] = [
  {
    slug: 'hospitality',
    nameEs: 'Arquitectura Hotelera',
    nameEn: 'Hospitality Architecture',
    subtitleEs: 'Hoteles, resorts, complejos turísticos y edificios de alojamiento.',
    subtitleEn: 'Hotels, resorts, tourist complexes, and lodging properties.',
    applicationsEs: ['Hoteles urbanos y ejecutivos', 'Resorts y complejos turísticos', 'Apartahoteles y edificios de alojamiento', 'Centros de convenciones hoteleros'],
    applicationsEn: ['Urban and executive hotels', 'Resorts and tourist complexes', 'extended-stay lodging buildings', 'Hotel convention centers'],
    infrastructureEs: [
      'Wi-Fi por habitación y áreas comunes con mapas de cobertura RF',
      'Redes Ethernet y enlaces troncales de fibra óptica entre niveles',
      'Cámaras IP en accesos, lobbies, pasillos y perímetros',
      'Cerraduras inteligentes y lectores de tarjetas por habitación',
      'Sistemas de iluminación y ahorro energético asociados a tarjetas',
      'Racks de comunicaciones (MDF/IDF) y distribución de equipos por planta',
      'Telecomunicaciones y telefonía IP según los módulos disponibles',
    ],
    infrastructureEn: [
      'Per-room and common-area Wi-Fi with RF coverage heatmaps',
      'Ethernet networks and vertical fiber optic trunks across floors',
      'IP cameras across lobbies, corridors, entrances, and perimeters',
      'Smart locks and keycard readers per guest room',
      'Card-linked room lighting and energy-saving switches',
      'Telecom racks (MDF/IDF) and floor-by-floor equipment distribution',
      'Telecommunications and IP telephony according to available modules',
    ],
    verificationNoteEs: 'Módulos verificados en la versión actual: planificación 2D/3D por planta, Wi-Fi in-room, cerraduras/lectores por tarjeta, CCTV y racks IDF.',
    verificationNoteEn: 'Verified modules in current release: multi-floor 2D/3D planning, in-room Wi-Fi, card locks/readers, CCTV, and IDF racks.',
    imageUrl: IMAGE_PATHS.hospitality,
  },
  {
    slug: 'commercial',
    nameEs: 'Arquitectura Comercial',
    nameEn: 'Commercial & Retail Architecture',
    subtitleEs: 'Supermercados, centros comerciales, tiendas, restaurantes y edificios de servicios.',
    subtitleEn: 'Supermarkets, shopping malls, retail stores, restaurants, and service buildings.',
    applicationsEs: ['Supermercados e hipermercados', 'Centros comerciales y plazas', 'Tiendas departamentales y franquicias', 'Restaurantes y edificios de servicios'],
    applicationsEn: ['Supermarkets and hypermarkets', 'Shopping malls and plazas', 'Department stores and retail chains', 'Restaurants and service facilities'],
    infrastructureEs: [
      'Redes administrativas y segmentación física para terminales POS (cajas)',
      'Cobertura de cámaras IP en líneas de cajas, pasillos, bodegas y accesos',
      'Puntos de acceso Wi-Fi para operación logística (handhelds) y clientes',
      'Racks de piso/muro, servidores locales y conectividad entre departamentos',
      'Control de acceso en áreas restringidas, tesorería y recepción de mercancía',
    ],
    infrastructureEn: [
      'Administrative networks and physical layouts for POS checkout lanes',
      'IP camera coverage across checkout lines, aisles, stockrooms, and entrances',
      'Wi-Fi access points for wireless inventory scanners and guest zones',
      'Floor/wall racks, local servers, and inter-department connectivity',
      'Access control for restricted cash rooms and loading docks',
    ],
    verificationNoteEs: 'Permite cuantificar con exactitud el metraje de cableado para grandes superficies comerciales.',
    verificationNoteEn: 'Accurately quantifies structured cabling lengths across wide-span retail floorplates.',
    imageUrl: IMAGE_PATHS.corporate,
  },
  {
    slug: 'corporate',
    nameEs: 'Arquitectura Corporativa',
    nameEn: 'Corporate & Enterprise Architecture',
    subtitleEs: 'Oficinas, edificios empresariales, bancos y centros administrativos.',
    subtitleEn: 'Offices, enterprise towers, banks, and administrative headquarters.',
    applicationsEs: ['Edificios corporativos multi-piso', 'Sucursales y sedes bancarias', 'Oficinas de planta abierta y coworking', 'Centros administrativos'],
    applicationsEn: ['Multi-story corporate towers', 'Bank branches and headquarters', 'Open-plan offices and coworking spaces', 'Administrative centers'],
    infrastructureEs: [
      'Diseño de redes empresariales, puntos de red para estaciones de trabajo y telefonía',
      'Infraestructura para salas de reuniones, videoconferencia y directorios',
      'Cuartos de servidores, switches PoE y paneles de parcheo en racks',
      'Sistemas de control de acceso en torniquetes, puertas exclusivas y data centers',
      'Cobertura Wi-Fi de alta densidad para colaboradores y visitantes',
    ],
    infrastructureEn: [
      'Enterprise network layouts, workstation data drops, and IP telephony',
      'Connectivity for boardrooms, conference rooms, and collaboration spaces',
      'Server closets, PoE switches, and rack patch panel elevations',
      'Access control on turnstiles, executive doors, and server rooms',
      'High-density Wi-Fi coverage for staff and visitors',
    ],
    verificationNoteEs: 'Incluye validación de capacidad de puertos y presupuesto PoE para pisos completos de oficinas.',
    verificationNoteEn: 'Includes port capacity and PoE budget validation for full corporate office floors.',
    imageUrl: IMAGE_PATHS.corporate,
  },
  {
    slug: 'residential',
    nameEs: 'Arquitectura Residencial',
    nameEn: 'Residential Architecture',
    subtitleEs: 'Edificios de apartamentos, condominios, residencias y complejos habitacionales.',
    subtitleEn: 'Apartment buildings, condominiums, luxury residences, and housing complexes.',
    applicationsEs: ['Torres de apartamentos y condominios', 'Residencias unifamiliares de alta gama', 'Complejos habitacionales cerrados', 'Áreas sociales y recepciones'],
    applicationsEn: ['Apartment towers and condominiums', 'High-end single-family residences', 'Gated residential communities', 'Amenity areas and lobbies'],
    infrastructureEs: [
      'Planificación de redes domésticas y distribución vertical de fibra/Ethernet',
      'Cobertura Wi-Fi sin zonas muertas en residencias de múltiples plantas',
      'Cámaras de seguridad en lobbies, estacionamientos, ascensores y perímetros',
      'Cerraduras inteligentes, control de acceso peatonal y dispositivos conectados',
    ],
    infrastructureEn: [
      'Home network planning and vertical fiber/Ethernet riser distribution',
      'Dead-zone-free Wi-Fi coverage across multi-level residences',
      'Security cameras across lobbies, parking levels, elevators, and perimeters',
      'Smart locks, pedestrian access control, and connected home devices',
    ],
    verificationNoteEs: 'Facilita presentar al propietario o promotora inmobiliaria una vista 3D clara de toda la instalación.',
    verificationNoteEn: 'Delivers clear 3D visual walkthroughs for homeowners and real estate developers.',
    imageUrl: IMAGE_PATHS.hospitality,
  },
  {
    slug: 'education',
    nameEs: 'Arquitectura Educativa',
    nameEn: 'Educational & Campus Architecture',
    subtitleEs: 'Universidades, escuelas, institutos y centros de capacitación.',
    subtitleEn: 'Universities, K-12 schools, technical institutes, and training centers.',
    applicationsEs: ['Campus universitarios multi-edificio', 'Colegios y escuelas', 'Institutos tecnológicos y laboratorios', 'Bibliotecas y auditorios'],
    applicationsEn: ['Multi-building university campuses', 'K-12 schools and academies', 'Technical institutes and computer labs', 'Libraries and auditoriums'],
    infrastructureEs: [
      'Infraestructura de red cableada para laboratorios de cómputo y oficinas docentes',
      'Planificación de cobertura inalámbrica Wi-Fi en aulas, bibliotecas y áreas comunes',
      'Sistemas de videovigilancia en pasillos, accesos y áreas exteriores del campus',
      'Control de acceso en laboratorios especializados y cuartos de comunicaciones',
    ],
    infrastructureEn: [
      'Wired network infrastructure for computer labs and faculty offices',
      'Wireless Wi-Fi coverage planning across classrooms, libraries, and common halls',
      'Video surveillance across corridors, gates, and campus grounds',
      'Access control for specialized labs and telecommunications closets',
    ],
    verificationNoteEs: 'Además de la planificación del campus, BWP InfraDesign Studio se utiliza en cátedras universitarias de ingeniería de redes.',
    verificationNoteEn: 'Beyond campus facilities planning, BWP InfraDesign Studio is used in university network engineering coursework.',
    imageUrl: IMAGE_PATHS.corporate,
  },
  {
    slug: 'healthcare',
    nameEs: 'Arquitectura Hospitalaria',
    nameEn: 'Healthcare Architecture',
    subtitleEs: 'Hospitales, clínicas, laboratorios y centros médicos.',
    subtitleEn: 'Hospitals, clinics, diagnostic laboratories, and medical centers.',
    applicationsEs: ['Hospitales generales y especializados', 'Clínicas ambulatorias y consultorios', 'Laboratorios clínicos y farmacéuticos', 'Centros médicos'],
    applicationsEn: ['General and specialty hospitals', 'Outpatient clinics and medical offices', 'Clinical and pharmaceutical laboratories', 'Medical centers'],
    infrastructureEs: [
      'Planificación preliminar de infraestructura IT, estaciones médicas y redes administrativas',
      'Conectividad inalámbrica para estaciones de enfermería y dispositivos móviles',
      'Sistemas de videovigilancia y control de acceso en farmacias, laboratorios y áreas restringidas',
      'Distribución ordenada de cuartos IDF por planta hospitalaria',
    ],
    infrastructureEn: [
      'Preliminary planning of IT infrastructure, nursing stations, and administrative networks',
      'Wireless connectivity for clinical workstations and mobile terminals',
      'Video surveillance and access control for pharmacies, labs, and restricted zones',
      'Structured IDF telecom room distribution per hospital floor',
    ],
    verificationNoteEs:
      'Aviso normativo: BWP InfraDesign Studio asiste en la planificación preliminar de infraestructura IT, redes administrativas, seguridad y conectividad. Las instalaciones médicas críticas, gases, llamada de enfermería certificada o blindajes electromagnéticos están sujetos a los requisitos técnicos y normativos sanitarios correspondientes.',
    verificationNoteEn:
      'Regulatory notice: BWP InfraDesign Studio assists in preliminary planning for IT infrastructure, administrative networks, security, and connectivity. Mission-critical clinical systems, medical gases, certified nurse-call, or EMI shielding remain subject to applicable healthcare engineering regulations.',
    imageUrl: IMAGE_PATHS.corporate,
  },
  {
    slug: 'industrial',
    nameEs: 'Arquitectura Industrial y Logística',
    nameEn: 'Industrial & Logistics Architecture',
    subtitleEs: 'Fábricas, bodegas, centros logísticos y plantas industriales.',
    subtitleEn: 'Factories, warehouses, logistics distribution hubs, and industrial plants.',
    applicationsEs: ['Centros logísticos y bodegas de distribución', 'Fábricas y plantas de manufactura', 'Parques industriales', 'Patios de maniobras y muelles de carga'],
    applicationsEn: ['Logistics hubs and distribution warehouses', 'Factories and manufacturing plants', 'Industrial parks', 'Loading bays and freight yards'],
    infrastructureEs: [
      'Enlaces de fibra óptica para cubrir grandes distancias entre naves y gabinetes IDF',
      'Planificación de puntos de acceso Wi-Fi industriales en pasillos de estanterías',
      'Sistemas de videovigilancia en líneas de producción, muelles de carga y perímetros',
      'Control de acceso para personal operativo y áreas de alto riesgo',
    ],
    infrastructureEn: [
      'Fiber optic backbone links spanning long distances between warehouse bays and IDF cabinets',
      'Industrial Wi-Fi access point planning along high-bay racking aisles',
      'Video surveillance across production lines, loading docks, and perimeters',
      'Access control for operational staff and high-hazard zones',
    ],
    verificationNoteEs: 'El motor de validación detecta automáticamente cuando las distancias de planta exigen migrar de cobre Ethernet a fibra óptica.',
    verificationNoteEn: 'The validation engine automatically flags when warehouse span distances require upgrading from copper Ethernet to fiber optics.',
    imageUrl: IMAGE_PATHS.industrial,
  },
  {
    slug: 'specialized',
    nameEs: 'Infraestructura Especializada',
    nameEn: 'Specialized Infrastructure',
    subtitleEs: 'Centros de datos, edificios gubernamentales, aeropuertos y grandes complejos.',
    subtitleEn: 'Data centers, government facilities, airports, and large-scale complexes.',
    applicationsEs: ['Salas técnicas y Centros de Datos corporativos', 'Edificios gubernamentales e institucionales', 'Terminales de transporte y aeropuertos', 'Complejos de usos múltiples'],
    applicationsEn: ['Technical rooms and Enterprise Data Centers', 'Government and institutional buildings', 'Transport terminals and airports', 'Mixed-use mega-complexes'],
    infrastructureEs: [
      'Organización de filas de racks, rutas redundantes de fibra y segmentación física (Implementado y verificado)',
      'Coordinación multi-edificio de seguridad electrónica, CCTV y control de acceso (Implementado y verificado)',
      'Aplicaciones potenciales en grandes terminales: planificación modular por sectores y niveles manteniendo trazabilidad de inventario',
    ],
    infrastructureEn: [
      'Rack row organization, redundant fiber pathways, and physical segmentation (Implemented & verified)',
      'Multi-building coordination of electronic security, CCTV, and access control (Implemented & verified)',
      'Potential applications in large terminals: modular sector-by-sector planning while preserving full BOM traceability',
    ],
    verificationNoteEs:
      'Transparencia técnica: El portal distingue explícitamente entre las capacidades de modelado 2D/3D, redes, RF, CCTV y BOM implementadas y verificadas en la versión comercial actual, frente a aplicaciones potenciales en mega-proyectos que requieren coordinación multidisciplinaria adicional.',
    verificationNoteEn:
      'Technical transparency: We explicitly distinguish between 2D/3D modeling, network, RF, CCTV, and BOM capabilities implemented and verified in the current commercial release versus potential applications in mega-projects requiring additional multidisciplinary engineering.',
    imageUrl: IMAGE_PATHS.topologyRack,
  },
];

export interface ShowcaseProject {
  id: string;
  nameEs: string;
  nameEn: string;
  sectorEs: string;
  sectorEn: string;
  tagTypeEs: string;
  tagTypeEn: string;
  descriptionEs: string;
  descriptionEn: string;
  buildingsCount: number;
  levelsCount: number;
  areaSqm: number;
  plannedDevicesCount: number;
  deviceBreakdownEs: string;
  deviceBreakdownEn: string;
  capture2dUrl: string;
  capture3dUrl: string;
  deliverablesEs: string[];
  deliverablesEn: string[];
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'proj-aurora-resort',
    nameEs: 'Aurora Grand Hotel & Convention Resort (Proyecto Demostrativo)',
    nameEn: 'Aurora Grand Hotel & Convention Resort (Demonstration Project)',
    sectorEs: 'Arquitectura Hotelera',
    sectorEn: 'Hospitality Architecture',
    tagTypeEs: 'Proyecto demostrativo autorizado por BWP',
    tagTypeEn: 'BWP Authorized Reference Demonstration',
    descriptionEs:
      'Modelado integral de infraestructura para un complejo hotelero de 12 niveles con cobertura Wi-Fi por habitación, cerraduras inteligentes con corte de energía por tarjeta, videovigilancia en áreas comunes y anillos de fibra óptica hacia 4 cuartos IDF.',
    descriptionEn:
      'Complete infrastructure engineering model for a 12-level hotel resort featuring per-room Wi-Fi coverage, card-actuated smart locks and energy savers, common-area IP CCTV, and fiber optic rings feeding 4 IDF telecom rooms.',
    buildingsCount: 2,
    levelsCount: 12,
    areaSqm: 18400,
    plannedDevicesCount: 642,
    deviceBreakdownEs: '180 Access Points Wi-Fi 6 · 210 Cerraduras/Lectores · 180 Ahorradores de energía · 58 Cámaras IP · 14 Switches/Racks',
    deviceBreakdownEn: '180 Wi-Fi 6 Access Points · 210 Smart Locks/Readers · 180 Energy Savers · 58 IP Cameras · 14 Switches/Racks',
    capture2dUrl: IMAGE_PATHS.rfHeatmap,
    capture3dUrl: IMAGE_PATHS.hero3d,
    deliverablesEs: [
      'Planos 2D por capa (Red, Wi-Fi RF, CCTV, Acceso)',
      'Modelo volumétrico 3D de los 12 niveles',
      'Diagrama de topología lógica y elevación de 4 racks IDF + 1 MDF',
      'Cómputo métrico (BOM) y presupuesto técnico en PDF/CSV',
    ],
    deliverablesEn: [
      'Layered 2D floor plans (Network, Wi-Fi RF, CCTV, Access)',
      '12-level 3D volumetric model',
      'Logical topology diagram and elevation for 4 IDF + 1 MDF racks',
      'Bill of Materials (BOM) and technical budget in PDF/CSV',
    ],
  },
  {
    id: 'proj-zenith-hq',
    nameEs: 'Torre Corporativa Zenith Global HQ (Proyecto Demostrativo)',
    nameEn: 'Zenith Global Corporate Tower HQ (Demonstration Project)',
    sectorEs: 'Arquitectura Corporativa',
    sectorEn: 'Corporate Architecture',
    tagTypeEs: 'Proyecto demostrativo autorizado por BWP',
    tagTypeEn: 'BWP Authorized Reference Demonstration',
    descriptionEs:
      'Planificación de cableado estructurado Cat6A, cobertura Wi-Fi de alta densidad para oficinas abiertas, salas de directorio, control de acceso en áreas críticas y validación de presupuesto PoE en switches de acceso.',
    descriptionEn:
      'Cat6A structured cabling design, high-density open-office Wi-Fi coverage, boardroom connectivity, critical-zone access control, and PoE budget validation across access switches.',
    buildingsCount: 1,
    levelsCount: 8,
    areaSqm: 11200,
    plannedDevicesCount: 418,
    deviceBreakdownEs: '240 Puntos de red Cat6A · 64 Access Points · 72 Cámaras IP · 32 Controladores/Lectores · 10 Switches PoE+',
    deviceBreakdownEn: '240 Cat6A Data Drops · 64 Access Points · 72 IP Cameras · 32 Door Controllers/Readers · 10 PoE+ Switches',
    capture2dUrl: IMAGE_PATHS.topologyRack,
    capture3dUrl: IMAGE_PATHS.hero3d,
    deliverablesEs: [
      'Matriz de parcheo de puertos y validación de presupuesto PoE (985W)',
      'Mapas de calor RF de 5 GHz para 8 plantas de oficinas',
      'Vistas isométricas 3D de canalizaciones y cuartos IDF',
      'Memoria técnica y presupuesto exportado en PDF',
    ],
    deliverablesEn: [
      'Port patching schedule and PoE power budget validation (985W)',
      '5 GHz RF heatmaps across 8 corporate office floors',
      '3D isometric views of pathways and IDF closets',
      'Technical engineering report and budget exported to PDF',
    ],
  },
  {
    id: 'proj-nexlog-hub',
    nameEs: 'Centro Logístico Industrial NexLog (Proyecto Demostrativo)',
    nameEn: 'NexLog Industrial Logistics Hub (Demonstration Project)',
    sectorEs: 'Arquitectura Industrial',
    sectorEn: 'Industrial Architecture',
    tagTypeEs: 'Proyecto demostrativo autorizado por BWP',
    tagTypeEn: 'BWP Authorized Reference Demonstration',
    descriptionEs:
      'Diseño de enlaces troncales de fibra óptica monomodo entre 3 naves de almacenamiento, cobertura inalámbrica en pasillos de racks logísticos y videovigilancia en 24 muelles de carga.',
    descriptionEn:
      'Single-mode fiber optic backbone design across 3 warehouse bays, wireless coverage along high-bay racking aisles, and IP video surveillance across 24 loading docks.',
    buildingsCount: 3,
    levelsCount: 2,
    areaSqm: 26500,
    plannedDevicesCount: 285,
    deviceBreakdownEs: '86 Cámaras IP Bullet/PTZ · 74 Access Points Industriales · 18 Gabinetes IDF murales · 107 Puntos de red y control',
    deviceBreakdownEn: '86 Bullet/PTZ IP Cameras · 74 Industrial Access Points · 18 Wall-mount IDF Cabinets · 107 Network & Control Nodes',
    capture2dUrl: IMAGE_PATHS.rfHeatmap,
    capture3dUrl: IMAGE_PATHS.topologyRack,
    deliverablesEs: [
      'Validación de distancias (migración automática de enlaces >90m a fibra óptica)',
      'Planos 2D de cobertura CCTV en muelles de carga y perímetro',
      'Inventario valorizado de fibra óptica, bandejas y switches industriales',
    ],
    deliverablesEn: [
      'Distance validation report (automatic migration of >90m spans to fiber optics)',
      '2D CCTV coverage plans for loading docks and perimeter',
      'Costed Bill of Materials for fiber optics, trays, and industrial switches',
    ],
  },
];

export const INITIAL_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'media-01',
    titleEs: 'Editor 3D Isométrico y Propiedades de Dispositivos',
    titleEn: '3D Isometric Editor & Device Properties Inspector',
    descriptionEs: 'Vista principal de BWP InfraDesign Studio mostrando el modelo 3D del Nivel 2, jerarquía del proyecto, rutas Cat6A/Fibra, racks IDF y panel de propiedades del equipo WAP215.',
    descriptionEn: 'Primary view of BWP InfraDesign Studio displaying the Level 2 3D model, project hierarchy, Cat6A/Fiber pathways, IDF racks, and WAP215 device property inspector.',
    altEs: 'Captura de BWP InfraDesign Studio mostrando el editor 3D y propiedades',
    altEn: 'BWP InfraDesign Studio screenshot showing 3D editor and device properties',
    category: 'Editor 3D',
    displayOrder: 1,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.hero3d,
  },
  {
    id: 'media-02',
    titleEs: 'Plano Arquitectónico 2D y Mapa de Cobertura RF (dBm)',
    titleEn: '2D Architectural Plan & RF Coverage Heatmap (dBm)',
    descriptionEs: 'Simulación de cobertura inalámbrica Wi-Fi sobre el plano arquitectónico acotado con curvas de nivel de señal entre -40 dBm y -80 dBm.',
    descriptionEn: 'Wireless Wi-Fi coverage simulation over a dimensioned architectural floor plan with signal contours from -40 dBm to -80 dBm.',
    altEs: 'Mapa de calor RF en el editor 2D de BWP InfraDesign Studio',
    altEn: 'RF heatmap inside the 2D editor of BWP InfraDesign Studio',
    category: 'Mapa RF',
    displayOrder: 2,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.rfHeatmap,
  },
  {
    id: 'media-03',
    titleEs: 'Topología Lógica y Elevación de Rack 42U con Presupuesto PoE',
    titleEn: 'Logical Network Topology & 42U Rack Elevation with PoE Budget',
    descriptionEs: 'Vista dual de ingeniería de red mostrando el árbol jerárquico Core/Agregación/Acceso junto con el diagrama de elevación del rack IDF-02 y consumo PoE por switch.',
    descriptionEn: 'Dual network engineering view displaying the Core/Aggregation/Access tree alongside the IDF-02 42U rack elevation diagram and per-switch PoE budget bars.',
    altEs: 'Topología de red y elevación de rack en BWP InfraDesign Studio',
    altEn: 'Network topology and rack elevation in BWP InfraDesign Studio',
    category: 'Topología',
    displayOrder: 3,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.topologyRack,
  },
  {
    id: 'media-04',
    titleEs: 'Arquitectura Hotelera — Resort & Centro de Convenciones',
    titleEn: 'Hospitality Architecture — Resort & Convention Center',
    descriptionEs: 'Material comercial para el sector de hotelería y complejos turísticos.',
    descriptionEn: 'Commercial visual asset for the hospitality and resort sector.',
    altEs: 'Complejo hotelero moderno al atardecer',
    altEn: 'Modern hotel and convention resort at twilight',
    category: 'Material comercial',
    displayOrder: 4,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.hospitality,
  },
  {
    id: 'media-05',
    titleEs: 'Arquitectura Corporativa — Sede Empresarial',
    titleEn: 'Corporate Architecture — Enterprise Headquarters',
    descriptionEs: 'Material comercial para el sector de edificios corporativos y oficinas.',
    descriptionEn: 'Commercial visual asset for corporate towers and office buildings.',
    altEs: 'Edificio corporativo de cristal y acero',
    altEn: 'Glass and steel corporate headquarters building',
    category: 'Material comercial',
    displayOrder: 5,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.corporate,
  },
  {
    id: 'media-06',
    titleEs: 'Arquitectura Industrial — Centro Logístico Automatizado',
    titleEn: 'Industrial Architecture — Automated Logistics Facility',
    descriptionEs: 'Material comercial para naves industriales, bodegas y centros de distribución.',
    descriptionEn: 'Commercial visual asset for industrial plants, warehouses, and distribution centers.',
    altEs: 'Interior de planta logística industrial con bandejas de cableado',
    altEn: 'Interior of an industrial logistics facility with overhead cable trays',
    category: 'Material comercial',
    displayOrder: 6,
    language: 'ES/EN',
    published: true,
    updatedAt: '2026-12-10',
    softwareVersion: '2.4.0-x64',
    imageUrl: IMAGE_PATHS.industrial,
  },
];

export const SOFTWARE_RELEASES: SoftwareRelease[] = [
  {
    id: 'rel-2.4.0',
    version: '2.4.0',
    releaseDate: '2026-11-18',
    os: 'Windows 10 / Windows 11 Pro & Enterprise',
    architecture: 'x64 (64-bit nativo)',
    installerSizeMb: 184.6,
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    status: 'available',
    digitallySigned: true,
    requirementsEs: [
      'Sistema Operativo: Windows 10 (versión 21H2+) o Windows 11 de 64 bits',
      'Procesador: Intel Core i5 / AMD Ryzen 5 (4 núcleos o superior recomendado para vistas 3D)',
      'Memoria RAM: 8 GB mínimo (16 GB recomendado para proyectos multi-edificio)',
      'Gráficos: GPU compatible con DirectX 11 / OpenGL 4.5 con 2 GB VRAM',
      'Almacenamiento: 1.5 GB de espacio libre en SSD + espacio para bases locales SQLite de proyectos',
    ],
    requirementsEn: [
      'Operating System: Windows 10 (21H2+) or Windows 11 64-bit',
      'Processor: Intel Core i5 / AMD Ryzen 5 (4+ cores recommended for 3D viewports)',
      'RAM: 8 GB minimum (16 GB recommended for multi-building projects)',
      'Graphics: DirectX 11 / OpenGL 4.5 compatible GPU with 2 GB VRAM',
      'Storage: 1.5 GB available SSD space + storage for local SQLite project databases',
    ],
    notesEs: [
      'Nuevo motor de elevación de racks 42U sincronizado en tiempo real con el balance de potencia PoE+/PoE++.',
      'Mejora en la precisión del cálculo de atenuación RF por espesor y material de muros en el editor 2D.',
      'Simulación interactiva para habitaciones de hotel: vinculación de cerradura inteligente, lector y ahorrador de energía.',
      'Exportador de memoria técnica PDF optimizado con tablas de parcheo puerto a puerto y desglose BOM por nivel.',
      'Optimización de rendimiento en proyectos locales SQLite con más de 500 dispositivos activos.',
    ],
    notesEn: [
      'New 42U rack elevation engine synchronized in real time with PoE+/PoE++ power budget calculations.',
      'Improved RF attenuation accuracy accounting for wall thickness and material properties in the 2D editor.',
      'Interactive hospitality room simulation linking smart locks, card readers, and energy saver switches.',
      'Enhanced PDF technical submittal exporter featuring port-to-port patching schedules and per-floor BOM tables.',
      'SQLite local project engine performance optimization for designs exceeding 500 active devices.',
    ],
  },
  {
    id: 'rel-2.3.2',
    version: '2.3.2',
    releaseDate: '2026-08-04',
    os: 'Windows 10 / Windows 11',
    architecture: 'x64 (64-bit nativo)',
    installerSizeMb: 176.2,
    sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
    status: 'available',
    digitallySigned: true,
    requirementsEs: [
      'Windows 10 / 11 de 64 bits',
      '8 GB RAM · GPU compatible con aceleración 3D',
    ],
    requirementsEn: [
      'Windows 10 / 11 64-bit',
      '8 GB RAM · 3D hardware-accelerated GPU',
    ],
    notesEs: [
      'Incorporación del panel de Validación de Ingeniería con alertas para tramos Ethernet mayores a 90 metros.',
      'Soporte ampliado de conos visuales 3D para cámaras IP domo y bullet con ajuste de ángulo azimutal.',
      'Exportación directa de inventario y presupuesto a formato CSV compatible con Microsoft Excel.',
    ],
    notesEn: [
      'Added Engineering Validation panel with automated alerts for Ethernet copper runs exceeding 90 meters.',
      'Expanded 3D field-of-view cones for dome and bullet IP cameras with azimuth angle controls.',
      'Direct Bill of Materials and budget export to Microsoft Excel-compatible CSV format.',
    ],
  },
];

export interface DocArticle {
  id: string;
  categoryEs: string;
  categoryEn: string;
  titleEs: string;
  titleEn: string;
  version: string;
  summaryEs: string;
  summaryEn: string;
  sections: {
    headingEs: string;
    headingEn: string;
    bodyEs: string;
    bodyEn: string;
  }[];
}

export const DOCUMENTATION_ARTICLES: DocArticle[] = [
  {
    id: 'getting-started-install',
    categoryEs: 'Getting Started',
    categoryEn: 'Getting Started',
    titleEs: 'Instalación, Activación y Configuración Inicial en Windows 64-bit',
    titleEn: 'Installation, Activation & Initial Setup on Windows 64-bit',
    version: 'v2.4.0',
    summaryEs: 'Guía paso a paso para verificar el hash SHA-256 del instalador oficial, ejecutar el despliegue en Windows y activar tu licencia comercial.',
    summaryEn: 'Step-by-step guide to verify the official installer SHA-256 hash, run setup on Windows, and activate your commercial license.',
    sections: [
      {
        headingEs: '1. Verificación de integridad del instalador',
        headingEn: '1. Installer Integrity Verification',
        bodyEs: 'Antes de ejecutar el instalador BWP-InfraDesign-Studio-2.4.0-x64.exe, puedes comprobar su firma digital emitida por BWP Software y comparar el hash SHA-256 publicado en el Download Center mediante PowerShell: Get-FileHash .\\BWP-InfraDesign-Studio-2.4.0-x64.exe -Algorithm SHA256.',
        bodyEn: 'Before running BWP-InfraDesign-Studio-2.4.0-x64.exe, verify the BWP Software digital signature and compare the SHA-256 checksum listed in the Download Center using PowerShell: Get-FileHash .\\BWP-InfraDesign-Studio-2.4.0-x64.exe -Algorithm SHA256.',
      },
      {
        headingEs: '2. Almacenamiento local de proyectos (SQLite)',
        headingEn: '2. Local Project Storage (SQLite)',
        bodyEs: 'BWP InfraDesign Studio almacena todos tus planos, dispositivos y presupuestos en archivos de proyecto locales autocontenidos basados en SQLite. Tus planos confidenciales permanecen en tu estación de trabajo y nunca necesitan subirse a servidores externos para validar la licencia.',
        bodyEn: 'BWP InfraDesign Studio stores all floor plans, devices, and budgets in self-contained local SQLite project files. Your confidential architectural plans remain on your workstation and never need to be uploaded to external servers for license validation.',
      },
    ],
  },
  {
    id: 'design-studio-2d-3d',
    categoryEs: 'Design Studio',
    categoryEn: 'Design Studio',
    titleEs: 'Calibración de Escala 2D, Niveles y Sincronización 3D',
    titleEn: '2D Scale Calibration, Multi-Floor Levels & 3D Synchronization',
    version: 'v2.4.0',
    summaryEs: 'Cómo importar un plano arquitectónico base, definir la escala métrica exacta y estructurar edificios con múltiples plantas.',
    summaryEn: 'How to import a base architectural floor plan, calibrate exact metric scale, and structure multi-story buildings.',
    sections: [
      {
        headingEs: '1. Calibración de referencia métrica',
        headingEn: '1. Metric Reference Calibration',
        bodyEs: 'Al importar un plano base, utiliza la herramienta "Calibrar Escala" seleccionando dos puntos cuya distancia real sea conocida (por ejemplo, un vano de puerta de 0.90m o un eje de columnas de 6.00m). Esto garantiza que el cálculo de metraje de cableado y los mapas de calor RF operen con dimensiones reales.',
        bodyEn: 'Upon importing a base plan, use the "Calibrate Scale" tool by clicking two points with a known real-world distance (such as a 0.90m doorway or a 6.00m column grid). This guarantees that cable length calculations and RF heatmaps operate on true physical dimensions.',
      },
      {
        headingEs: '2. Extrusión automática al entorno 3D',
        headingEn: '2. Automatic 3D Environment Extrusion',
        bodyEs: 'Cada muro trazado en el editor 2D incluye propiedades de altura de entrepiso y material. Al cambiar a la pestaña "Vista 3D", BWP InfraDesign Studio construye instantáneamente la maqueta isométrica respetando la elevación de cada dispositivo.',
        bodyEn: 'Every wall traced in the 2D editor includes ceiling height and material properties. Switching to the "3D View" tab immediately constructs the isometric model honoring each device mounting elevation.',
      },
    ],
  },
  {
    id: 'network-engineering-poe',
    categoryEs: 'Network Engineering',
    categoryEn: 'Network Engineering',
    titleEs: 'Topología de Red, Presupuesto PoE y Mapas RF Preliminares',
    titleEn: 'Network Topology, PoE Budgeting & Preliminary RF Heatmaps',
    version: 'v2.4.0',
    summaryEs: 'Configuración de switches, asignación de puertos, balance de potencia PoE y criterios técnicos para simulaciones inalámbricas Wi-Fi.',
    summaryEn: 'Configuring switches, port mapping, PoE power balancing, and technical criteria for Wi-Fi wireless simulations.',
    sections: [
      {
        headingEs: '1. Balance de potencia PoE y límite de canal Ethernet',
        headingEn: '1. PoE Power Balance & Ethernet Channel Limits',
        bodyEs: 'Al vincular cámaras IP, lectores o puntos de acceso a un switch, el motor de validación suma la demanda en vatios (W) y comprueba la longitud de ruta ortogonal más la caída vertical hacia el rack IDF. Si el tramo supera los 90 metros de enlace permanente, el sistema sugiere un IDF intermedio o enlace de fibra óptica.',
        bodyEn: 'When binding IP cameras, readers, or access points to a switch, the validation engine aggregates wattage (W) demand and checks orthogonal route length plus vertical riser drops to the IDF rack. If a span exceeds 90 meters of permanent link, the studio recommends an intermediate IDF or fiber optic uplink.',
      },
      {
        headingEs: '2. Interpretación responsable de Mapas RF',
        headingEn: '2. Responsible Interpretation of RF Heatmaps',
        bodyEs: 'El mapa RF calcula la propagación en 2.4 GHz y 5 GHz según la atenuación declarada en cada muro (concreto, tablaroca, vidrio). Como buena práctica de ingeniería, toda predicción de software debe complementarse con mediciones reales en sitio cuando las condiciones del edificio lo exijan.',
        bodyEn: 'The RF heatmap models 2.4 GHz and 5 GHz propagation based on the attenuation assigned to each wall (concrete, drywall, glass). As standard engineering practice, software predictions must be complemented with physical on-site measurements whenever building conditions require.',
      },
    ],
  },
  {
    id: 'security-infrastructure-cctv-access',
    categoryEs: 'Security Infrastructure',
    categoryEn: 'Security Infrastructure',
    titleEs: 'Planificación de Cámaras IP, Cerraduras Inteligentes y Control de Acceso',
    titleEn: 'IP Camera Planning, Smart Locks & Access Control Systems',
    version: 'v2.4.0',
    summaryEs: 'Diseño de conos de visión CCTV y simulaciones de habitaciones con control de acceso e iluminación por tarjeta.',
    summaryEn: 'Designing CCTV field-of-view cones and room simulations with card-linked access control and lighting.',
    sections: [
      {
        headingEs: '1. Altura, azimut y apertura focal en CCTV',
        headingEn: '1. Mounting Height, Azimuth & Focal Aperture in CCTV',
        bodyEs: 'Ajusta el ángulo de orientación y apertura de cada cámara para verificar visualmente que los accesos, pasillos y cajas POS queden cubiertos sin obstrucciones.',
        bodyEn: 'Adjust orientation and aperture angles on each camera to visually verify that entrances, corridors, and POS lanes are covered without obstruction.',
      },
      {
        headingEs: '2. Simulación de control de acceso y ahorro energético',
        headingEn: '2. Access Control & Energy Saver Simulation',
        bodyEs: 'En proyectos hoteleros y corporativos, puedes vincular lectores de tarjeta, cerraduras electrónicas y módulos de iluminación/energía para validar su operación lógica dentro del modelo.',
        bodyEn: 'In hospitality and corporate projects, link card readers, smart locks, and energy/lighting modules to validate their logical interaction inside the studio.',
      },
    ],
  },
  {
    id: 'project-documentation-bom',
    categoryEs: 'Project Documentation',
    categoryEn: 'Project Documentation',
    titleEs: 'Generación de Inventarios (BOM), Presupuestos y Reportes Técnicos',
    titleEn: 'Generating Bills of Materials (BOM), Budgets & Technical Reports',
    version: 'v2.4.0',
    summaryEs: 'Cómo exportar el cómputo de materiales, matriz de conexiones y memoria descriptiva en formatos verificados PDF y CSV.',
    summaryEn: 'How to export material schedules, connection matrices, and technical engineering reports to verified PDF and CSV formats.',
    sections: [
      {
        headingEs: '1. Sincronización entre el plano y el presupuesto',
        headingEn: '1. Synchronization Between Floor Plan & Budget',
        bodyEs: 'Cada equipo del catálogo conserva su marca, modelo y precio unitario registrado. Al exportar el reporte, obtienes el costo total por edificio, planta y especialidad sin fórmulas manuales.',
        bodyEn: 'Every catalog item retains its registered brand, model, and unit cost. Exporting the report produces total costs grouped by building, floor, and discipline without manual formulas.',
      },
    ],
  },
  {
    id: 'troubleshooting-activation',
    categoryEs: 'Troubleshooting',
    categoryEn: 'Troubleshooting',
    titleEs: 'Solución de Problemas de Instalación, GPU 3D y Activación Offline',
    titleEn: 'Troubleshooting Installation, 3D GPU Rendering & Offline Activation',
    version: 'v2.4.0',
    summaryEs: 'Respuestas a dudas frecuentes sobre controladores gráficos para el editor 3D y política de gracia sin conexión para licencias activas.',
    summaryEn: 'Answers to common questions regarding 3D graphics drivers and offline grace policies for active workstation licenses.',
    sections: [
      {
        headingEs: '1. Funcionamiento sin conexión a internet',
        headingEn: '1. Working Offline Without Internet Connectivity',
        bodyEs: 'Una vez activada la licencia mediante un token criptográfico firmado por el servidor central de BWP, la aplicación de escritorio puede operar en campo sin conexión durante el período de gracia configurado, manteniendo tus proyectos SQLite locales totalmente accesibles.',
        bodyEn: 'Once a license is activated via a cryptographic token signed by the BWP central licensing server, the desktop studio operates in the field offline within the configured grace period while keeping local SQLite projects fully accessible.',
      },
    ],
  },
];

export const INITIAL_LEADS: LeadRequest[] = [
  {
    id: 'lead-101',
    fullName: 'Ing. Roberto Salazar',
    company: 'Grupo Hotelero Pacífico S.A.',
    email: 'rsalazar@pacifico-hoteles.com',
    country: 'México',
    planId: 'plan-3y',
    planName: 'Licencia Corporativa — 3 Años',
    planPriceUsd: 'US$278.99',
    message: 'Requerimos estandarizar la planificación de Wi-Fi, cerraduras inteligentes y CCTV en 4 desarrollos hoteleros.',
    status: 'approved',
    createdAt: '2026-12-08T14:20:00.000Z',
  },
  {
    id: 'lead-102',
    fullName: 'Arq. Mariana Guzmán',
    company: 'Vértice Ingeniería & Arquitectura',
    email: 'mguzman@vertice-ing.co',
    country: 'Colombia',
    planId: 'plan-1y',
    planName: 'Licencia Profesional — 1 Año',
    planPriceUsd: 'US$189.99',
    message: 'Coordinación de cuartos IDF y rutas de cableado estructurado para edificio corporativo de 9 pisos.',
    status: 'in_review',
    createdAt: '2026-12-09T18:05:00.000Z',
  },
  {
    id: 'lead-103',
    fullName: 'David Vance',
    company: 'Apex NetSystems Integrators',
    email: 'dvance@apexnetsystems.io',
    country: 'United States',
    planId: 'plan-1y',
    planName: 'Professional License — 1 Year',
    planPriceUsd: 'US$189.99',
    message: 'Looking to streamline our 3D client proposals and PoE rack elevation reports.',
    status: 'new',
    createdAt: '2026-12-10T09:10:00.000Z',
  },
];

export const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'tkt-501',
    ticketCode: 'BWP-SUP-2026-089',
    customerName: 'Ing. Roberto Salazar',
    customerEmail: 'rsalazar@pacifico-hoteles.com',
    category: 'activation',
    priority: 'normal',
    subject: 'Autorización de segunda estación portátil para inspección en obra',
    description: 'Hemos activado nuestra estación principal en oficina y deseamos activar la segunda instalación incluida en el plan en una laptop Windows 11 Pro.',
    softwareVersion: '2.4.0-x64',
    status: 'resolved',
    assignee: 'BWP Technical Support',
    createdAt: '2026-12-09T11:30:00.000Z',
  },
  {
    id: 'tkt-502',
    ticketCode: 'BWP-SUP-2026-094',
    customerName: 'Carlos Mendoza',
    customerEmail: 'cmendoza@andestelecom.pe',
    category: 'licensing',
    priority: 'high',
    subject: 'Consulta sobre renovación de licencia de 6 meses a plan de 3 años',
    description: 'Nuestra licencia de 6 meses vence el próximo mes y queremos actualizar al plan corporativo de 3 años (US$278.99).',
    softwareVersion: '2.4.0-x64',
    status: 'in_review',
    assignee: 'BWP License Manager',
    createdAt: '2026-12-10T08:15:00.000Z',
  },
];

export const INITIAL_LICENSES: LicenseRecord[] = [
  {
    id: 'lic-1001',
    licenseKey: 'BWP-IDS-3Y-9F8A-44C1-2026',
    customerEmail: 'rsalazar@pacifico-hoteles.com',
    company: 'Grupo Hotelero Pacífico S.A.',
    planId: 'plan-3y',
    planName: 'Licencia Corporativa — 3 Años',
    status: 'active',
    activatedAt: '2026-11-20T10:00:00.000Z',
    expiresAt: '2029-11-20T10:00:00.000Z',
    maxDevices: 3,
    activeDevices: 2,
    offlineGraceDays: 14,
    signatureHash: '8f9d2a1c4b7e6d5f3a2c1b0e9d8f7a6b9c8d7e6f5a4b3c2d',
  },
  {
    id: 'lic-1002',
    licenseKey: 'BWP-IDS-1Y-7B2D-91E0-2026',
    customerEmail: 'cmendoza@andestelecom.pe',
    company: 'Andes Telecom Integradores',
    planId: 'plan-1y',
    planName: 'Licencia Profesional — 1 Año',
    status: 'active',
    activatedAt: '2026-06-15T10:00:00.000Z',
    expiresAt: '2027-06-15T10:00:00.000Z',
    maxDevices: 2,
    activeDevices: 1,
    offlineGraceDays: 14,
    signatureHash: '3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b',
  },
  {
    id: 'lic-1003',
    licenseKey: 'BWP-IDS-6M-1A4C-88F2-2026',
    customerEmail: 'mguzman@vertice-ing.co',
    company: 'Vértice Ingeniería & Arquitectura',
    planId: 'plan-6m',
    planName: 'Licencia Profesional — 6 Meses',
    status: 'pending',
    activatedAt: null,
    expiresAt: null,
    maxDevices: 1,
    activeDevices: 0,
    offlineGraceDays: 14,
    signatureHash: '1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f',
  },
];
