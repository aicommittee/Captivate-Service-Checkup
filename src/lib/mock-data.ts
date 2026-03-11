export type CheckStatus = "yes" | "no" | "na";
export type SystemStatus = "pass" | "caution" | "fail";
export type Priority = "urgent" | "30-days" | "90-days";

export interface ChecklistItem {
  id: string;
  label: string;
  status: CheckStatus;
}

export interface APLocation {
  location: string;
  speed: string;
  notes: string;
}

export interface ChecklistSection {
  id: string;
  title: string;
  icon: string;
  items: ChecklistItem[];
  updatesPerformed: string;
  notes: string;
  apLocations?: APLocation[];
}

export interface SystemFinding {
  system: string;
  finding: string;
  recommendation: string;
  status: SystemStatus;
}

export interface ServiceEstimate {
  description: string;
  status: SystemStatus;
  cost: number;
  priority: Priority;
  approved: boolean;
}

export interface TuneUpReport {
  id: string;
  projectName: string;
  siteAddress: string;
  siteCity: string;
  siteState: string;
  siteZip: string;
  tuneUpDate: string;
  previousTuneUpDate: string;
  technicianName: string;
  workOrder: string;
  sections: ChecklistSection[];
  findings: SystemFinding[];
  services: ServiceEstimate[];
  techNotes: string;
}

export const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    id: "network",
    title: "Network",
    icon: "globe",
    updatesPerformed: "",
    notes: "",
    apLocations: [{ location: "", speed: "", notes: "" }],
    items: [
      { id: "net-1", label: "Confirm correct WAN setup (IP address, DNS, gateway)", status: "yes" },
      { id: "net-2", label: "Verify DHCP settings and range allocation", status: "yes" },
      { id: "net-3", label: "Ensure firewall and security configurations are active", status: "na" },
      { id: "net-4", label: "Test WAN failover if using multiple ISPs", status: "na" },
      { id: "net-5", label: "Test remote access VPN if supported", status: "na" },
      { id: "net-6", label: "Confirm remote management access (if applicable)", status: "yes" },
      { id: "net-7", label: "Verify port configurations and VLANs (if used)", status: "na" },
      { id: "net-8", label: "Labeled all ports on switches", status: "na" },
      { id: "net-9", label: "Ensure PoE (Power over Ethernet) is active on required ports", status: "yes" },
      { id: "net-10", label: "Ensure STP is properly configured for Sonos", status: "yes" },
      { id: "net-11", label: "Confirm proper placement and signal coverage for access points", status: "yes" },
      { id: "net-12", label: "Verify WiFi SSIDs and passwords for 2.4GHz and 5GHz bands", status: "yes" },
      { id: "net-13", label: "Test AP roaming and handoff between devices", status: "yes" },
      { id: "net-14", label: "Document and verify admin usernames and passwords for router, switches, and APs", status: "na" },
      { id: "net-15", label: "Label all connected ports on WattBoxes", status: "yes" },
      { id: "net-16", label: "Confirm OVRC accounts are linked and accessible remotely", status: "yes" },
      { id: "net-17", label: "Follow OVRC labeling and naming standard", status: "yes" },
    ],
  },
  {
    id: "av",
    title: "Audio Video",
    icon: "tv",
    updatesPerformed: "",
    notes: "The Media Room TV was not showing an image. It worked after power cycling it.",
    items: [
      { id: "av-1", label: "Check HDMI control (CEC) settings for TVs", status: "yes" },
      { id: "av-2", label: "Ensure TVs are level and mount is secured", status: "yes" },
      { id: "av-3", label: "Confirm video resolution (4K, HDR as applicable) for TVs", status: "yes" },
      { id: "av-4", label: "Test auto shut-off behavior for TVs", status: "yes" },
      { id: "av-5", label: "Verify HDMI control functionality for receivers", status: "na" },
      { id: "av-6", label: "Verify proper downmix / decoder mode is working", status: "na" },
      { id: "av-7", label: "Check audio and video quality settings for receivers", status: "na" },
      { id: "av-8", label: "Set auto shut-off settings for receivers", status: "na" },
      { id: "av-9", label: "Confirm HDMI control settings for cable/satellite boxes", status: "yes" },
      { id: "av-10", label: "Test auto shut-off functionality for cable/satellite boxes", status: "na" },
      { id: "av-11", label: "Test cable/satellite feed signal strength", status: "yes" },
      { id: "av-12", label: "Set Apple TVs to 'Never Sleep'", status: "yes" },
      { id: "av-13", label: "Verify HDMI control settings for media devices", status: "yes" },
    ],
  },
  {
    id: "control",
    title: "Control Systems",
    icon: "settings",
    updatesPerformed: "Control4 is up to date",
    notes: "Customer does not have Foresight",
    items: [
      { id: "ctrl-1", label: "Confirm all control systems are visible on their respective cloud platforms", status: "na" },
      { id: "ctrl-2", label: "Verify remote access functionality for each control system (e.g., Lutron, Control4, Savant, Josh AI, Crestron)", status: "na" },
    ],
  },
  {
    id: "lighting",
    title: "Lighting Controls",
    icon: "lightbulb",
    updatesPerformed: "No updates needed",
    notes: "",
    items: [
      { id: "lt-1", label: "Confirm all keypads control the appropriate light loads", status: "yes" },
      { id: "lt-2", label: "Test all programmed scenes and ensure functionality matches project requirements", status: "yes" },
      { id: "lt-3", label: "Verify all keypads are labeled correctly", status: "yes" },
      { id: "lt-4", label: "Ensure engravings match the programmed functions and are clear and legible", status: "yes" },
      { id: "lt-5", label: "Upload all relevant lighting system files to the client's Google Drive", status: "yes" },
      { id: "lt-6", label: "Confirm files are backed up and accessible via the cloud, if applicable", status: "na" },
      { id: "lt-7", label: "Verify the lighting system is visible and accessible through its cloud platform", status: "na" },
      { id: "lt-8", label: "Test remote management capabilities to ensure the system can be worked on offsite", status: "na" },
      { id: "lt-9", label: "Include all lighting-related documentation in the final handoff package", status: "na" },
      { id: "lt-10", label: "Conduct a walkthrough to test all keypads and lighting scenes in various scenarios", status: "yes" },
      { id: "lt-11", label: "Validate user experience and make adjustments as necessary", status: "na" },
    ],
  },
  {
    id: "documentation",
    title: "Documentation",
    icon: "file",
    updatesPerformed: "",
    notes: "",
    items: [
      { id: "doc-1", label: "Document all admin and user account details securely", status: "na" },
      { id: "doc-2", label: "Ensure all ports, devices, and cables are clearly labeled", status: "na" },
      { id: "doc-3", label: "Include IP addresses, passwords, and OVRC accounts in the handoff documentation", status: "yes" },
    ],
  },
  {
    id: "functionality",
    title: "Functionality",
    icon: "check-circle",
    updatesPerformed: "",
    notes: "",
    items: [
      { id: "fn-1", label: "Test connectivity for all devices (network, AV, control systems)", status: "yes" },
      { id: "fn-2", label: "Verify backup/redundancy setups (e.g., dual ISPs, UPS units)", status: "na" },
      { id: "fn-3", label: "Walk through typical use cases to ensure functionality aligns with user expectations", status: "yes" },
    ],
  },
];

export const MOCK_TUNEUP: TuneUpReport = {
  id: "TU-2025-0031",
  projectName: "Lubetzky",
  siteAddress: "123 Wellesley Loop",
  siteCity: "Shavano Park",
  siteState: "TX",
  siteZip: "78123",
  tuneUpDate: "2025-12-08",
  previousTuneUpDate: "",
  technicianName: "Patrick",
  workOrder: "WO-48291",
  sections: CHECKLIST_SECTIONS,
  findings: [
    {
      system: "Audio / Video",
      finding: "Media Room TV not displaying image — required power cycle to restore",
      recommendation: "Monitor for recurrence; if persistent, replace HDMI cable or check TV firmware",
      status: "caution",
    },
    {
      system: "Network / Wi-Fi",
      finding: "All devices using legacy Sterling login credentials",
      recommendation: "Update all device credentials to current Captivate standard at next visit",
      status: "caution",
    },
    {
      system: "Control System",
      finding: "Customer does not have Foresight remote monitoring",
      recommendation: "Recommend Foresight subscription for proactive system health monitoring",
      status: "caution",
    },
    {
      system: "Network / Wi-Fi",
      finding: "All APs online; download speed 110 Mbps / upload 22 Mbps at rack",
      recommendation: "Inspect at next scheduled service",
      status: "pass",
    },
    {
      system: "Audio / Video",
      finding: "All TVs level, mounts secured, 4K/HDR confirmed, CEC settings verified",
      recommendation: "No action required",
      status: "pass",
    },
    {
      system: "Control System",
      finding: "Control4 processor online and up to date",
      recommendation: "No action required",
      status: "pass",
    },
    {
      system: "Lighting / Shades",
      finding: "All keypads functional, scenes verified, engravings legible",
      recommendation: "Inspect at next scheduled service",
      status: "pass",
    },
    {
      system: "Documentation",
      finding: "OVRC accounts and IP documentation included in handoff",
      recommendation: "No action required",
      status: "pass",
    },
  ],
  services: [
    {
      description: "Update all device credentials from legacy Sterling logins to Captivate standard",
      status: "caution",
      cost: 250,
      priority: "30-days",
      approved: false,
    },
    {
      description: "Foresight remote monitoring subscription setup and configuration",
      status: "caution",
      cost: 450,
      priority: "90-days",
      approved: false,
    },
    {
      description: "Media Room TV diagnostic — monitor and replace HDMI cable if issue recurs",
      status: "caution",
      cost: 150,
      priority: "90-days",
      approved: false,
    },
  ],
  techNotes:
    "All devices seem to have the old Sterling logins. Recommend scheduling a follow-up visit to update credentials across all network equipment. Media Room TV required a power cycle but is functioning normally now. Control4 system is current. Customer expressed interest in learning more about Foresight monitoring.",
};

export const MOCK_TUNEUPS_LIST = [
  {
    id: "TU-2025-0031",
    projectName: "Lubetzky",
    address: "123 Wellesley Loop, Shavano Park, TX",
    date: "2025-12-08",
    technician: "Patrick",
    status: "completed" as const,
    findings: { pass: 5, caution: 3, fail: 0 },
  },
  {
    id: "TU-2025-0030",
    projectName: "Henderson",
    address: "4501 River Place Blvd, Austin, TX",
    date: "2025-11-22",
    technician: "Marcus",
    status: "completed" as const,
    findings: { pass: 4, caution: 2, fail: 1 },
  },
  {
    id: "TU-2025-0029",
    projectName: "Whitfield",
    address: "789 Dominion Dr, San Antonio, TX",
    date: "2025-11-15",
    technician: "Patrick",
    status: "completed" as const,
    findings: { pass: 6, caution: 1, fail: 0 },
  },
  {
    id: "TU-2025-0028",
    projectName: "Nakamura",
    address: "2200 Barton Creek Blvd, Austin, TX",
    date: "2025-11-03",
    technician: "Sarah",
    status: "draft" as const,
    findings: { pass: 3, caution: 0, fail: 0 },
  },
];
