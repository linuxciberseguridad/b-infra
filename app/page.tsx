'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useBwp } from '@/lib/bwp-context';
import { formatUsdFromCents } from '@/lib/bwp-domain';
import {
  IMAGE_PATHS,
  PROFESSIONALS_LIST,
  INDUSTRIES_DATA,
  SHOWCASE_PROJECTS,
} from '@/lib/bwp-catalog';
import {
  ArrowRight,
  Maximize2,
  X,
  Check,
  Layers,
  Box,
  Network,
  Shield,
  Wifi,
  FileSpreadsheet,
  ChevronDown,
  Monitor,
  Compass,
} from 'lucide-react';

export default function HomePage() {
  const { locale, plans, openLicenseModal } = useBwp();
  const [activeVisualTab, setActiveVisualTab] = useState<string>('3d');
  const [zoomedImage, setZoomedImage] = useState<{ url: string; title: string; caption: string } | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visualTabs = [
    {
      id: '2d',
      labelEs: 'Plano 2D',
      labelEn: '2D Floor Plan',
      titleEs: 'Editor Arquitectónico 2D Acotado y Multi-Capa',
      titleEn: 'Dimensioned & Multi-Layer 2D Architectural Editor',
      descEs:
        'Importa planos arquitectónicos base, calibra la escala métrica exacta, traza paredes con espesor y material, y organiza edificios por niveles y habitaciones.',
      descEn:
        'Import base architectural plans, calibrate exact metric scales, trace walls with thickness and material attributes, and organize buildings by levels and rooms.',
      imageUrl: IMAGE_PATHS.rfHeatmap,
    },
    {
      id: '3d',
      labelEs: 'Vista 3D',
      labelEn: '3D View',
      titleEs: 'Visualización Volumétrica 3D de Infraestructura Tecnológica',
      titleEn: '3D Volumetric Visualization of Technology Infrastructure',
      descEs:
        'Inspecciona pisos, muros, cubiertas, altura de montaje de cámaras y APs, rutas de cableado Cat6A/Fibra y cuartos IDF en perspectiva isométrica o libre.',
      descEn:
        'Inspect floors, walls, ceilings, camera and AP mounting heights, Cat6A/Fiber cabling routes, and IDF rooms in isometric or free perspective.',
      imageUrl: IMAGE_PATHS.hero3d,
    },
    {
      id: 'topology',
      labelEs: 'Topología',
      labelEn: 'Topology',
      titleEs: 'Árbol de Topología Lógica y Elevación de Racks 42U',
      titleEn: 'Logical Topology Tree & 42U Rack Elevation',
      descEs:
        'Visualiza la jerarquía desde el Router Core hasta switches de agregación, switches PoE de acceso, paneles de parcheo y enlaces de fibra óptica.',
      descEn:
        'Visualize the hierarchy from Core Router down to aggregation switches, PoE access switches, patch panels, and fiber optic trunks.',
      imageUrl: IMAGE_PATHS.topologyRack,
    },
    {
      id: 'rf',
      labelEs: 'Mapa RF',
      labelEn: 'RF Heatmap',
      titleEs: 'Simulación Preliminar de Cobertura Inalámbrica Wi-Fi (dBm)',
      titleEn: 'Preliminary Wi-Fi RF Coverage Heatmap Simulation (dBm)',
      descEs:
        'Evalúa la propagación de radiofrecuencia considerando la atenuación de muros para ubicar puntos de acceso con precisión antes de realizar mediciones en sitio.',
      descEn:
        'Evaluate radio frequency propagation accounting for wall attenuation to position access points accurately prior to on-site surveys.',
      imageUrl: IMAGE_PATHS.rfHeatmap,
    },
    {
      id: 'catalog',
      labelEs: 'Catálogo de equipos',
      labelEn: 'Equipment Catalog',
      titleEs: 'Inspector de Propiedades Técnicas y Catálogo de Dispositivos',
      titleEn: 'Technical Properties Inspector & Device Catalog',
      descEs:
        'Registra marca, modelo, dirección IP, MAC, puerto de switch asignado, consumo PoE (W), altura de instalación y precio unitario por componente.',
      descEn:
        'Track brand, model, IP address, MAC, assigned switch port, PoE draw (W), mounting height, and unit price per hardware component.',
      imageUrl: IMAGE_PATHS.hero3d,
    },
    {
      id: 'docs',
      labelEs: 'Documentación',
      labelEn: 'Documentation',
      titleEs: 'Inventario Técnico (BOM), Presupuestos y Entregables de Ingeniería',
      titleEn: 'Technical Inventory (BOM), Budgets & Engineering Deliverables',
      descEs:
        'Transforma automáticamente los dispositivos y tramos de cable del plano en listas de materiales cuantificadas, tablas de conexión y memorias técnicas.',
      descEn:
        'Automatically convert floor plan devices and cable spans into quantified Bills of Materials, patching schedules, and technical submittals.',
      imageUrl: IMAGE_PATHS.topologyRack,
    },
    {
      id: 'analysis',
      labelEs: 'Análisis de ingeniería',
      labelEn: 'Engineering Analysis',
      titleEs: 'Validación de Distancias Ethernet, Capacidad de Puertos y Balance PoE',
      titleEn: 'Ethernet Span Distance, Port Capacity & PoE Balance Validation',
      descEs:
        'Identifica tramos de cobre que superan los 90m, switches con sobrecarga de potencia PoE o cámaras y puntos de acceso sin puerto asignado.',
      descEn:
        'Detect copper runs exceeding 90m, switches with overloaded PoE power budgets, or cameras and access points missing an assigned port.',
      imageUrl: IMAGE_PATHS.topologyRack,
    },
  ];

  const currentTab = visualTabs.find((t) => t.id === activeVisualTab) ?? visualTabs[1];

  const sixMainFeatures = [
    {
      slug: '2d-design',
      icon: Layers,
      titleEs: 'Diseño arquitectónico 2D',
      titleEn: '2D Architectural Design',
      descEs:
        'Organiza edificios, niveles, habitaciones, muros, puertas y escalas métricas precisas sobre planos arquitectónicos.',
      descEn:
        'Organize buildings, floor levels, rooms, walls, doors, and exact metric scales directly over architectural plans.',
    },
    {
      slug: '3d-visualization',
      icon: Box,
      titleEs: 'Visualización tecnológica 3D',
      titleEn: '3D Technology Visualization',
      descEs:
        'Inspecciona pisos, paredes, alturas de montaje, canalizaciones, racks y conexiones dentro de un entorno tridimensional.',
      descEn:
        'Inspect floors, walls, mounting heights, pathways, racks, and connections inside an interactive 3D environment.',
    },
    {
      slug: 'network-design',
      icon: Network,
      titleEs: 'Planificación de redes',
      titleEn: 'Network & Cabling Planning',
      descEs:
        'Diseña topologías con routers, switches, racks, enlaces Ethernet, fibra óptica, asignación de puertos y alimentación PoE.',
      descEn:
        'Design topologies with routers, switches, racks, Ethernet runs, fiber optics, port mapping, and PoE power budgets.',
    },
    {
      slug: 'video-surveillance',
      icon: Shield,
      titleEs: 'Videovigilancia y control de acceso',
      titleEn: 'Video Surveillance & Access Control',
      descEs:
        'Planifica ángulos de cámaras IP, cerraduras inteligentes, lectores de tarjetas y simulaciones visuales de acceso.',
      descEn:
        'Plan IP camera viewing cones, smart locks, keycard readers, and visual room access simulations.',
    },
    {
      slug: 'wifi-planning',
      icon: Wifi,
      titleEs: 'Planificación inalámbrica',
      titleEn: 'Wireless & RF Planning',
      descEs:
        'Genera mapas de calor RF y predicciones preliminares de cobertura Wi-Fi considerando la geometría de los muros.',
      descEn:
        'Generate RF heatmaps and preliminary Wi-Fi coverage predictions accounting for architectural wall geometry.',
    },
    {
      slug: 'documentation',
      icon: FileSpreadsheet,
      titleEs: 'Documentación e inventario técnico',
      titleEn: 'Documentation & Technical Inventory',
      descEs:
        'Consolida listas de materiales (BOM), cómputo de cableado, costos registrados y reportes técnicos exportables.',
      descEn:
        'Consolidate Bills of Materials (BOM), cable length totals, registered unit costs, and exportable technical reports.',
    },
  ];

  const commercialBenefits = [
    {
      titleEs: 'Centralizar la planificación tecnológica',
      titleEn: 'Centralize technology planning',
      descEs: 'Reúne redes, Wi-Fi, videovigilancia, control de acceso y cableado estructurado en un único archivo de proyecto.',
      descEn: 'Unify networking, Wi-Fi, video surveillance, access control, and structured cabling inside a single project file.',
    },
    {
      titleEs: 'Identificar posibles problemas de diseño',
      titleEn: 'Identify design issues early',
      descEs: 'Detecta enlaces fuera de distancia estándar, puertos saturados o puntos ciegos de cámaras antes de ir a obra.',
      descEn: 'Spot out-of-spec cable spans, saturated switch ports, or camera blind spots before stepping onto the job site.',
    },
    {
      titleEs: 'Organizar dispositivos y conexiones',
      titleEn: 'Organize devices and connections',
      descEs: 'Mantén trazabilidad exacta de cada puerto de switch, dirección IP, ubicación por planta y rack IDF.',
      descEn: 'Maintain exact traceability of every switch port, IP address, floor location, and IDF rack assignment.',
    },
    {
      titleEs: 'Mejorar la presentación de propuestas',
      titleEn: 'Elevate technical proposals',
      descEs: 'Presenta a tus clientes vistas 3D claras, mapas RF y diagramas de topología que transmiten rigor de ingeniería.',
      descEn: 'Present clients with clear 3D views, RF heatmaps, and topology diagrams that demonstrate engineering rigor.',
    },
    {
      titleEs: 'Facilitar la elaboración de presupuestos',
      titleEn: 'Streamline project budgeting',
      descEs: 'Obtén conteos automáticos de equipos y estimaciones de cableado sincronizados directamente con el plano.',
      descEn: 'Get automated device counts and cable length estimates synchronized directly with your architectural floor plan.',
    },
    {
      titleEs: 'Coordinar arquitectura e ingeniería',
      titleEn: 'Coordinate architecture and engineering',
      descEs: 'Alinea a arquitectos, ingenieros IT, eléctricos e instaladores sobre una misma referencia espacial.',
      descEn: 'Align architects, IT engineers, electrical teams, and installers around a shared spatial reference.',
    },
    {
      titleEs: 'Reducir modificaciones innecesarias durante la instalación',
      titleEn: 'Reduce unnecessary changes during installation',
      descEs: 'Planificar sobre el plano evita improvisaciones en el tendido de canalizaciones y ubicación de equipos.',
      descEn: 'Planning over the blueprint prevents costly on-site improvisation during conduit routing and hardware mounting.',
    },
  ];

  const faqs = [
    {
      qEs: '¿BWP InfraDesign Studio es una aplicación web o un software de escritorio?',
      qEn: 'Is BWP InfraDesign Studio a web app or desktop software?',
      aEs: 'BWP InfraDesign Studio es una aplicación profesional nativa de escritorio para Windows (64 bits). Este portal web oficial tiene como finalidad presentar el software, mostrar sus módulos, gestionar licencias comerciales, brindar documentación técnica y autorizar las descargas.',
      aEn: 'BWP InfraDesign Studio is a native professional desktop application for 64-bit Windows. This official web portal serves to present the software, showcase its modules, manage commercial licenses, provide documentation, and authorize installer downloads.',
    },
    {
      qEs: '¿Sustituye a AutoCAD, Revit o herramientas de cálculo estructural?',
      qEn: 'Does it replace AutoCAD, Revit, or structural engineering software?',
      aEs: 'No. BWP InfraDesign Studio complementa el trabajo de arquitectos, ingenieros e integradores. No es un sustituto de AutoCAD, Revit ni de herramientas certificadas de ingeniería civil o estructural; su especialización exclusiva es la planificación, modelado 2D/3D y documentación de la infraestructura tecnológica instalada dentro de los edificios.',
      aEn: 'No. BWP InfraDesign Studio complements the workflow of architects, engineers, and integrators. It does not replace AutoCAD, Revit, or certified civil/structural tools; its dedicated specialization is planning, 2D/3D modeling, and documenting the technology infrastructure installed inside buildings.',
    },
    {
      qEs: '¿Los precios de las licencias son pagos mensuales o por el período completo?',
      qEn: 'Are license prices billed monthly or for the entire contracted period?',
      aEs: 'Todos los precios publicados (US$99.99 por 6 meses, US$189.99 por 1 año y US$278.99 por 3 años) corresponden al pago total por todo el período contratado. No son cargos mensuales recurrentes.',
      aEn: 'All published prices (US$99.99 for 6 months, US$189.99 for 1 year, and US$278.99 for 3 years) represent the total single payment for the entire contracted duration. They are not monthly recurring fees.',
    },
    {
      qEs: '¿Dónde se almacenan los planos y proyectos de mis clientes?',
      qEn: 'Where are my clients’ architectural floor plans and projects stored?',
      aEs: 'Tus proyectos se guardan localmente en tu estación de trabajo Windows mediante una base de datos SQLite autocontenida. No es necesario subir ni transferir los planos confidenciales de tus clientes al servidor web para validar tu licencia.',
      aEn: 'Your projects are stored locally on your Windows workstation using a self-contained SQLite project database. You never need to upload or transfer confidential client floor plans to the web server to validate your license.',
    },
    {
      qEs: '¿Las simulaciones Wi-Fi RF y validaciones de ingeniería reemplazan las mediciones en sitio?',
      qEn: 'Do Wi-Fi RF simulations and engineering validations replace on-site measurements?',
      aEs: 'Las predicciones de mapas RF y las comprobaciones del motor de validación son herramientas de diseño preliminar y asistencia a la ingeniería. Deben complementarse con mediciones reales en sitio (site survey) y con las certificaciones instrumentales o normativas locales aplicables a cada proyecto.',
      aEn: 'RF heatmap predictions and validation engine checks are preliminary design and engineering-assistance tools. They must be complemented with physical on-site measurements (site surveys) and certified field testing required by local regulations.',
    },
  ];

  const mainPlans = plans.filter((p) => p.status === 'active');

  return (
    <div>
      {/* SECTION 1. HERO PRINCIPAL */}
      <section className="relative bg-white border-b border-[#E1E7DF] pt-10 pb-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-mono font-semibold tracking-wider text-[#34483B]">
                PROFESSIONAL INFRASTRUCTURE DESIGN SOFTWARE
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-[#212824] leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                {locale === 'es'
                  ? 'Diseña la infraestructura tecnológica antes de instalarla.'
                  : 'Design technology infrastructure before installing it.'}
              </h1>

              <p className="text-base text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'Planifica redes, videovigilancia, Wi-Fi, cableado y sistemas de acceso sobre planos arquitectónicos. Visualiza tus proyectos en 3D y transforma tus diseños en documentación profesional.'
                  : 'Plan networks, video surveillance, Wi-Fi, structured cabling, and access systems over architectural floor plans. Visualize projects in 3D and transform your designs into professional documentation.'}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href="#visual-experience"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#212824] text-[#CBF780] text-sm font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{locale === 'es' ? 'Explorar el software' : 'Explore the software'}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-[#E1E7DF] bg-[#F8FAF7] text-[#212824] text-sm font-semibold hover:border-[#212824] transition-colors whitespace-nowrap shrink-0"
                >
                  {locale === 'es' ? 'Ver licencias' : 'View licenses'}
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-2 text-xs text-[#59645D]">
                <Monitor className="w-4 h-4 text-[#34483B] shrink-0" />
                <span>
                  {locale === 'es'
                    ? 'Disponible para Windows de 64 bits'
                    : 'Available for 64-bit Windows'}
                </span>
                <span aria-hidden="true">·</span>
                <span>BWP Software</span>
                <span aria-hidden="true">·</span>
                <span>Created by Bryan Carcamo</span>
              </div>
            </div>

            {/* Software Screenshot Hero Protagonist */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-[#E1E7DF] bg-[#212824] p-2 shadow-lg">
                <div className="flex items-center justify-between px-3 py-2 border-b border-[#34483B] text-xs font-mono text-[#E1E7DF]">
                  <span>BWP InfraDesign Studio — 3D Viewport & Object Properties (Windows x64)</span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: IMAGE_PATHS.hero3d,
                        title:
                          locale === 'es'
                            ? 'BWP InfraDesign Studio — Editor 3D, Jerarquía del Proyecto y Propiedades'
                            : 'BWP InfraDesign Studio — 3D Editor, Project Hierarchy & Object Properties',
                        caption:
                          locale === 'es'
                            ? 'Entorno de ingeniería mostrando pisos, muros, rutas Cat6A/Fibra, racks IDF y propiedades del dispositivo WAP215.'
                            : 'Engineering workspace displaying floors, walls, Cat6A/Fiber pathways, IDF racks, and WAP215 device properties.',
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-[#CBF780] hover:underline whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{locale === 'es' ? 'Ampliar captura' : 'Expand capture'}</span>
                  </button>
                </div>
                <div className="relative aspect-video w-full overflow-hidden rounded-b-lg bg-[#161B18]">
                  <img
                    src={IMAGE_PATHS.hero3d}
                    alt={
                      locale === 'es'
                        ? 'Captura de BWP InfraDesign Studio mostrando el editor 3D, las propiedades de dispositivos y la estructura del proyecto'
                        : 'Screenshot of BWP InfraDesign Studio showing the 3D editor, device properties, and project hierarchy'
                    }
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2. QUÉ ES BWP INFRADESIGN STUDIO */}
      <section className="py-16 lg:py-20 bg-[#F8FAF7] border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-mono text-[#34483B]">
                {locale === 'es'
                  ? 'DEL PLANO ARQUITECTÓNICO A LA PLANIFICACIÓN TECNOLÓGICA'
                  : 'FROM ARCHITECTURAL BLUEPRINT TO TECHNOLOGY PLANNING'}
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]"
                style={{ textWrap: 'balance' }}
              >
                {locale === 'es'
                  ? 'Una plataforma. Toda tu infraestructura tecnológica.'
                  : 'One platform. Your entire technology infrastructure.'}
              </h2>
              <p className="text-base text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'BWP InfraDesign Studio conecta la arquitectura de un edificio con la ingeniería de su infraestructura tecnológica, facilitando la planificación de dispositivos, conexiones, espacios y documentación desde un entorno visual centralizado.'
                  : 'BWP InfraDesign Studio connects a building’s architecture with its technology infrastructure engineering, streamlining the planning of devices, connections, spaces, and documentation from a centralized visual environment.'}
              </p>
              <p className="text-sm text-[#59645D] leading-relaxed">
                {locale === 'es'
                  ? 'El producto complementa el trabajo de arquitectos, ingenieros e integradores. Su especialización es la infraestructura tecnológica instalada dentro de los edificios: redes de datos, telecomunicaciones, Wi-Fi, videovigilancia, cableado estructurado y control de acceso.'
                  : 'The software complements the work of architects, engineers, and systems integrators. Its focus is the technology infrastructure installed inside buildings: data networks, telecommunications, Wi-Fi, video surveillance, structured cabling, and access control.'}
              </p>
              <div className="pt-2">
                <Link
                  href="/product"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#212824] hover:text-[#34483B] underline decoration-[#CBF780] decoration-2 underline-offset-4"
                >
                  <span>
                    {locale === 'es'
                      ? 'Conocer el posicionamiento técnico y categorías del software'
                      : 'Explore technical positioning and software categories'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#E1E7DF] bg-white p-3 space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-[#212824]">
                  <img
                    src={IMAGE_PATHS.rfHeatmap}
                    alt={locale === 'es' ? 'Editor 2D y mapa RF' : '2D Editor and RF heatmap'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#212824]">
                    {locale === 'es' ? 'Diseño en 2D sobre planos reales' : '2D Design over real blueprints'}
                  </h3>
                  <p className="text-xs text-[#59645D] mt-1">
                    {locale === 'es'
                      ? 'Cotas, muros, niveles, cuartos IDF y predicción de cobertura inalámbrica.'
                      : 'Dimensions, walls, floor levels, IDF closets, and wireless coverage prediction.'}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E1E7DF] bg-white p-3 space-y-3">
                <div className="aspect-video rounded-lg overflow-hidden bg-[#212824]">
                  <img
                    src={IMAGE_PATHS.topologyRack}
                    alt={locale === 'es' ? 'Topología y elevación de rack' : 'Topology and rack elevation'}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#212824]">
                    {locale === 'es' ? 'Topología, Racks y Balance PoE' : 'Topology, Racks & PoE Balance'}
                  </h3>
                  <p className="text-xs text-[#59645D] mt-1">
                    {locale === 'es'
                      ? 'Sincronización entre ubicación física en planta, puertos de switch y documentación BOM.'
                      : 'Synchronization between physical floor placement, switch ports, and BOM schedules.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3. FUNCIONALIDADES DESTACADAS (6 CARACTERÍSTICAS PRINCIPALES) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#34483B] mb-2">
                {locale === 'es' ? 'ARQUITECTURA MODULAR DE INGENIERÍA' : 'MODULAR ENGINEERING ARCHITECTURE'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
                {locale === 'es' ? 'Funcionalidades destacadas' : 'Core Engineering Capabilities'}
              </h2>
            </div>
            <Link
              href="/features"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#212824] hover:text-[#34483B] whitespace-nowrap shrink-0"
            >
              <span>
                {locale === 'es' ? 'Ver los 9 módulos especializados' : 'Explore all 9 specialized modules'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sixMainFeatures.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <Link
                  key={feat.slug}
                  href={`/features/${feat.slug}`}
                  className="group rounded-xl border border-[#E1E7DF] bg-white p-6 hover:border-[#212824] transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-[#59645D]">
                      <span>0{idx + 1}.</span>
                      <IconComp className="w-4 h-4 text-[#34483B]" />
                    </div>
                    <h3 className="text-lg font-bold text-[#212824] group-hover:text-[#34483B] transition-colors">
                      {locale === 'es' ? feat.titleEs : feat.titleEn}
                    </h3>
                    <p className="text-sm text-[#59645D] leading-relaxed">
                      {locale === 'es' ? feat.descEs : feat.descEn}
                    </p>
                  </div>
                  <div className="pt-5 mt-4 border-t border-[#E1E7DF] flex items-center justify-between text-xs font-semibold text-[#212824]">
                    <span>{locale === 'es' ? 'Explorar módulo técnico' : 'Explore technical module'}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4. DEL PLANO A LA INFRAESTRUCTURA (4 ETAPAS) */}
      <section className="py-16 lg:py-20 bg-[#212824] text-white border-b border-[#34483B]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-[#CBF780]">
              {locale === 'es' ? 'FLUJO DE TRABAJO DE INGENIERÍA' : 'ENGINEERING WORKFLOW'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {locale === 'es' ? 'Del plano a la infraestructura en cuatro etapas' : 'From blueprint to infrastructure in four stages'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                titleEs: '01 — Importa el plano',
                titleEn: '01 — Import the blueprint',
                descEs: 'Incorpora los planos arquitectónicos del edificio y configura sus niveles y dimensiones.',
                descEn: 'Import the building architectural floor plans and configure floor levels and metric dimensions.',
              },
              {
                num: '02',
                titleEs: '02 — Diseña la infraestructura',
                titleEn: '02 — Design the infrastructure',
                descEs: 'Distribuye los dispositivos tecnológicos y configura sus propiedades.',
                descEn: 'Place technology devices across rooms and corridors and configure their properties.',
              },
              {
                num: '03',
                titleEs: '03 — Visualiza el proyecto',
                titleEn: '03 — Visualize the project',
                descEs: 'Inspecciona los espacios, equipos y conexiones mediante las herramientas 2D y 3D.',
                descEn: 'Inspect spaces, equipment elevations, and cabling connections using 2D and 3D tools.',
              },
              {
                num: '04',
                titleEs: '04 — Documenta la instalación',
                titleEn: '04 — Document the installation',
                descEs: 'Genera la documentación, inventarios y entregables compatibles con el software.',
                descEn: 'Generate technical documentation, BOM inventories, and deliverables supported by the studio.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#34483B] bg-[#191F1C] p-6 space-y-3"
              >
                <span className="text-xs font-mono text-[#CBF780] font-semibold">
                  {locale === 'es' ? `ETAPA ${step.num}` : `STAGE ${step.num}`}
                </span>
                <h3 className="text-base font-bold text-white">
                  {locale === 'es' ? step.titleEs : step.titleEn}
                </h3>
                <p className="text-sm text-[#E1E7DF]/80 leading-relaxed">
                  {locale === 'es' ? step.descEs : step.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5. EXPERIENCIA VISUAL DEL PRODUCTO (7 PESTAÑAS INTERACTIVAS CON AMPLIACIÓN) */}
      <section id="visual-experience" className="py-16 lg:py-20 bg-white border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#34483B] mb-2">
                {locale === 'es' ? 'INTERFAZ REAL DE INGENIERÍA' : 'AUTHENTIC ENGINEERING INTERFACE'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
                {locale === 'es' ? 'Experiencia visual del producto' : 'Visual Product Experience'}
              </h2>
            </div>

            {/* Interactive 7-tab selector */}
            <div
              role="tablist"
              aria-label={locale === 'es' ? 'Vistas del software' : 'Software views'}
              className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F8FAF7] border border-[#E1E7DF]"
            >
              {visualTabs.map((tab) => {
                const selected = tab.id === activeVisualTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveVisualTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      selected
                        ? 'bg-[#212824] text-[#CBF780] shadow-xs'
                        : 'text-[#59645D] hover:text-[#212824]'
                    }`}
                  >
                    {locale === 'es' ? tab.labelEs : tab.labelEn}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-[#E1E7DF] bg-[#F8FAF7] p-4 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="rounded-xl overflow-hidden border border-[#E1E7DF] bg-[#212824]">
                  <div className="aspect-video relative">
                    <img
                      src={currentTab.imageUrl}
                      alt={locale === 'es' ? currentTab.titleEs : currentTab.titleEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-4">
                <div className="text-xs font-mono text-[#34483B]">
                  BWP INFRADESIGN STUDIO · {locale === 'es' ? currentTab.labelEs.toUpperCase() : currentTab.labelEn.toUpperCase()}
                </div>
                <h3 className="text-xl font-bold text-[#212824]">
                  {locale === 'es' ? currentTab.titleEs : currentTab.titleEn}
                </h3>
                <p className="text-sm text-[#59645D] leading-relaxed">
                  {locale === 'es' ? currentTab.descEs : currentTab.descEn}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomedImage({
                        url: currentTab.imageUrl,
                        title: locale === 'es' ? currentTab.titleEs : currentTab.titleEn,
                        caption: locale === 'es' ? currentTab.descEs : currentTab.descEn,
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#212824] text-[#CBF780] text-xs font-semibold hover:bg-[#34483B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>{locale === 'es' ? 'Ampliar imagen en alta resolución' : 'Expand high-resolution image'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 (Prompt Section 4). DESIGNED FOR PROFESSIONALS (14 PERFILES PROFESIONALES) */}
      <section className="py-16 lg:py-20 bg-[#F8FAF7] border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-mono text-[#34483B]">
              DESIGNED FOR PROFESSIONALS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
              {locale === 'es' ? 'Diseñado para profesionales de ingeniería y arquitectura' : 'Designed for Engineering & Architecture Professionals'}
            </h2>
            <p className="text-sm text-[#59645D]">
              {locale === 'es'
                ? 'Catorce perfiles técnicos utilizan BWP InfraDesign Studio para coordinar, presentar y documentar proyectos reales.'
                : 'Fourteen technical disciplines use BWP InfraDesign Studio to coordinate, present, and document real-world projects.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PROFESSIONALS_LIST.map((prof) => (
              <div
                key={prof.id}
                className="rounded-xl border border-[#E1E7DF] bg-white p-5 flex flex-col justify-between hover:border-[#212824] transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Compass className="w-4 h-4 text-[#34483B]" />
                    <span className="text-[11px] font-mono text-[#59645D]">BWP PRO</span>
                  </div>
                  <h3 className="text-base font-bold text-[#212824]">
                    {locale === 'es' ? prof.roleEs : prof.roleEn}
                  </h3>
                  <p className="text-xs font-semibold text-[#34483B]">
                    {locale === 'es' ? prof.applicationEs : prof.applicationEn}
                  </p>
                  <p className="text-xs text-[#59645D] leading-relaxed">
                    {locale === 'es' ? prof.detailEs : prof.detailEn}
                  </p>
                </div>
                <div className="pt-4 mt-3 border-t border-[#E1E7DF]">
                  <Link
                    href={`/features/${prof.targetModuleSlug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#212824] hover:text-[#34483B]"
                  >
                    <span>{locale === 'es' ? 'Ver aplicaciones' : 'View applications'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6. SOLUCIONES POR INDUSTRIA */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#34483B] mb-2">
                {locale === 'es' ? 'APLICACIONES POR TIPO DE EDIFICIO' : 'APPLICATIONS BY BUILDING TYPE'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
                {locale === 'es' ? 'Soluciones por industria y sector arquitectónico' : 'Solutions by Industry & Architectural Sector'}
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#212824] hover:text-[#34483B] whitespace-nowrap shrink-0"
            >
              <span>{locale === 'es' ? 'Explorar todos los sectores' : 'Explore all sectors'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {INDUSTRIES_DATA.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group rounded-xl border border-[#E1E7DF] bg-white overflow-hidden hover:border-[#212824] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-4/3 bg-[#212824] overflow-hidden">
                    <img
                      src={ind.imageUrl}
                      alt={locale === 'es' ? ind.nameEs : ind.nameEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <h3 className="text-base font-bold text-[#212824]">
                      {locale === 'es' ? ind.nameEs : ind.nameEn}
                    </h3>
                    <p className="text-xs text-[#59645D] line-clamp-2">
                      {locale === 'es' ? ind.subtitleEs : ind.subtitleEn}
                    </p>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-2 flex items-center justify-between text-xs font-semibold text-[#34483B]">
                  <span>{locale === 'es' ? 'Ver infraestructura' : 'View infrastructure'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7. VENTAJAS COMERCIALES (SIN PORCENTAJES SIN EVIDENCIA) */}
      <section className="py-16 lg:py-20 bg-[#F8FAF7] border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-mono text-[#34483B]">
              {locale === 'es' ? 'VENTAJAS DE INGENIERÍA PREVENTIVA' : 'PRE-INSTALLATION ENGINEERING ADVANTAGES'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
              {locale === 'es'
                ? 'Mejores decisiones antes de comenzar la instalación.'
                : 'Better decisions before installation begins.'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {commercialBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#E1E7DF] bg-white p-6 space-y-2.5"
              >
                <div className="text-xs font-mono text-[#34483B] font-semibold">
                  0{idx + 1}.
                </div>
                <h3 className="text-base font-bold text-[#212824]">
                  {locale === 'es' ? benefit.titleEs : benefit.titleEn}
                </h3>
                <p className="text-sm text-[#59645D] leading-relaxed">
                  {locale === 'es' ? benefit.descEs : benefit.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8. PROYECTOS DESTACADOS (SHOWCASE) */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#34483B] mb-2">
                {locale === 'es' ? 'PROYECTOS DEMOSTRATIVOS DE REFERENCIA' : 'REFERENCE DEMONSTRATION PROJECTS'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
                {locale === 'es' ? 'Proyectos destacados modelados en BWP InfraDesign Studio' : 'Featured Projects Modeled in BWP InfraDesign Studio'}
              </h2>
            </div>
            <Link
              href="/showcase"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#212824] hover:text-[#34483B] whitespace-nowrap shrink-0"
            >
              <span>{locale === 'es' ? 'Abrir galería completa de proyectos' : 'Open full project showcase'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SHOWCASE_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                className="rounded-xl border border-[#E1E7DF] bg-white overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-video bg-[#212824] overflow-hidden">
                    <img
                      src={proj.capture3dUrl}
                      alt={locale === 'es' ? proj.nameEs : proj.nameEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="text-xs text-[#59645D]">
                      <span>{locale === 'es' ? proj.sectorEs : proj.sectorEn}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{locale === 'es' ? proj.tagTypeEs : proj.tagTypeEn}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#212824]">
                      {locale === 'es' ? proj.nameEs : proj.nameEn}
                    </h3>
                    <p className="text-xs text-[#59645D] leading-relaxed">
                      {locale === 'es' ? proj.descriptionEs : proj.descriptionEn}
                    </p>

                    <div className="grid grid-cols-4 gap-2 pt-3 border-t border-[#E1E7DF] font-mono tabular-nums text-center">
                      <div>
                        <div className="text-sm font-bold text-[#212824]">{proj.buildingsCount}</div>
                        <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Edificios' : 'Buildings'}</div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#212824]">{proj.levelsCount}</div>
                        <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Niveles' : 'Levels'}</div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#212824]">{proj.areaSqm.toLocaleString()}</div>
                        <div className="text-[11px] text-[#59645D]">m²</div>
                      </div>
                      <div>
                        <div className="text-sm font-bold text-[#212824]">{proj.plannedDevicesCount}</div>
                        <div className="text-[11px] text-[#59645D]">{locale === 'es' ? 'Equipos' : 'Devices'}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    href="/showcase"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#212824] hover:text-[#34483B]"
                  >
                    <span>{locale === 'es' ? 'Ver capturas 2D, 3D y entregables' : 'View 2D, 3D captures & deliverables'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9. LICENCIAS COMERCIALES */}
      <section className="py-16 lg:py-20 bg-[#F8FAF7] border-b border-[#E1E7DF]">
        <div className="max-w-7xl mx-auto px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-[#34483B] mb-2">
                {locale === 'es' ? 'LICENCIAMIENTO TRANSPARENTE EN USD' : 'TRANSPARENT USD LICENSING'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
                {locale === 'es' ? 'Planes y licencias comerciales' : 'Commercial Licenses & Pricing'}
              </h2>
              <p className="text-sm text-[#59645D] mt-1">
                {locale === 'es'
                  ? 'Cada importe corresponde a la totalidad del período contratado (6 meses, 1 año o 3 años). No son tarifas mensuales.'
                  : 'Every listed amount covers the full contracted license duration (6 months, 1 year, or 3 years). Not monthly recurring fees.'}
              </p>
            </div>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#212824] hover:text-[#34483B] whitespace-nowrap shrink-0"
            >
              <span>{locale === 'es' ? 'Comparar condiciones completas' : 'Compare full license terms'}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {mainPlans.map((plan) => {
              const isHighlighted = plan.id === 'plan-1y';
              return (
                <div
                  key={plan.id}
                  className={`rounded-xl border p-6 sm:p-8 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#212824] text-white border-[#34483B]'
                      : 'bg-white text-[#212824] border-[#E1E7DF]'
                  }`}
                >
                  <div className="space-y-5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className={isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B]'}>
                        {plan.code}
                      </span>
                      {(plan.badgeEs || plan.badgeEn) && (
                        <span className={isHighlighted ? 'text-[#CBF780]' : 'text-[#59645D]'}>
                          {locale === 'es' ? plan.badgeEs : plan.badgeEn}
                        </span>
                      )}
                    </div>

                    <div>
                      <h3 className="text-xl font-bold">
                        {locale === 'es' ? plan.nameEs : plan.nameEn}
                      </h3>
                      <div className="mt-3 flex items-baseline gap-2 font-mono tabular-nums">
                        <span className="text-3xl sm:text-4xl font-extrabold">
                          {formatUsdFromCents(plan.totalPriceCents)}
                        </span>
                        <span className={`text-xs ${isHighlighted ? 'text-[#E1E7DF]/80' : 'text-[#59645D]'}`}>
                          USD total
                        </span>
                      </div>
                      <p className={`text-xs mt-1.5 ${isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B] font-medium'}`}>
                        {locale === 'es' ? plan.durationLabelEs : plan.durationLabelEn}
                      </p>
                    </div>

                    <ul className="space-y-2.5 text-xs pt-4 border-t border-[#E1E7DF]/20">
                      {(locale === 'es' ? plan.featuresEs : plan.featuresEn).map((f, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#CBF780]' : 'text-[#34483B]'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-[#E1E7DF]' : 'text-[#59645D]'}>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-8 mt-6 border-t border-[#E1E7DF]/20">
                    <button
                      type="button"
                      onClick={() => openLicenseModal(plan.id)}
                      className={`w-full py-3 px-4 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        isHighlighted
                          ? 'bg-[#CBF780] text-[#212824] hover:bg-[#b8eb65]'
                          : 'bg-[#212824] text-[#CBF780] hover:bg-[#34483B]'
                      }`}
                    >
                      {locale === 'es' ? 'Solicitar esta licencia' : 'Request this license'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10. PREGUNTAS FRECUENTES */}
      <section className="py-16 lg:py-20 bg-white border-b border-[#E1E7DF]">
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-mono text-[#34483B]">
              {locale === 'es' ? 'RESPUESTAS TÉCNICAS Y COMERCIALES' : 'TECHNICAL & COMMERCIAL FAQ'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#212824]">
              {locale === 'es' ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="divide-y divide-[#E1E7DF] border-y border-[#E1E7DF]">
            {faqs.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left font-bold text-base text-[#212824] hover:text-[#34483B]"
                  >
                    <span>{locale === 'es' ? item.qEs : item.qEn}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#59645D] leading-relaxed">
                      {locale === 'es' ? item.aEs : item.aEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 11. LLAMADO COMERCIAL FINAL */}
      <section className="py-16 lg:py-20 bg-[#F8FAF7]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="rounded-2xl bg-[#212824] text-white p-8 sm:p-12 border border-[#34483B] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-mono text-[#CBF780]">
                BWP INFRADESIGN STUDIO · WINDOWS 64-BIT
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ textWrap: 'balance' }}>
                {locale === 'es'
                  ? 'Tu próximo proyecto comienza con un mejor diseño.'
                  : 'Your next project begins with a better design.'}
              </h2>
              <p className="text-sm text-[#E1E7DF]/80 leading-relaxed">
                {locale === 'es'
                  ? 'Planifica, modela en 2D y 3D, valida tu ingeniería y documenta cada instalación tecnológica con precisión.'
                  : 'Plan, model in 2D and 3D, validate your engineering, and document every technology installation with precision.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => openLicenseModal('plan-1y')}
                className="px-5 py-3 rounded-lg bg-[#CBF780] text-[#212824] text-xs font-bold hover:bg-[#b8eb65] transition-colors whitespace-nowrap shrink-0"
              >
                {locale === 'es' ? 'Obtener BWP InfraDesign Studio' : 'Get BWP InfraDesign Studio'}
              </button>
              <Link
                href="/contact"
                className="px-5 py-3 rounded-lg border border-[#34483B] bg-[#191F1C] text-white text-xs font-semibold hover:border-[#CBF780] transition-colors whitespace-nowrap shrink-0"
              >
                {locale === 'es' ? 'Contactar con BWP Software' : 'Contact BWP Software'}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Expanding Real Captures */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#212824]/85 backdrop-blur-xs p-4"
        >
          <div className="relative max-w-5xl w-full rounded-xl bg-[#212824] border border-[#34483B] p-4 text-white space-y-3">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-white">{zoomedImage.title}</h3>
                <p className="text-xs text-[#E1E7DF]/80">{zoomedImage.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                aria-label={locale === 'es' ? 'Cerrar vista ampliada' : 'Close expanded view'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#34483B] text-[#CBF780] hover:bg-[#34483B]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-black">
              <img
                src={zoomedImage.url}
                alt={zoomedImage.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
