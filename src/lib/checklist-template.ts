/**
 * Default checklist template used when creating a new tune-up.
 * All items start with status "na" (blank). The technician fills them in on-site.
 */

export interface TemplateItem {
  key: string;
  label: string;
}

export interface TemplateSection {
  key: string;
  title: string;
  icon: string;
  sortOrder: number;
  hasApLocations: boolean;
  items: TemplateItem[];
}

export const CHECKLIST_TEMPLATE: TemplateSection[] = [
  {
    key: "network",
    title: "Network",
    icon: "globe",
    sortOrder: 0,
    hasApLocations: true,
    items: [
      { key: "net-1", label: "Confirm correct WAN setup (IP address, DNS, gateway)" },
      { key: "net-2", label: "Verify DHCP settings and range allocation" },
      { key: "net-3", label: "Ensure firewall and security configurations are active" },
      { key: "net-4", label: "Test WAN failover if using multiple ISPs" },
      { key: "net-5", label: "Test remote access VPN if supported" },
      { key: "net-6", label: "Confirm remote management access (if applicable)" },
      { key: "net-7", label: "Verify port configurations and VLANs (if used)" },
      { key: "net-8", label: "Labeled all ports on switches" },
      { key: "net-9", label: "Ensure PoE (Power over Ethernet) is active on required ports" },
      { key: "net-10", label: "Ensure STP is properly configured for Sonos" },
      { key: "net-11", label: "Confirm proper placement and signal coverage for access points" },
      { key: "net-12", label: "Verify WiFi SSIDs and passwords for 2.4GHz and 5GHz bands" },
      { key: "net-13", label: "Test AP roaming and handoff between devices" },
      { key: "net-14", label: "Document and verify admin usernames and passwords for router, switches, and APs" },
      { key: "net-15", label: "Label all connected ports on WattBoxes" },
      { key: "net-16", label: "Confirm OVRC accounts are linked and accessible remotely" },
      { key: "net-17", label: "Follow OVRC labeling and naming standard" },
    ],
  },
  {
    key: "av",
    title: "Audio Video",
    icon: "tv",
    sortOrder: 1,
    hasApLocations: false,
    items: [
      { key: "av-1", label: "Check HDMI control (CEC) settings for TVs" },
      { key: "av-2", label: "Ensure TVs are level and mount is secured" },
      { key: "av-3", label: "Confirm video resolution (4K, HDR as applicable) for TVs" },
      { key: "av-4", label: "Test auto shut-off behavior for TVs" },
      { key: "av-5", label: "Verify HDMI control functionality for receivers" },
      { key: "av-6", label: "Verify proper downmix / decoder mode is working" },
      { key: "av-7", label: "Check audio and video quality settings for receivers" },
      { key: "av-8", label: "Set auto shut-off settings for receivers" },
      { key: "av-9", label: "Confirm HDMI control settings for cable/satellite boxes" },
      { key: "av-10", label: "Test auto shut-off functionality for cable/satellite boxes" },
      { key: "av-11", label: "Test cable/satellite feed signal strength" },
      { key: "av-12", label: "Set Apple TVs to 'Never Sleep'" },
      { key: "av-13", label: "Verify HDMI control settings for media devices" },
    ],
  },
  {
    key: "control",
    title: "Control Systems",
    icon: "settings",
    sortOrder: 2,
    hasApLocations: false,
    items: [
      { key: "ctrl-1", label: "Confirm all control systems are visible on their respective cloud platforms" },
      { key: "ctrl-2", label: "Verify remote access functionality for each control system (e.g., Lutron, Control4, Savant, Josh AI, Crestron)" },
    ],
  },
  {
    key: "lighting",
    title: "Lighting Controls",
    icon: "lightbulb",
    sortOrder: 3,
    hasApLocations: false,
    items: [
      { key: "lt-1", label: "Confirm all keypads control the appropriate light loads" },
      { key: "lt-2", label: "Test all programmed scenes and ensure functionality matches project requirements" },
      { key: "lt-3", label: "Verify all keypads are labeled correctly" },
      { key: "lt-4", label: "Ensure engravings match the programmed functions and are clear and legible" },
      { key: "lt-5", label: "Upload all relevant lighting system files to the client's Google Drive" },
      { key: "lt-6", label: "Confirm files are backed up and accessible via the cloud, if applicable" },
      { key: "lt-7", label: "Verify the lighting system is visible and accessible through its cloud platform" },
      { key: "lt-8", label: "Test remote management capabilities to ensure the system can be worked on offsite" },
      { key: "lt-9", label: "Include all lighting-related documentation in the final handoff package" },
      { key: "lt-10", label: "Conduct a walkthrough to test all keypads and lighting scenes in various scenarios" },
      { key: "lt-11", label: "Validate user experience and make adjustments as necessary" },
    ],
  },
  {
    key: "documentation",
    title: "Documentation",
    icon: "file",
    sortOrder: 4,
    hasApLocations: false,
    items: [
      { key: "doc-1", label: "Document all admin and user account details securely" },
      { key: "doc-2", label: "Ensure all ports, devices, and cables are clearly labeled" },
      { key: "doc-3", label: "Include IP addresses, passwords, and OVRC accounts in the handoff documentation" },
    ],
  },
  {
    key: "functionality",
    title: "Functionality",
    icon: "check-circle",
    sortOrder: 5,
    hasApLocations: false,
    items: [
      { key: "fn-1", label: "Test connectivity for all devices (network, AV, control systems)" },
      { key: "fn-2", label: "Verify backup/redundancy setups (e.g., dual ISPs, UPS units)" },
      { key: "fn-3", label: "Walk through typical use cases to ensure functionality aligns with user expectations" },
    ],
  },
];
