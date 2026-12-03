import type { Lang } from "./portfolio-i18n";

export type CybersecurityCopy = {
  eyebrow: string;
  title: string;
  body: string;
  status: string;
  statusNote: string;
  contact: string;
  domains: Array<[string, string, string]>;
  operatingModel: {
    label: string;
    steps: Array<[string, string, string]>;
  };
  note: string;
};

export const cybersecurity: Record<Lang, CybersecurityCopy> = {
  en: {
    eyebrow: "Current focus · Cybersecurity",
    title: "Security starts with infrastructure you understand.",
    body: "I am extending a 15+ year infrastructure career into Cyber Defense, combining Linux hardening, network security, virtualization, cloud and automation with an ongoing Bachelor's Degree in Cyber Defense at FADENA / UNDEF.",
    status: "Bachelor's Degree in Cyber Defense · In progress",
    statusNote: "A security specialization built on senior hands-on operations, not detached from them.",
    contact: "Discuss a security role",
    domains: [
      ["01", "System security & hardening", "RHEL, Ubuntu, CentOS and Windows Server hardening, access control, storage security, high availability and multi-user administration."],
      ["02", "Network security & perimeter", "TCP/IP, routing, segmentation, DNS, secure reverse proxies, wired/wireless networks and Cisco fundamentals."],
      ["03", "Cloud, containers & DevSecOps", "Proxmox, VMware, XenServer, Docker isolation, Kubernetes, AWS, Azure, GCP, Terraform and CI/CD security practices."],
      ["04", "SecOps & automation", "Python and Bash for auditing, monitoring and repeatable operations, connected to data, AI, RAG and agentic workflows."],
      ["05", "IT / OT & physical security", "CCTV, intrusion alarms, biometric access control, IP telephony and industrial or corporate automation informed by Mechatronics."],
      ["06", "Critical infrastructure mindset", "Security decisions grounded in availability, least privilege, controlled change, observability and operational continuity."]
    ],
    operatingModel: {
      label: "How I approach security",
      steps: [
        ["01", "Understand", "Map assets, identities, dependencies and operational risk before changing controls."],
        ["02", "Harden", "Reduce attack surface through secure configuration, segmentation, access control and isolation."],
        ["03", "Observe", "Create useful signals with logs, health checks, monitoring and repeatable technical evidence."],
        ["04", "Automate", "Turn checks and response steps into reproducible Python, Bash and CI/CD workflows."]
      ]
    },
    note: "Positioning: Senior Infrastructure Security · SecOps · DevSecOps · Cyber Defense · Linux Security"
  },
  es: {
    eyebrow: "Foco actual · Ciberseguridad",
    title: "La seguridad empieza por una infraestructura que entendés.",
    body: "Estoy extendiendo una trayectoria de más de 15 años en infraestructura hacia la Ciberdefensa, combinando hardening Linux, seguridad de redes, virtualización, cloud y automatización con la Licenciatura en Ciberdefensa que curso en FADENA / UNDEF.",
    status: "Licenciatura en Ciberdefensa · En curso",
    statusNote: "Una especialización en seguridad construida sobre experiencia operativa senior, no separada de ella.",
    contact: "Conversar sobre seguridad",
    domains: [
      ["01", "Seguridad de sistemas y hardening", "Hardening de RHEL, Ubuntu, CentOS y Windows Server, control de acceso, almacenamiento, alta disponibilidad y administración multiusuario."],
      ["02", "Seguridad de redes y perímetro", "TCP/IP, routing, segmentación, DNS, proxies reversos seguros, redes cableadas e inalámbricas y fundamentos Cisco."],
      ["03", "Cloud, contenedores y DevSecOps", "Proxmox, VMware, XenServer, aislamiento Docker, Kubernetes, AWS, Azure, GCP, Terraform y seguridad en CI/CD."],
      ["04", "SecOps y automatización", "Python y Bash para auditoría, monitoreo y operaciones reproducibles, conectados con datos, IA, RAG y flujos agénticos."],
      ["05", "Seguridad IT / OT y física", "CCTV, alarmas de intrusión, control biométrico, telefonía IP y automatización industrial o corporativa con base en Mecatrónica."],
      ["06", "Mentalidad de infraestructura crítica", "Decisiones de seguridad basadas en disponibilidad, mínimo privilegio, cambios controlados, observabilidad y continuidad operativa."]
    ],
    operatingModel: {
      label: "Cómo abordo la seguridad",
      steps: [
        ["01", "Entender", "Mapear activos, identidades, dependencias y riesgo operativo antes de cambiar controles."],
        ["02", "Endurecer", "Reducir la superficie de ataque con configuración segura, segmentación, control de acceso y aislamiento."],
        ["03", "Observar", "Crear señales útiles con logs, health checks, monitoreo y evidencia técnica reproducible."],
        ["04", "Automatizar", "Convertir controles y pasos de respuesta en flujos reproducibles de Python, Bash y CI/CD."]
      ]
    },
    note: "Posicionamiento: Seguridad de Infraestructura Senior · SecOps · DevSecOps · Ciberdefensa · Seguridad Linux"
  },
  zh: {
    eyebrow: "当前方向 · 网络安全",
    title: "安全始于你真正理解的基础设施。",
    body: "我正在将15年以上的基础设施经验延伸到网络防御领域，把 Linux 加固、网络安全、虚拟化、云平台和自动化，与目前在 FADENA / UNDEF 攻读的网络防御学士学位结合起来。",
    status: "网络防御学士学位 · 在读",
    statusNote: "安全专业化建立在资深一线运维经验之上，而不是脱离实际运营。",
    contact: "讨论安全岗位",
    domains: [
      ["01", "系统安全与加固", "RHEL、Ubuntu、CentOS 和 Windows Server 加固、访问控制、存储安全、高可用与多用户管理。"],
      ["02", "网络安全与边界防护", "TCP/IP、路由、网络分段、DNS、安全反向代理、有线/无线网络与 Cisco 基础。"],
      ["03", "云、容器与 DevSecOps", "Proxmox、VMware、XenServer、Docker 隔离、Kubernetes、AWS、Azure、GCP、Terraform 与 CI/CD 安全实践。"],
      ["04", "SecOps 与自动化", "使用 Python 与 Bash 进行审计、监控和可重复运维，并连接数据、AI、RAG 与智能体流程。"],
      ["05", "IT / OT 与物理安全", "CCTV、入侵报警、生物识别门禁、IP 电话以及基于机电一体化背景的工业和企业自动化。"],
      ["06", "关键基础设施思维", "安全决策同时关注可用性、最小权限、受控变更、可观测性与业务连续性。"]
    ],
    operatingModel: {
      label: "我的安全方法",
      steps: [
        ["01", "理解", "在调整控制措施之前，先梳理资产、身份、依赖关系与运营风险。"],
        ["02", "加固", "通过安全配置、网络分段、访问控制和隔离降低攻击面。"],
        ["03", "观测", "利用日志、健康检查、监控和可重复的技术证据建立有效信号。"],
        ["04", "自动化", "把检查与响应步骤转化为可重复的 Python、Bash 和 CI/CD 流程。"]
      ]
    },
    note: "定位：高级基础设施安全 · SecOps · DevSecOps · 网络防御 · Linux 安全"
  }
};
