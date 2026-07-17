import { e as createComponent, g as addAttribute, k as renderHead, l as renderSlot, r as renderTemplate, h as createAstro, n as renderComponent } from '../chunks/astro/server_D7rgsfGb.mjs';
import 'piccolore';
import 'clsx';
/* empty css                                 */
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { useState, useEffect, useRef } from 'react';
import { ChevronsUpDown, BarChart3, Send, Mail, Users, GitBranch, Cpu, Settings as Settings$1, Search, Sparkles, Bell, HelpCircle, Activity, ArrowUpRight, Shield, Compass, RefreshCw, Plus, List, Calendar, Trash2, Clock, CheckCircle2, Eye, Code, Save, AlignLeft, Bold, Image, Layers, Upload, Filter, Check, ArrowUpDown, Loader2, Play, ChevronRight, ToggleRight, ToggleLeft, Key, Terminal, ShieldAlert, HardDrive, X, Bot, ArrowRight } from 'lucide-react';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const { title } = Astro2.props;
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="description" content="Stark, premium marketing automation & real-time analytics platform."><meta name="viewport" content="width=device-width"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"${addAttribute(Astro2.generator, "content")}><title>${title}</title><!-- Google Fonts: Inter & JetBrains Mono --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=JetBrains+Mono:ital,wght@0,100..800;1,100..800&display=swap" rel="stylesheet">${renderHead()}</head> <body class="bg-canvas-soft text-ink font-sans selection:bg-primary selection:text-on-primary min-h-screen"> ${renderSlot($$result, $$slots["default"])} </body></html>`;
}, "D:/claude code/marketing-analytics-platform-/src/layouts/Layout.astro", void 0);

function Sidebar({ activeTab, onTabChange }) {
  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "campaigns", label: "Campaigns", icon: Send },
    { id: "builder", label: "Email Builder", icon: Mail },
    { id: "audience", label: "Audience", icon: Users },
    { id: "workflows", label: "Workflows", icon: GitBranch },
    { id: "integrations", label: "Integrations", icon: Cpu },
    { id: "settings", label: "Settings", icon: Settings$1 }
  ];
  return /* @__PURE__ */ jsxs("aside", { className: "w-64 bg-canvas border-r border-hairline h-screen flex flex-col justify-between select-none", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsxs("div", { className: "p-6 flex items-center justify-between border-b border-hairline", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("svg", { className: "w-5 h-5", viewBox: "0 0 100 100", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ jsx("polygon", { points: "50,15 90,85 10,85", fill: "var(--color-primary)" }) }),
          /* @__PURE__ */ jsx("span", { className: "font-sans font-semibold text-ink tracking-tight text-[15px]", children: "Platform Console" })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-[10px] font-mono bg-canvas-soft-2 px-1.5 py-0.5 border border-hairline rounded text-mute uppercase", children: "v1.0.0" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "px-4 py-3 border-b border-hairline flex items-center justify-between hover:bg-canvas-soft transition-colors cursor-pointer", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsx("div", { className: "w-6 h-6 rounded bg-primary flex items-center justify-center text-[11px] font-semibold text-on-primary", children: "MA" }),
          /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[12px] font-medium text-ink", children: "Marketing Analytics" }),
            /* @__PURE__ */ jsx("span", { className: "text-[10px] text-mute font-mono", children: "mid-market-tier" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(ChevronsUpDown, { size: 14, className: "text-mute" })
      ] }),
      /* @__PURE__ */ jsx("nav", { className: "p-4 space-y-1", children: menuItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => onTabChange(item.id),
            className: `w-full flex items-center justify-between px-3 py-2 text-[13px] font-medium rounded-md transition-all relative ${isActive ? "text-ink bg-canvas-soft-2" : "text-body hover:text-ink hover:bg-canvas-soft"}`,
            "aria-label": `Navigate to ${item.label}`,
            children: [
              isActive && /* @__PURE__ */ jsx("span", { className: "absolute left-0 top-1.5 bottom-1.5 w-[3px] bg-primary rounded-r" }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsx(
                  Icon,
                  {
                    size: 16,
                    className: isActive ? "text-ink" : "text-mute group-hover:text-ink"
                  }
                ),
                /* @__PURE__ */ jsx("span", { children: item.label })
              ] })
            ]
          },
          item.id
        );
      }) })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "p-4 border-t border-hairline bg-canvas-soft-2", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx("div", { className: "w-8 h-8 rounded-full bg-gradient-to-tr from-violet-deep to-highlight-pink flex items-center justify-center text-[12px] font-semibold text-on-primary", children: "US" }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsx("h4", { className: "text-[13px] font-semibold text-ink truncate leading-none", children: "Developer Account" }),
        /* @__PURE__ */ jsx("span", { className: "text-[10px] text-mute truncate font-mono", children: "dev@midmarket.io" })
      ] })
    ] }) })
  ] });
}

function Header({ activeTab, onSimulateAction }) {
  const formatTabName = (tab) => {
    if (tab === "builder") return "Email Template Builder";
    return tab.charAt(0).toUpperCase() + tab.slice(1);
  };
  return /* @__PURE__ */ jsxs("header", { className: "h-16 bg-canvas border-b border-hairline px-6 flex items-center justify-between relative z-20", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono text-mute", children: "Console" }),
      /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono text-mute", children: "/" }),
      /* @__PURE__ */ jsx("h2", { className: "text-[13px] font-mono font-medium text-ink bg-canvas-soft-2 px-2 py-0.5 rounded border border-hairline", children: formatTabName(activeTab) }),
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1.5 ml-4 px-2 py-0.5 rounded-full bg-link-bg-soft text-[10px] font-mono text-link", children: [
        /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-link animate-ping" }),
        /* @__PURE__ */ jsx("span", { children: "Sync Engaged" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxs("div", { className: "relative w-64 hidden sm:block", children: [
        /* @__PURE__ */ jsx(Search, { size: 14, className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-mute" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            placeholder: "Search commands (⌘K)…",
            className: "form-input-sm pl-8 font-mono text-[12px] bg-canvas-soft",
            spellCheck: false,
            autoComplete: "off"
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => onSimulateAction("ai_help"),
          className: "nav-cta-ask-ai text-[12px] flex items-center gap-1.5",
          "aria-label": "Ask AI Assistant",
          children: [
            /* @__PURE__ */ jsx(Sparkles, { size: 12, className: "text-violet-deep" }),
            /* @__PURE__ */ jsx("span", { children: "Ask AI" })
          ]
        }
      ),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => onSimulateAction("notifications"),
          className: "p-1.5 rounded hover:bg-canvas-soft border border-transparent hover:border-hairline text-body hover:text-ink relative transition-colors",
          "aria-label": "View notifications",
          children: [
            /* @__PURE__ */ jsx(Bell, { size: 16 }),
            /* @__PURE__ */ jsx("span", { className: "absolute top-1 right-1 w-1.5 h-1.5 bg-error rounded-full" })
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => onSimulateAction("help"),
          className: "p-1.5 rounded hover:bg-canvas-soft border border-transparent hover:border-hairline text-body hover:text-ink transition-colors",
          "aria-label": "Open support documentation",
          children: /* @__PURE__ */ jsx(HelpCircle, { size: 16 })
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => onSimulateAction("subscription_modal"),
          className: "h-7 px-2.5 bg-primary hover:opacity-85 rounded text-on-primary text-[11px] font-mono flex items-center justify-center font-medium transition-opacity cursor-pointer border-0",
          "aria-label": "View subscription plan",
          children: "PRO TIER"
        }
      )
    ] })
  ] });
}

function Overview({ contacts, campaigns, logs, onAddLog }) {
  const totalContacts = contacts.length;
  const avgLeadScore = Math.round(contacts.reduce((sum, c) => sum + c.leadScore, 0) / (totalContacts || 1));
  const activeCampaigns = campaigns.filter((c) => c.status === "Active" || c.status === "Sent").length;
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const trendData = [
    { label: "Jan", value: 240, rate: 2.1 },
    { label: "Feb", value: 380, rate: 2.4 },
    { label: "Mar", value: 510, rate: 2.8 },
    { label: "Apr", value: 680, rate: 3.1 },
    { label: "May", value: 890, rate: 3.4 },
    { label: "Jun", value: 1100, rate: 3.8 },
    { label: "Jul", value: totalContacts * 100 || 1240, rate: 4.2 }
  ];
  const maxVal = Math.max(...trendData.map((d) => d.value));
  const chartHeight = 180;
  const chartWidth = 500;
  const points = trendData.map((d, i) => {
    const x = i / (trendData.length - 1) * (chartWidth - 40) + 20;
    const y = chartHeight - (d.value / maxVal * (chartHeight - 40) + 20);
    return { x, y, ...d };
  });
  const linePath = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const funnelSteps = [
    { name: "Total Visitors", value: 12400, percent: "100%", color: "var(--color-primary)" },
    { name: "Captured Leads", value: 4320, percent: "34.8%", color: "var(--color-link)" },
    { name: "Marketing Qualified (MQL)", value: 1890, percent: "15.2%", color: "var(--color-violet)" },
    { name: "Won Customers", value: 420, percent: "3.3%", color: "var(--color-cyan-deep)" }
  ];
  return /* @__PURE__ */ jsxs("div", { className: "space-y-8 animate-fade-in relative", children: [
    /* @__PURE__ */ jsx("div", { className: "mesh-backdrop" }),
    /* @__PURE__ */ jsxs("div", { className: "relative z-10 space-y-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 px-3 py-1 bg-canvas border border-hairline rounded-full shadow-lvl2 text-[12px] font-mono tracking-tight text-body", children: [
        /* @__PURE__ */ jsx(Activity, { size: 12, className: "text-link" }),
        /* @__PURE__ */ jsx("span", { children: "Live analytics system." })
      ] }),
      /* @__PURE__ */ jsx("h1", { className: "display-xl text-ink", children: "Build and analyze your campaigns in real time." }),
      /* @__PURE__ */ jsx("p", { className: "body-lg text-body max-w-2xl", children: "A modular engine monitoring multi-channel conversions, lead scores, and automated workflows on a stark canvas." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6 relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 hover:shadow-lvl3 transition-all", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start text-mute", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono uppercase tracking-wider", children: "Total Contacts" }),
          /* @__PURE__ */ jsx(Users, { size: 16 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-3xl font-semibold tracking-tight tabular-nums", children: totalContacts }),
          /* @__PURE__ */ jsxs("span", { className: "text-[12px] font-medium text-success inline-flex items-center gap-0.5", children: [
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 }),
            /* @__PURE__ */ jsx("span", { children: "+12%" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body mt-1", children: "Growth rate past 30 days." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 hover:shadow-lvl3 transition-all", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start text-mute", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono uppercase tracking-wider", children: "Avg Lead Score" }),
          /* @__PURE__ */ jsx(Shield, { size: 16 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-3xl font-semibold tracking-tight tabular-nums", children: avgLeadScore }),
          /* @__PURE__ */ jsxs("span", { className: "text-[12px] font-medium text-success inline-flex items-center gap-0.5", children: [
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 }),
            /* @__PURE__ */ jsx("span", { children: "+4.2" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body mt-1", children: "Profile qualification index." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 hover:shadow-lvl3 transition-all", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start text-mute", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono uppercase tracking-wider", children: "Active Campaigns" }),
          /* @__PURE__ */ jsx(Mail, { size: 16 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-3xl font-semibold tracking-tight tabular-nums", children: activeCampaigns }),
          /* @__PURE__ */ jsx("span", { className: "text-[12px] font-medium text-body", children: "running" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body mt-1", children: "Multi-channel campaigns." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 hover:shadow-lvl3 transition-all", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start text-mute", children: [
          /* @__PURE__ */ jsx("span", { className: "text-[13px] font-mono uppercase tracking-wider", children: "Attributed Revenue" }),
          /* @__PURE__ */ jsx(Compass, { size: 16 })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-3xl font-semibold tracking-tight tabular-nums", children: "$42,910" }),
          /* @__PURE__ */ jsxs("span", { className: "text-[12px] font-medium text-success inline-flex items-center gap-0.5", children: [
            /* @__PURE__ */ jsx(ArrowUpRight, { size: 14 }),
            /* @__PURE__ */ jsx("span", { children: "+18.4%" })
          ] })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body mt-1", children: "First-touch attribution yield." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-6", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-mono uppercase tracking-wider text-mute", children: "Contact Growth & Engagement Trend" }),
            /* @__PURE__ */ jsx("p", { className: "text-[13px] text-body", children: "Continuous contact accumulation and monthly interactions." })
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-[12px] font-mono bg-canvas-soft border border-hairline px-2 py-0.5 rounded text-body", children: "7 Months" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxs("svg", { viewBox: `0 0 ${chartWidth} ${chartHeight}`, className: "w-full h-auto overflow-visible", children: [
            /* @__PURE__ */ jsx("line", { x1: "20", y1: "20", x2: chartWidth - 20, y2: "20", stroke: "var(--color-hairline)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ jsx("line", { x1: "20", y1: "70", x2: chartWidth - 20, y2: "70", stroke: "var(--color-hairline)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ jsx("line", { x1: "20", y1: "120", x2: chartWidth - 20, y2: "120", stroke: "var(--color-hairline)", strokeDasharray: "3 3" }),
            /* @__PURE__ */ jsx("line", { x1: "20", y1: "160", x2: chartWidth - 20, y2: "160", stroke: "var(--color-hairline)" }),
            /* @__PURE__ */ jsx(
              "path",
              {
                d: `${linePath} L ${points[points.length - 1].x} 160 L ${points[0].x} 160 Z`,
                fill: "url(#trend-gradient)",
                opacity: "0.08"
              }
            ),
            /* @__PURE__ */ jsx("defs", { children: /* @__PURE__ */ jsxs("linearGradient", { id: "trend-gradient", x1: "0", y1: "0", x2: "0", y2: "1", children: [
              /* @__PURE__ */ jsx("stop", { offset: "0%", stopColor: "var(--color-link)" }),
              /* @__PURE__ */ jsx("stop", { offset: "100%", stopColor: "var(--color-link)", stopOpacity: "0" })
            ] }) }),
            /* @__PURE__ */ jsx(
              "path",
              {
                d: linePath,
                fill: "none",
                stroke: "var(--color-link)",
                strokeWidth: "2.5",
                strokeLinecap: "round",
                strokeLinejoin: "round"
              }
            ),
            points.map((p, i) => /* @__PURE__ */ jsxs("g", { children: [
              /* @__PURE__ */ jsx(
                "circle",
                {
                  cx: p.x,
                  cy: p.y,
                  r: hoveredPoint === i ? 6 : 4,
                  fill: hoveredPoint === i ? "var(--color-link)" : "var(--color-canvas)",
                  stroke: "var(--color-link)",
                  strokeWidth: "2",
                  className: "cursor-pointer transition-all duration-150",
                  onMouseEnter: () => setHoveredPoint(i),
                  onMouseLeave: () => setHoveredPoint(null)
                }
              ),
              /* @__PURE__ */ jsx(
                "text",
                {
                  x: p.x,
                  y: "178",
                  fontSize: "11",
                  fontFamily: "var(--font-mono)",
                  fill: "var(--color-mute)",
                  textAnchor: "middle",
                  children: p.label
                }
              )
            ] }, i))
          ] }),
          hoveredPoint !== null && /* @__PURE__ */ jsxs(
            "div",
            {
              className: "absolute bg-primary text-on-primary text-[12px] font-mono px-3 py-1.5 rounded shadow-lvl5 z-20 pointer-events-none transform -translate-x-1/2 -translate-y-full flex flex-col gap-0.5 border border-hairline-strong",
              style: {
                left: `${points[hoveredPoint].x / chartWidth * 100}%`,
                top: `${points[hoveredPoint].y / chartHeight * 100 - 8}%`
              },
              children: [
                /* @__PURE__ */ jsxs("span", { className: "font-semibold text-canvas", children: [
                  points[hoveredPoint].value,
                  " contacts"
                ] }),
                /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-mute", children: [
                  points[hoveredPoint].rate,
                  "% click rate"
                ] })
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-mono uppercase tracking-wider text-mute mb-2", children: "Attribution Funnel" }),
          /* @__PURE__ */ jsx("p", { className: "text-[13px] text-body mb-6", children: "User progression across marketing touchpoints." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "space-y-4", children: funnelSteps.map((step, i) => /* @__PURE__ */ jsxs(
          "div",
          {
            className: "space-y-1 relative",
            onMouseEnter: () => setHoveredBar(i),
            onMouseLeave: () => setHoveredBar(null),
            children: [
              /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-[12px]", children: [
                /* @__PURE__ */ jsx("span", { className: "font-medium text-ink", children: step.name }),
                /* @__PURE__ */ jsxs("span", { className: "font-mono text-mute", children: [
                  step.value.toLocaleString(),
                  " (",
                  step.percent,
                  ")"
                ] })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "h-6 w-full bg-canvas-soft border border-hairline rounded overflow-hidden relative cursor-help", children: [
                /* @__PURE__ */ jsx(
                  "div",
                  {
                    className: "h-full transition-all duration-300",
                    style: {
                      width: step.percent,
                      backgroundColor: step.color,
                      opacity: hoveredBar === i ? 0.95 : 0.8
                    }
                  }
                ),
                hoveredBar === i && /* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 right-2 flex items-center text-[10px] font-mono text-body pointer-events-none", children: i > 0 ? `Dropoff: -${Math.round(100 - step.value / funnelSteps[i - 1].value * 100)}%` : "Entry Point" })
              ] })
            ]
          },
          i
        )) }),
        /* @__PURE__ */ jsx("div", { className: "mt-4 pt-4 border-t border-hairline text-[11px] text-body", children: "Attributed via linear multi-touch model." })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-sm font-mono uppercase tracking-wider text-mute mb-2", children: "User Retention Cohorts" }),
        /* @__PURE__ */ jsx("p", { className: "text-[13px] text-body mb-6", children: "Contact engagement index measured by week-over-week logins." }),
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-[12px] font-mono border-collapse", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline bg-canvas-soft", children: [
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute", children: "Cohort" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute", children: "Size" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute text-center", children: "Wk 1" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute text-center", children: "Wk 2" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute text-center", children: "Wk 3" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute text-center", children: "Wk 4" }),
            /* @__PURE__ */ jsx("th", { className: "p-2 font-medium text-mute text-center", children: "Wk 5" })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: [
            { name: "Jun 01", size: "1,200", w1: 100, w2: 82, w3: 64, w4: 48, w5: 35 },
            { name: "Jun 08", size: "1,450", w1: 100, w2: 78, w3: 59, w4: 41, w5: 29 },
            { name: "Jun 15", size: "1,620", w1: 100, w2: 85, w3: 67, w4: 51, w5: 40 },
            { name: "Jun 22", size: "1,890", w1: 100, w2: 80, w3: 61, w4: 44, w5: 32 },
            { name: "Jun 29", size: "2,110", w1: 100, w2: 88, w3: 72, w4: 55, w5: 0 }
          ].map((row, idx) => {
            const getHeatStyle = (pct) => {
              if (pct === 0) return { backgroundColor: "var(--color-canvas-soft-2)", color: "var(--color-mute)" };
              if (pct === 100) return { backgroundColor: "rgba(23, 23, 23, 0.9)", color: "var(--color-on-primary)" };
              if (pct >= 80) return { backgroundColor: "rgba(23, 23, 23, 0.75)", color: "var(--color-on-primary)" };
              if (pct >= 60) return { backgroundColor: "rgba(23, 23, 23, 0.5)", color: "var(--color-on-primary)" };
              if (pct >= 40) return { backgroundColor: "rgba(23, 23, 23, 0.25)", color: "var(--color-ink)" };
              return { backgroundColor: "rgba(23, 23, 23, 0.1)", color: "var(--color-ink)" };
            };
            return /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline hover:bg-canvas-soft transition-colors", children: [
              /* @__PURE__ */ jsx("td", { className: "p-2 font-medium text-ink", children: row.name }),
              /* @__PURE__ */ jsx("td", { className: "p-2 text-mute", children: row.size }),
              [row.w1, row.w2, row.w3, row.w4, row.w5].map((val, colIdx) => /* @__PURE__ */ jsx(
                "td",
                {
                  className: "p-2 text-center select-none",
                  style: getHeatStyle(val),
                  children: val > 0 ? `${val}%` : "—"
                },
                colIdx
              ))
            ] }, idx);
          }) })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3 flex flex-col", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-6", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "text-sm font-mono uppercase tracking-wider text-mute", children: "Platform Activity" }),
            /* @__PURE__ */ jsx("p", { className: "text-[13px] text-body", children: "Live system event log stream." })
          ] }),
          /* @__PURE__ */ jsx(Activity, { size: 14, className: "text-link animate-pulse" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex-1 min-h-[200px] max-h-[260px] overflow-y-auto bg-canvas-soft-2 border border-hairline rounded p-4 font-mono text-[12px] text-body space-y-2", children: logs.length === 0 ? /* @__PURE__ */ jsx("div", { className: "text-mute text-center py-12", children: "No event reports yet." }) : logs.map((log, i) => /* @__PURE__ */ jsxs("div", { className: "flex gap-2 leading-relaxed border-b border-hairline/30 pb-1.5 last:border-0 last:pb-0", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-mute font-medium", children: [
            "[",
            log.time,
            "]"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-link", children: "⚡" }),
          /* @__PURE__ */ jsx("span", { children: log.message })
        ] }, i)) }),
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => {
              const messages = [
                "Contact list evaluated: 14 matching segment filters.",
                "Email campaign batch delivered: 280 sent, 0 bounced.",
                "Trigger conditions evaluated on 'Nurture Sequence v1'.",
                "HubSpot webhook sync successfully processed contact update.",
                "Score sync: Clara Oswald score upgraded to MQL.",
                "Campaign execution: A/B split allocated 50% split."
              ];
              const randomMsg = messages[Math.floor(Math.random() * messages.length)];
              const time = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
              onAddLog({ time, message: randomMsg });
            },
            className: "mt-4 flex items-center justify-center gap-2 btn-secondary-sm w-full",
            children: [
              /* @__PURE__ */ jsx(RefreshCw, { size: 12 }),
              /* @__PURE__ */ jsx("span", { children: "Generate Mock Activity Event" })
            ]
          }
        )
      ] })
    ] })
  ] });
}

function Campaigns({ campaigns, contacts, templates, onAddCampaign, onDeleteCampaign }) {
  const [viewMode, setViewMode] = useState("list");
  const [showWizard, setShowWizard] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [campaignType, setCampaignType] = useState("email");
  const [selectedTemplateId, setSelectedTemplateId] = useState("");
  const [selectedSegment, setSelectedSegment] = useState("all");
  const [sendSchedule, setSendSchedule] = useState("now");
  const [scheduleDate, setScheduleDate] = useState("");
  const daysInMonth = 31;
  const currentDay = 8;
  const calendarCells = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const getCampaignForDay = (day) => {
    const formattedDay = day < 10 ? `0${day}` : `${day}`;
    const dateStr = `2026-07-${formattedDay}`;
    return campaigns.filter((c) => c.sentAt === dateStr);
  };
  const handleCreateCampaign = () => {
    if (!campaignName.trim()) return;
    const newCampaign = {
      id: "c_" + Date.now(),
      name: campaignName,
      type: campaignType,
      status: sendSchedule === "now" ? "Sent" : "Scheduled",
      recipients: selectedSegment === "all" ? contacts.length : contacts.filter((c) => c.leadScore > 50).length,
      opens: 0,
      clicks: 0,
      sentAt: sendSchedule === "now" ? (/* @__PURE__ */ new Date()).toISOString().split("T")[0] : scheduleDate,
      templateId: selectedTemplateId
    };
    onAddCampaign(newCampaign);
    resetWizard();
  };
  const resetWizard = () => {
    setCampaignName("");
    setCampaignType("email");
    setSelectedTemplateId("");
    setSelectedSegment("all");
    setSendSchedule("now");
    setScheduleDate("");
    setWizardStep(1);
    setShowWizard(false);
  };
  const filteredCampaigns = campaigns.filter(
    (c) => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.status.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Campaign Management." }),
        /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Create, schedule, and evaluate multi-channel marketing campaigns." })
      ] }),
      /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setShowWizard(true),
          className: "btn-primary-sm flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsx(Plus, { size: 14 }),
            /* @__PURE__ */ jsx("span", { children: "New Campaign" })
          ]
        }
      )
    ] }),
    !showWizard ? /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg shadow-lvl2 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-4 border-b border-hairline flex flex-col sm:flex-row justify-between items-center gap-3 bg-canvas-soft-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative w-full sm:w-80", children: [
          /* @__PURE__ */ jsx(Search, { size: 14, className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-mute" }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "text",
              placeholder: "Filter campaigns…",
              value: searchTerm,
              onChange: (e) => setSearchTerm(e.target.value),
              className: "form-input-sm pl-8 font-mono text-[12px] bg-canvas",
              spellCheck: false
            }
          )
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 w-full sm:w-auto justify-end", children: /* @__PURE__ */ jsxs("div", { className: "border border-hairline rounded-lg p-0.5 bg-canvas flex", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setViewMode("list"),
              className: `p-1.5 rounded-md ${viewMode === "list" ? "bg-canvas-soft-2 text-ink" : "text-body hover:text-ink"}`,
              "aria-label": "View list",
              children: /* @__PURE__ */ jsx(List, { size: 14 })
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setViewMode("calendar"),
              className: `p-1.5 rounded-md ${viewMode === "calendar" ? "bg-canvas-soft-2 text-ink" : "text-body hover:text-ink"}`,
              "aria-label": "View calendar",
              children: /* @__PURE__ */ jsx(Calendar, { size: 14 })
            }
          )
        ] }) })
      ] }),
      viewMode === "list" ? /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: filteredCampaigns.length === 0 ? /* @__PURE__ */ jsx("div", { className: "text-center py-16 text-mute font-mono text-[13px]", children: "No campaigns match the search criteria." }) : /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-[13px] border-collapse", children: [
        /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline bg-canvas-soft text-[12px] font-mono text-mute", children: [
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Campaign Name" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Channel" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Status" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium text-center", children: "Recipients" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium text-center", children: "Open Rate" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium text-center", children: "Click Rate" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Send Date" }),
          /* @__PURE__ */ jsx("th", { className: "p-4 font-medium text-right", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsx("tbody", { children: filteredCampaigns.map((c) => {
          const openRate = c.recipients ? Math.round(c.opens / c.recipients * 100) : 0;
          const clickRate = c.recipients ? Math.round(c.clicks / c.recipients * 100) : 0;
          return /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline hover:bg-canvas-soft transition-colors", children: [
            /* @__PURE__ */ jsx("td", { className: "p-4 font-medium text-ink", children: c.name }),
            /* @__PURE__ */ jsx("td", { className: "p-4 capitalize", children: /* @__PURE__ */ jsx("span", { className: "px-2 py-0.5 bg-canvas-soft-2 border border-hairline rounded text-[11px] font-mono text-body", children: c.type }) }),
            /* @__PURE__ */ jsx("td", { className: "p-4", children: /* @__PURE__ */ jsxs("span", { className: `inline-flex items-center gap-1 text-[11px] font-mono font-medium ${c.status === "Sent" ? "text-success" : c.status === "Active" ? "text-link" : "text-warning-deep"}`, children: [
              /* @__PURE__ */ jsx("span", { className: `w-1.5 h-1.5 rounded-full ${c.status === "Sent" ? "bg-success" : c.status === "Active" ? "bg-link animate-pulse" : "bg-warning"}` }),
              c.status
            ] }) }),
            /* @__PURE__ */ jsx("td", { className: "p-4 text-center font-mono tabular-nums", children: c.recipients.toLocaleString() }),
            /* @__PURE__ */ jsx("td", { className: "p-4 text-center font-mono tabular-nums", children: c.status === "Sent" ? `${openRate}%` : "—" }),
            /* @__PURE__ */ jsx("td", { className: "p-4 text-center font-mono tabular-nums", children: c.status === "Sent" ? `${clickRate}%` : "—" }),
            /* @__PURE__ */ jsx("td", { className: "p-4 font-mono text-[11px] text-body", children: c.sentAt || "Immediate" }),
            /* @__PURE__ */ jsx("td", { className: "p-4 text-right", children: /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => onDeleteCampaign(c.id),
                className: "text-mute hover:text-error transition-colors p-1",
                "aria-label": `Delete campaign ${c.name}`,
                children: /* @__PURE__ */ jsx(Trash2, { size: 14 })
              }
            ) })
          ] }, c.id);
        }) })
      ] }) }) : (
        /* Calendar View */
        /* @__PURE__ */ jsxs("div", { className: "p-6 bg-canvas", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center mb-6", children: [
            /* @__PURE__ */ jsx("span", { className: "font-sans font-semibold text-ink text-sm", children: "July 2026" }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5 text-[11px] font-mono", children: [
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-success" }),
                " Sent"
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-link" }),
                " Active"
              ] }),
              /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1", children: [
                /* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-warning" }),
                " Scheduled"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-7 gap-2 text-center text-[12px] font-mono", children: [
            ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => /* @__PURE__ */ jsx("div", { className: "py-2 text-mute border-b border-hairline font-medium", children: day }, day)),
            /* @__PURE__ */ jsx("div", { className: "min-h-[90px] border border-transparent" }),
            /* @__PURE__ */ jsx("div", { className: "min-h-[90px] border border-transparent" }),
            /* @__PURE__ */ jsx("div", { className: "min-h-[90px] border border-transparent" }),
            calendarCells.map((day) => {
              const dayCampaigns = getCampaignForDay(day);
              const isToday = day === currentDay;
              return /* @__PURE__ */ jsxs(
                "div",
                {
                  className: `min-h-[95px] border border-hairline rounded-md p-1.5 text-left flex flex-col justify-between transition-colors ${isToday ? "bg-link-bg-soft/20 border-link/30" : "hover:bg-canvas-soft-2"}`,
                  children: [
                    /* @__PURE__ */ jsx("span", { className: `text-[10px] font-mono font-medium ${isToday ? "text-link font-bold" : "text-mute"}`, children: day }),
                    /* @__PURE__ */ jsx("div", { className: "flex-1 mt-1 space-y-1", children: dayCampaigns.map((c) => /* @__PURE__ */ jsx(
                      "div",
                      {
                        className: `text-[9px] font-sans px-1 py-0.5 rounded truncate font-medium ${c.status === "Sent" ? "bg-success/10 text-success border border-success/20" : c.status === "Active" ? "bg-link-bg-soft text-link border border-link/20" : "bg-warning-soft text-warning-deep border border-warning/20"}`,
                        children: c.name
                      },
                      c.id
                    )) })
                  ]
                },
                day
              );
            })
          ] })
        ] })
      )
    ] }) : (
      /* Wizard Form */
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg shadow-lvl3 max-w-2xl mx-auto overflow-hidden", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-6 border-b border-hairline bg-canvas-soft-2 flex justify-between items-center", children: [
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h3", { className: "font-sans font-semibold text-ink text-sm", children: "Campaign Setup Wizard." }),
            /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body", children: "Configure properties, targets, and launch times." })
          ] }),
          /* @__PURE__ */ jsxs("span", { className: "text-[12px] font-mono text-mute", children: [
            "Step ",
            wizardStep,
            " of 3"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex h-1 bg-canvas-soft border-b border-hairline", children: /* @__PURE__ */ jsx("div", { className: "bg-primary h-full transition-all duration-300", style: { width: `${wizardStep / 3 * 100}%` } }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-8", children: [
          wizardStep === 1 && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "campaign-name", className: "text-[13px] font-medium text-ink", children: "Campaign Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "campaign-name",
                  type: "text",
                  placeholder: "e.g. Q3 Re-engagement Newsletter…",
                  value: campaignName,
                  onChange: (e) => setCampaignName(e.target.value),
                  className: "form-input",
                  spellCheck: false,
                  autoComplete: "off"
                }
              ),
              /* @__PURE__ */ jsx("p", { className: "text-[11px] text-mute", children: "A descriptive internal name for your campaign reporting." })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx("span", { className: "text-[13px] font-medium text-ink", children: "Marketing Channel" }),
              /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-3", children: ["email", "sms", "social"].map((ch) => /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => setCampaignType(ch),
                  className: `py-3 border rounded-lg text-[13px] font-mono uppercase text-center transition-all ${campaignType === ch ? "border-primary bg-primary text-on-primary" : "border-hairline hover:bg-canvas-soft text-body hover:text-ink"}`,
                  children: ch
                },
                ch
              )) })
            ] }),
            campaignType === "email" && /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "template-select", className: "text-[13px] font-medium text-ink", children: "Select Email Template" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  id: "template-select",
                  value: selectedTemplateId,
                  onChange: (e) => setSelectedTemplateId(e.target.value),
                  className: "form-input text-[13px] appearance-none",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "-- Choose a template --" }),
                    templates.map((t) => /* @__PURE__ */ jsx("option", { value: t.id, children: t.name }, t.id))
                  ]
                }
              )
            ] })
          ] }),
          wizardStep === 2 && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[13px] font-medium text-ink", children: "Select Audience Segment" }),
            /* @__PURE__ */ jsx("div", { className: "space-y-3", children: [
              { id: "all", name: "All Registered Contacts", count: contacts.length, desc: "Every contact in your dynamic list." },
              { id: "high-score", name: "Qualified MQLs & SQLs", count: contacts.filter((c) => c.leadScore > 50).length, desc: "Contacts with Qualification score > 50." }
            ].map((seg) => /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setSelectedSegment(seg.id),
                className: `w-full p-4 border rounded-lg text-left flex justify-between items-center transition-all ${selectedSegment === seg.id ? "border-primary bg-canvas-soft-2" : "border-hairline hover:bg-canvas-soft"}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h4", { className: "text-[13px] font-semibold text-ink", children: seg.name }),
                    /* @__PURE__ */ jsx("p", { className: "text-[11px] text-body mt-0.5", children: seg.desc })
                  ] }),
                  /* @__PURE__ */ jsxs("span", { className: "text-[12px] font-mono bg-primary/10 text-primary px-2.5 py-0.5 rounded-full font-medium", children: [
                    seg.count,
                    " leads"
                  ] })
                ]
              },
              seg.id
            )) })
          ] }),
          wizardStep === 3 && /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
            /* @__PURE__ */ jsx("span", { className: "text-[13px] font-medium text-ink", children: "Dispatch Timing" }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-3", children: [
              { id: "now", label: "Send Immediately", desc: "Personalize and dispatch campaign now.", icon: Send },
              { id: "later", label: "Schedule for later", desc: "Choose a date to trigger campaign.", icon: Clock }
            ].map((opt) => /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: () => setSendSchedule(opt.id),
                className: `p-4 border rounded-lg text-left flex flex-col justify-between h-32 transition-all ${sendSchedule === opt.id ? "border-primary bg-canvas-soft-2" : "border-hairline hover:bg-canvas-soft"}`,
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start w-full", children: [
                    /* @__PURE__ */ jsx(opt.icon, { size: 16, className: sendSchedule === opt.id ? "text-primary" : "text-mute" }),
                    sendSchedule === opt.id && /* @__PURE__ */ jsx(CheckCircle2, { size: 16, className: "text-success" })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h4", { className: "text-[13px] font-semibold text-ink", children: opt.label }),
                    /* @__PURE__ */ jsx("p", { className: "text-[11px] text-body mt-0.5", children: opt.desc })
                  ] })
                ]
              },
              opt.id
            )) }),
            sendSchedule === "later" && /* @__PURE__ */ jsxs("div", { className: "space-y-2 animate-fade-in", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "schedule-date", className: "text-[13px] font-medium text-ink", children: "Execution Date" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "schedule-date",
                  type: "date",
                  value: scheduleDate,
                  onChange: (e) => setScheduleDate(e.target.value),
                  className: "form-input text-[13px]",
                  min: "2026-07-08"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "p-6 border-t border-hairline bg-canvas-soft-2 flex justify-between", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => {
                if (wizardStep === 1) resetWizard();
                else setWizardStep((prev) => prev - 1);
              },
              className: "btn-secondary-sm",
              children: wizardStep === 1 ? "Cancel" : "Back"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => {
                if (wizardStep < 3) setWizardStep((prev) => prev + 1);
                else handleCreateCampaign();
              },
              disabled: wizardStep === 1 && !campaignName.trim(),
              className: "btn-primary-sm disabled:opacity-50 disabled:cursor-not-allowed",
              children: wizardStep === 3 ? "Launch Campaign" : "Next"
            }
          )
        ] })
      ] })
    )
  ] });
}

function EmailBuilder({ templates, onSaveTemplate }) {
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0] || null);
  const [editorMode, setEditorMode] = useState("visual");
  const [selectedBlockIdx, setSelectedBlockIdx] = useState(null);
  const defaultBlocks = [
    { type: "header", content: "Acme Platform", align: "center", color: "#171717", size: "20px" },
    { type: "text", content: "Hello there, thank you for joining our platform. We are excited to help you automate and analyze your marketing efforts.", align: "left", color: "#4d4d4d", size: "14px" },
    { type: "button", content: "Access Dashboard", url: "https://midmarket.io/dashboard", align: "center", color: "#ffffff", bg: "#171717" },
    { type: "divider", color: "#ebebeb", height: "1px" },
    { type: "text", content: "If you have any questions, reply directly to this email.", align: "center", color: "#888888", size: "12px" }
  ];
  const [blocks, setBlocks] = useState(selectedTemplate?.blocks || defaultBlocks);
  const [templateName, setTemplateName] = useState(selectedTemplate?.name || "Welcome Drip Template");
  const [subject, setSubject] = useState(selectedTemplate?.subject || "Welcome to Acme Corporation");
  useEffect(() => {
    if (selectedTemplate) {
      setBlocks(selectedTemplate.blocks || defaultBlocks);
      setTemplateName(selectedTemplate.name);
      setSubject(selectedTemplate.subject);
      setSelectedBlockIdx(null);
    }
  }, [selectedTemplate]);
  const generateHTML = () => {
    let html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${subject}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; background-color: #fafafa; margin: 0; padding: 20px; }
    .email-container { max-width: 600px; margin: 0 auto; background-color: #ffffff; border: 1px solid #ebebeb; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.05); }
    .email-body { padding: 32px; }
    .btn { display: inline-block; padding: 12px 24px; font-size: 14px; font-weight: 500; text-decoration: none; border-radius: 4px; }
    .divider { margin: 24px 0; }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="email-body">`;
    blocks.forEach((block) => {
      if (block.type === "header") {
        html += `
      <h1 style="margin: 0 0 16px 0; text-align: ${block.align}; color: ${block.color}; font-size: ${block.size}; font-weight: 600;">${block.content}</h1>`;
      } else if (block.type === "text") {
        html += `
      <p style="margin: 0 0 16px 0; text-align: ${block.align}; color: ${block.color}; font-size: ${block.size}; line-height: 1.6;">${block.content}</p>`;
      } else if (block.type === "button") {
        html += `
      <div style="text-align: ${block.align}; margin-bottom: 16px;">
        <a href="${block.url}" class="btn" style="background-color: ${block.bg}; color: ${block.color};">${block.content}</a>
      </div>`;
      } else if (block.type === "divider") {
        html += `
      <hr class="divider" style="border: 0; border-top: ${block.height} solid ${block.color};" />`;
      } else if (block.type === "image") {
        html += `
      <div style="text-align: ${block.align}; margin-bottom: 16px;">
        <img src="${block.url}" alt="Image" style="max-width: 100%; height: auto; border-radius: 4px;" />
      </div>`;
      }
    });
    html += `
    </div>
  </div>
</body>
</html>`;
    return html;
  };
  const handleAddBlock = (type) => {
    let newBlock;
    if (type === "text") {
      newBlock = { type: "text", content: "Enter your custom paragraph text here…", align: "left", color: "#4d4d4d", size: "14px" };
    } else if (type === "button") {
      newBlock = { type: "button", content: "Click Here", url: "https://", align: "center", color: "#ffffff", bg: "#171717" };
    } else if (type === "divider") {
      newBlock = { type: "divider", color: "#ebebeb", height: "1px" };
    } else if (type === "image") {
      newBlock = { type: "image", url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60", align: "center" };
    }
    setBlocks([...blocks, newBlock]);
    setSelectedBlockIdx(blocks.length);
  };
  const handleDeleteBlock = (idx, e) => {
    e.stopPropagation();
    const updated = blocks.filter((_, i) => i !== idx);
    setBlocks(updated);
    setSelectedBlockIdx(null);
  };
  const handleUpdateBlockProp = (key, value) => {
    if (selectedBlockIdx === null) return;
    const updated = [...blocks];
    updated[selectedBlockIdx] = { ...updated[selectedBlockIdx], [key]: value };
    setBlocks(updated);
  };
  const handleSave = () => {
    const generatedId = selectedTemplate?.id || "t_" + Date.now();
    const payload = {
      id: generatedId,
      name: templateName,
      subject,
      blocks
    };
    onSaveTemplate(payload);
    setSelectedTemplate(payload);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center border-b border-hairline pb-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Template Builder." }),
          /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Create responsive rich-content templates with code preview." })
        ] }),
        /* @__PURE__ */ jsxs(
          "select",
          {
            value: selectedTemplate?.id || "",
            onChange: (e) => {
              if (e.target.value === "") {
                setSelectedTemplate({
                  id: "",
                  name: "Untitled Template",
                  subject: "Enter Email Subject",
                  blocks: [
                    { type: "header", content: "New Template Header", align: "center", color: "#171717", size: "20px" },
                    { type: "text", content: "Type your text body here…", align: "left", color: "#4d4d4d", size: "14px" }
                  ]
                });
              } else {
                const found = templates.find((t) => t.id === e.target.value);
                if (found) setSelectedTemplate(found);
              }
            },
            className: "form-input-sm w-48 text-[12px] font-mono bg-canvas",
            children: [
              templates.map((t) => /* @__PURE__ */ jsx("option", { value: t.id, children: t.name }, t.id)),
              /* @__PURE__ */ jsx("option", { value: "", children: "+ New template" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "border border-hairline rounded-lg p-0.5 bg-canvas flex", children: [
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setEditorMode("visual"),
              className: `flex items-center gap-1.5 px-3 py-1 text-[12px] font-mono rounded ${editorMode === "visual" ? "bg-canvas-soft-2 text-ink font-semibold" : "text-body hover:text-ink"}`,
              children: [
                /* @__PURE__ */ jsx(Eye, { size: 12 }),
                /* @__PURE__ */ jsx("span", { children: "Canvas" })
              ]
            }
          ),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setEditorMode("html"),
              className: `flex items-center gap-1.5 px-3 py-1 text-[12px] font-mono rounded ${editorMode === "html" ? "bg-canvas-soft-2 text-ink font-semibold" : "text-body hover:text-ink"}`,
              children: [
                /* @__PURE__ */ jsx(Code, { size: 12 }),
                /* @__PURE__ */ jsx("span", { children: "HTML Source" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxs("button", { onClick: handleSave, className: "btn-primary-sm flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx(Save, { size: 13 }),
          /* @__PURE__ */ jsx("span", { children: "Save Template" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2 space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute mb-1", children: "Configuration" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3 mt-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Template Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: templateName,
                  onChange: (e) => setTemplateName(e.target.value),
                  className: "form-input-sm font-sans",
                  spellCheck: false
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Email Subject" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: subject,
                  onChange: (e) => setSubject(e.target.value),
                  className: "form-input-sm font-sans",
                  spellCheck: false
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("hr", { className: "border-hairline" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute mb-3", children: "Add Elements" }),
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-2", children: [
            { type: "text", label: "Paragraph", icon: AlignLeft },
            { type: "button", label: "Call to Action", icon: Bold },
            { type: "image", label: "Hero Image", icon: Image },
            { type: "divider", label: "Divider line", icon: Layers }
          ].map((tool) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => handleAddBlock(tool.type),
              className: "flex flex-col items-center justify-center p-3 border border-hairline rounded-md hover:bg-canvas-soft transition-all text-center group cursor-pointer",
              children: [
                /* @__PURE__ */ jsx(tool.icon, { size: 16, className: "text-mute group-hover:text-ink mb-1.5" }),
                /* @__PURE__ */ jsx("span", { className: "text-[11px] text-body group-hover:text-ink font-medium leading-tight", children: tool.label })
              ]
            },
            tool.type
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 space-y-4", children: editorMode === "visual" ? /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg shadow-lvl3 min-h-[500px] p-8 max-w-[500px] mx-auto flex flex-col justify-between", children: [
        /* @__PURE__ */ jsx("div", { className: "space-y-6", children: blocks.map((block, idx) => {
          const isSelected = selectedBlockIdx === idx;
          return /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => setSelectedBlockIdx(idx),
              className: `relative group p-4 border rounded cursor-pointer transition-all ${isSelected ? "border-primary ring-2 ring-primary/5 bg-canvas-soft-2" : "border-transparent hover:border-hairline hover:bg-canvas-soft"}`,
              children: [
                /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: (e) => handleDeleteBlock(idx, e),
                    className: "absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-mute hover:text-error transition-all p-1",
                    "aria-label": "Remove element",
                    children: /* @__PURE__ */ jsx(Trash2, { size: 13 })
                  }
                ),
                block.type === "header" && /* @__PURE__ */ jsx(
                  "h2",
                  {
                    className: "font-semibold",
                    style: { textAlign: block.align, color: block.color, fontSize: block.size },
                    children: block.content
                  }
                ),
                block.type === "text" && /* @__PURE__ */ jsx(
                  "p",
                  {
                    className: "leading-relaxed",
                    style: { textAlign: block.align, color: block.color, fontSize: block.size },
                    children: block.content
                  }
                ),
                block.type === "button" && /* @__PURE__ */ jsx("div", { style: { textAlign: block.align }, children: /* @__PURE__ */ jsx(
                  "span",
                  {
                    className: "inline-block px-5 py-2.5 font-medium rounded text-[13px] pointer-events-none",
                    style: { backgroundColor: block.bg, color: block.color },
                    children: block.content
                  }
                ) }),
                block.type === "divider" && /* @__PURE__ */ jsx("hr", { style: { border: 0, borderTop: `${block.height} solid ${block.color}` } }),
                block.type === "image" && /* @__PURE__ */ jsx("div", { style: { textAlign: block.align }, className: "w-full flex justify-center", children: /* @__PURE__ */ jsx(
                  "img",
                  {
                    src: block.url,
                    alt: "Mock preview",
                    className: "max-h-48 object-cover rounded shadow-lvl1 w-full"
                  }
                ) })
              ]
            },
            idx
          );
        }) }),
        /* @__PURE__ */ jsx("div", { className: "text-center mt-12 border-t border-hairline pt-4 text-[11px] text-mute font-mono", children: "© 2026 Acme Corp. All rights reserved." })
      ] }) : (
        /* HTML Output Code Pane */
        /* @__PURE__ */ jsxs("div", { className: "bg-primary text-on-primary border border-hairline rounded-lg shadow-lvl3 overflow-hidden", children: [
          /* @__PURE__ */ jsxs("div", { className: "p-3 border-b border-hairline-strong/30 flex justify-between items-center bg-primary-sm", children: [
            /* @__PURE__ */ jsx("span", { className: "font-mono text-[11px] text-mute", children: "compiled_output.html" }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => {
                  navigator.clipboard.writeText(generateHTML());
                  alert("HTML copied to clipboard!");
                },
                className: "px-2 py-0.5 bg-hairline-strong/20 rounded font-mono text-[10px] text-canvas hover:bg-hairline-strong/45 transition-colors",
                children: "Copy Raw Code"
              }
            )
          ] }),
          /* @__PURE__ */ jsx("pre", { className: "p-6 font-mono text-[11px] overflow-x-auto text-on-primary max-h-[500px]", children: /* @__PURE__ */ jsx("code", { children: generateHTML() }) })
        ] })
      ) }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2", children: [
        /* @__PURE__ */ jsx("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute mb-4", children: "Properties Inspector" }),
        selectedBlockIdx === null ? /* @__PURE__ */ jsx("div", { className: "text-center py-12 text-mute font-mono text-[12px]", children: "Select any canvas block to inspect and modify properties." }) : /* @__PURE__ */ jsxs("div", { className: "space-y-4 animate-fade-in text-[13px]", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between border-b border-hairline pb-2 mb-2", children: [
            /* @__PURE__ */ jsxs("span", { className: "font-mono uppercase text-[11px] text-mute", children: [
              "Type: ",
              blocks[selectedBlockIdx].type
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => setSelectedBlockIdx(null),
                className: "text-[10px] text-mute hover:text-ink font-mono",
                children: "Deselect"
              }
            )
          ] }),
          blocks[selectedBlockIdx].content !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Content Text" }),
            /* @__PURE__ */ jsx(
              "textarea",
              {
                rows: 4,
                value: blocks[selectedBlockIdx].content,
                onChange: (e) => handleUpdateBlockProp("content", e.target.value),
                className: "form-input font-sans py-2 h-auto text-[13px]",
                spellCheck: false
              }
            )
          ] }),
          blocks[selectedBlockIdx].url !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "URL Link / Source" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: blocks[selectedBlockIdx].url,
                onChange: (e) => handleUpdateBlockProp("url", e.target.value),
                className: "form-input-sm font-mono text-[12px]",
                spellCheck: false
              }
            )
          ] }),
          blocks[selectedBlockIdx].align !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Text Alignment" }),
            /* @__PURE__ */ jsx("div", { className: "grid grid-cols-3 gap-1", children: ["left", "center", "right"].map((al) => /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handleUpdateBlockProp("align", al),
                className: `py-1 border rounded text-[11px] capitalize ${blocks[selectedBlockIdx].align === al ? "bg-primary text-on-primary border-primary" : "border-hairline hover:bg-canvas-soft"}`,
                children: al
              },
              al
            )) })
          ] }),
          blocks[selectedBlockIdx].color !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Hex Text Color" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: blocks[selectedBlockIdx].color,
                onChange: (e) => handleUpdateBlockProp("color", e.target.value),
                className: "form-input-sm font-mono text-[12px]"
              }
            )
          ] }),
          blocks[selectedBlockIdx].bg !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Hex Background Color" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: blocks[selectedBlockIdx].bg,
                onChange: (e) => handleUpdateBlockProp("bg", e.target.value),
                className: "form-input-sm font-mono text-[12px]"
              }
            )
          ] }),
          blocks[selectedBlockIdx].size !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Font Size (px/rem)" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                value: blocks[selectedBlockIdx].size,
                onChange: (e) => handleUpdateBlockProp("size", e.target.value),
                className: "form-input-sm font-mono text-[12px]"
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}

function Audience({ contacts, onAddContacts }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStage, setSelectedStage] = useState("all");
  const [scoreThreshold, setScoreThreshold] = useState(0);
  const [showImporter, setShowImporter] = useState(false);
  const [csvContent, setCsvContent] = useState("");
  const [sortBy, setSortBy] = useState("leadScore");
  const [sortOrder, setSortOrder] = useState("desc");
  const stages = ["all", "Lead", "MQL", "SQL", "Opportunity", "Customer"];
  const handleImportCSV = () => {
    if (!csvContent.trim()) return;
    const lines = csvContent.split("\n");
    const newContacts = [];
    lines.forEach((line) => {
      const parts = line.split(",");
      if (parts.length >= 2) {
        const email = parts[0]?.trim();
        const fullName = parts[1]?.trim() || "";
        const company = parts[2]?.trim() || "Unassigned Co";
        const score = parseInt(parts[3]?.trim()) || 20;
        const lifecycleStage = parts[4]?.trim() || "Lead";
        const nameParts = fullName.split(" ");
        const firstName = nameParts[0] || "Unknown";
        const lastName = nameParts.slice(1).join(" ") || "Contact";
        if (email.includes("@")) {
          newContacts.push({
            id: "con_" + Math.random().toString(36).substr(2, 9),
            email,
            firstName,
            lastName,
            company,
            leadScore: score,
            lifecycleStage,
            status: "Active",
            createdAt: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
          });
        }
      }
    });
    if (newContacts.length > 0) {
      onAddContacts(newContacts);
      alert(`Successfully imported ${newContacts.length} contacts!`);
      setCsvContent("");
      setShowImporter(false);
    } else {
      alert("Invalid format. Please supply a comma-separated list of values (email, name, company, score, stage).");
    }
  };
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };
  const filtered = contacts.filter((c) => {
    const matchesSearch = `${c.firstName} ${c.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) || c.email.toLowerCase().includes(searchTerm.toLowerCase()) || c.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = selectedStage === "all" || c.lifecycleStage === selectedStage;
    const matchesScore = c.leadScore >= scoreThreshold;
    return matchesSearch && matchesStage && matchesScore;
  });
  const sorted = [...filtered].sort((a, b) => {
    let valA = a[sortBy];
    let valB = b[sortBy];
    if (sortBy === "lastName") {
      valA = `${a.lastName} ${a.firstName}`.toLowerCase();
      valB = `${b.lastName} ${b.firstName}`.toLowerCase();
    }
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Audience Segmentation." }),
        /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Manage contacts, qualification profiles, and filter-based segments." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxs(
        "button",
        {
          onClick: () => setShowImporter(!showImporter),
          className: "btn-secondary-sm flex items-center gap-1.5",
          children: [
            /* @__PURE__ */ jsx(Upload, { size: 13 }),
            /* @__PURE__ */ jsx("span", { children: "Import Leads" })
          ]
        }
      ) })
    ] }),
    showImporter && /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3 space-y-4 max-w-xl mx-auto animate-fade-in", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h3", { className: "font-sans font-semibold text-ink text-sm", children: "Lead Batch Importer" }),
        /* @__PURE__ */ jsxs("p", { className: "text-[12px] text-body mt-0.5", children: [
          "Paste comma-separated lead properties below. Format: ",
          /* @__PURE__ */ jsx("code", { className: "bg-canvas-soft-2 px-1 rounded text-[11px] font-mono", children: "email, full name, company, score, lifecycle stage" })
        ] })
      ] }),
      /* @__PURE__ */ jsx(
        "textarea",
        {
          rows: 5,
          value: csvContent,
          onChange: (e) => setCsvContent(e.target.value),
          placeholder: "jane.doe@acme.com, Jane Doe, Acme Corp, 80, SQL\npeter.pan@neverland.io, Peter Pan, Neverland Ltd, 35, Lead",
          className: "form-input font-mono text-[12px] p-3 h-auto",
          spellCheck: false
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2", children: [
        /* @__PURE__ */ jsx("button", { onClick: () => setShowImporter(false), className: "btn-secondary-sm", children: "Cancel" }),
        /* @__PURE__ */ jsx("button", { onClick: handleImportCSV, className: "btn-primary-sm", children: "Process Leads" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2 space-y-6 self-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center border-b border-hairline pb-2", children: [
          /* @__PURE__ */ jsx("span", { className: "text-xs font-mono uppercase tracking-wider text-mute", children: "Segment Rules" }),
          /* @__PURE__ */ jsx(Filter, { size: 12, className: "text-mute" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-[12px] font-mono text-body", children: "Lifecycle Stage" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-1", children: stages.map((st) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => setSelectedStage(st),
              className: `w-full text-left px-2.5 py-1.5 text-[12px] rounded border transition-colors flex justify-between items-center ${selectedStage === st ? "border-primary bg-canvas-soft-2 font-medium text-ink" : "border-transparent hover:bg-canvas-soft text-body hover:text-ink"}`,
              children: [
                /* @__PURE__ */ jsx("span", { className: "capitalize", children: st === "all" ? "All Stages" : st }),
                selectedStage === st && /* @__PURE__ */ jsx(Check, { size: 12, className: "text-primary" })
              ]
            },
            st
          )) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-[12px] font-mono text-body", children: [
            /* @__PURE__ */ jsx("span", { children: "Min Lead Score" }),
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-ink", children: scoreThreshold })
          ] }),
          /* @__PURE__ */ jsx(
            "input",
            {
              type: "range",
              min: "0",
              max: "100",
              value: scoreThreshold,
              onChange: (e) => setScoreThreshold(parseInt(e.target.value)),
              className: "w-full h-1 bg-canvas-soft border border-hairline rounded-lg appearance-none cursor-pointer accent-primary"
            }
          ),
          /* @__PURE__ */ jsx("p", { className: "text-[10px] text-mute", children: "Filters contact registry for lead scores greater or equal." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-3 bg-canvas border border-hairline rounded-lg shadow-lvl2 overflow-hidden", children: [
        /* @__PURE__ */ jsxs("div", { className: "p-4 border-b border-hairline flex justify-between items-center bg-canvas-soft-2", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative w-80", children: [
            /* @__PURE__ */ jsx(Search, { size: 14, className: "absolute left-3 top-1/2 transform -translate-y-1/2 text-mute" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                placeholder: "Search email, name, company…",
                value: searchTerm,
                onChange: (e) => setSearchTerm(e.target.value),
                className: "form-input-sm pl-8 font-sans bg-canvas",
                spellCheck: false
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "text-[11px] font-mono text-body", children: [
            "Showing ",
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-ink", children: sorted.length }),
            " of ",
            contacts.length,
            " leads"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "overflow-x-auto", children: sorted.length === 0 ? /* @__PURE__ */ jsx("div", { className: "text-center py-20 text-mute font-mono text-[13px]", children: "No contacts match active filters." }) : /* @__PURE__ */ jsxs("table", { className: "w-full text-left text-[13px] border-collapse", children: [
          /* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline bg-canvas-soft text-[12px] font-mono text-mute", children: [
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium cursor-pointer select-none", onClick: () => handleSort("lastName"), children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx("span", { children: "Lead Name" }),
              /* @__PURE__ */ jsx(ArrowUpDown, { size: 12 })
            ] }) }),
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Email Address" }),
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Company" }),
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium cursor-pointer select-none", onClick: () => handleSort("leadScore"), children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsx("span", { children: "Qualification Score" }),
              /* @__PURE__ */ jsx(ArrowUpDown, { size: 12 })
            ] }) }),
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Lifecycle Stage" }),
            /* @__PURE__ */ jsx("th", { className: "p-4 font-medium", children: "Registered" })
          ] }) }),
          /* @__PURE__ */ jsx("tbody", { children: sorted.map((c) => /* @__PURE__ */ jsxs("tr", { className: "border-b border-hairline hover:bg-canvas-soft transition-colors", children: [
            /* @__PURE__ */ jsxs("td", { className: "p-4 font-medium text-ink", children: [
              c.firstName,
              " ",
              c.lastName
            ] }),
            /* @__PURE__ */ jsx("td", { className: "p-4 font-mono text-[12px] text-body", children: c.email }),
            /* @__PURE__ */ jsx("td", { className: "p-4 text-body", children: c.company }),
            /* @__PURE__ */ jsx("td", { className: "p-4", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("div", { className: "w-12 h-1.5 bg-canvas-soft-2 border border-hairline rounded overflow-hidden", children: /* @__PURE__ */ jsx(
                "div",
                {
                  className: `h-full ${c.leadScore > 70 ? "bg-success" : c.leadScore > 40 ? "bg-link" : "bg-warning"}`,
                  style: { width: `${c.leadScore}%` }
                }
              ) }),
              /* @__PURE__ */ jsx("span", { className: "font-mono font-medium text-[12px] text-ink tabular-nums", children: c.leadScore })
            ] }) }),
            /* @__PURE__ */ jsx("td", { className: "p-4", children: /* @__PURE__ */ jsx("span", { className: `px-2.5 py-0.5 rounded-full text-[11px] font-medium border ${c.lifecycleStage === "Customer" ? "bg-success/5 text-success border-success/20" : c.lifecycleStage === "Opportunity" ? "bg-violet-soft/20 text-violet-deep border-violet/20" : c.lifecycleStage === "SQL" ? "bg-link-bg-soft text-link border-link/20" : c.lifecycleStage === "MQL" ? "bg-cyan-soft/30 text-cyan-deep border-cyan-deep/20" : "bg-canvas-soft-2 text-body border-hairline"}`, children: c.lifecycleStage }) }),
            /* @__PURE__ */ jsx("td", { className: "p-4 font-mono text-[11px] text-body", children: c.createdAt })
          ] }, c.id)) })
        ] }) })
      ] })
    ] })
  ] });
}

function Workflows({ contacts, templates, workflows, onSaveWorkflow, onAddLog }) {
  const [activeWorkflow, setActiveWorkflow] = useState(workflows[0] || null);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(null);
  const [selectedContactId, setSelectedContactId] = useState(contacts[0]?.id || "");
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationStep, setSimulationStep] = useState(null);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const defaultNodes = [
    { type: "trigger", label: "Trigger: Contact Registered", desc: "Runs when contact is added to Database.", param: "all" },
    { type: "action", label: "Action: Send Welcome Email", desc: "Dispatches onboarding templates.", templateId: "welcome" },
    { type: "delay", label: "Delay: Wait 3 Days", desc: "Holds execution context temporarily.", duration: "3" },
    { type: "split", label: "Condition: Lead Qualification", desc: "Branches depending on Lead Score.", criteria: "score", threshold: 50 },
    { type: "yes_action", label: "If Yes: Add Tag [Hot Lead]", desc: "Updates contact properties in memory.", tag: "Hot Lead" },
    { type: "no_action", label: "If No: Send Followup Email", desc: "Retargets cold user base.", templateId: "followup" }
  ];
  const [nodes, setNodes] = useState(activeWorkflow?.nodes || defaultNodes);
  const [workflowName, setWorkflowName] = useState(activeWorkflow?.name || "Customer Onboarding Drip");
  useEffect(() => {
    if (activeWorkflow) {
      setNodes(activeWorkflow.nodes || defaultNodes);
      setWorkflowName(activeWorkflow.name);
      setSelectedNodeIdx(null);
    }
  }, [activeWorkflow]);
  const runSimulation = async () => {
    if (!selectedContactId) {
      alert("No contacts found to run simulation on.");
      return;
    }
    const contact = contacts.find((c) => c.id === selectedContactId);
    if (!contact) return;
    setIsSimulating(true);
    setSimulationLogs([]);
    const logs = [];
    const addSimLog = (msg) => {
      const time = (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
      logs.unshift({ time, msg });
      setSimulationLogs([...logs]);
    };
    const delay = (ms) => new Promise((res) => setTimeout(res, ms));
    setSimulationStep(0);
    addSimLog(`Evaluating trigger for ${contact.firstName} ${contact.lastName}…`);
    await delay(1200);
    addSimLog(`Trigger matches: Contact registered. Executing workflow sequence.`);
    onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Workflow '${workflowName}' triggered for contact ${contact.email}` });
    setSimulationStep(1);
    addSimLog(`Action: Dispatching template '${templates[0]?.name || "Welcome"}' to ${contact.email}…`);
    await delay(1200);
    addSimLog(`Deliverability report: Delivered successfully. Status: Opened.`);
    setSimulationStep(2);
    addSimLog(`Delay: Entering hold state for ${nodes[2].duration} days…`);
    await delay(1200);
    addSimLog(`Delay passed. Resuming sequence thread.`);
    setSimulationStep(3);
    addSimLog(`Split: Checking condition [Lead Score >= ${nodes[3].threshold}]…`);
    await delay(1200);
    const passes = contact.leadScore >= nodes[3].threshold;
    addSimLog(`Lead score evaluated. Contact score is ${contact.leadScore}. Segment evaluates to ${passes ? "YES" : "NO"}.`);
    if (passes) {
      setSimulationStep(4);
      addSimLog(`Executing YES branch action: Add tag [${nodes[4].tag}]…`);
      await delay(1200);
      addSimLog(`Tag added. Workflow complete.`);
    } else {
      setSimulationStep(5);
      addSimLog(`Executing NO branch action: Dispatching followup email…`);
      await delay(1200);
      addSimLog(`Followup email dispatched. Workflow complete.`);
    }
    setSimulationStep(null);
    setIsSimulating(false);
    onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Workflow '${workflowName}' finished successfully for ${contact.email}` });
  };
  const handleUpdateNodeProp = (key, val) => {
    if (selectedNodeIdx === null) return;
    const updated = [...nodes];
    updated[selectedNodeIdx] = { ...updated[selectedNodeIdx], [key]: val };
    setNodes(updated);
  };
  const handleAddNode = (type) => {
    let newNode;
    if (type === "action") {
      newNode = { type: "action", label: "Action: Send Email", desc: "Dispatches templates.", templateId: "" };
    } else if (type === "delay") {
      newNode = { type: "delay", label: "Delay: Wait Days", desc: "Holds execution.", duration: "1" };
    } else if (type === "split") {
      newNode = { type: "split", label: "Condition: Split Route", desc: "Branches by score.", criteria: "score", threshold: 50 };
    }
    const updated = [...nodes];
    updated.splice(nodes.length - 2, 0, newNode);
    setNodes(updated);
    setSelectedNodeIdx(nodes.length - 2);
  };
  const handleDeleteNode = (idx, e) => {
    e.stopPropagation();
    if (idx === 0 || idx >= nodes.length - 2) {
      alert("Trigger and final branch action steps are locked for system consistency.");
      return;
    }
    const updated = nodes.filter((_, i) => i !== idx);
    setNodes(updated);
    setSelectedNodeIdx(null);
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center border-b border-hairline pb-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Automation Builder." }),
        /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Create campaign workflows and trigger nurture paths triggered by contact properties." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsx(
          "input",
          {
            type: "text",
            value: workflowName,
            onChange: (e) => setWorkflowName(e.target.value),
            className: "form-input-sm w-56 text-[13px] font-sans",
            spellCheck: false
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => onSaveWorkflow({ id: activeWorkflow?.id || "w_" + Date.now(), name: workflowName, nodes }),
            className: "btn-primary-sm",
            children: "Save Workflow"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2 space-y-6 self-start", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute mb-3", children: "Add Logic Step" }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxs("button", { onClick: () => handleAddNode("action"), className: "w-full btn-secondary-sm justify-start gap-2", children: [
              /* @__PURE__ */ jsx(Plus, { size: 12 }),
              " Send Email Action"
            ] }),
            /* @__PURE__ */ jsxs("button", { onClick: () => handleAddNode("delay"), className: "w-full btn-secondary-sm justify-start gap-2", children: [
              /* @__PURE__ */ jsx(Plus, { size: 12 }),
              " Wait Delay Step"
            ] }),
            /* @__PURE__ */ jsxs("button", { onClick: () => handleAddNode("split"), className: "w-full btn-secondary-sm justify-start gap-2", children: [
              /* @__PURE__ */ jsx(Plus, { size: 12 }),
              " Condition Split Route"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("hr", { className: "border-hairline" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute mb-3 flex items-center gap-1", children: [
            /* @__PURE__ */ jsx(Sparkles, { size: 12, className: "text-violet-deep" }),
            " Simulation Bench"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "contact-simulator", className: "text-[11px] font-mono text-body", children: "Test Subject Lead" }),
              /* @__PURE__ */ jsx(
                "select",
                {
                  id: "contact-simulator",
                  value: selectedContactId,
                  onChange: (e) => setSelectedContactId(e.target.value),
                  className: "form-input-sm text-[12px] bg-canvas appearance-none",
                  disabled: isSimulating,
                  children: contacts.map((c) => /* @__PURE__ */ jsxs("option", { value: c.id, children: [
                    c.firstName,
                    " ",
                    c.lastName,
                    " (Score: ",
                    c.leadScore,
                    ")"
                  ] }, c.id))
                }
              )
            ] }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: runSimulation,
                disabled: isSimulating,
                className: "w-full btn-primary-sm gap-2 text-center flex justify-center py-2 h-auto",
                children: isSimulating ? /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Loader2, { size: 12, className: "animate-spin" }),
                  /* @__PURE__ */ jsx("span", { children: "Running…" })
                ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
                  /* @__PURE__ */ jsx(Play, { size: 12, fill: "currentColor" }),
                  /* @__PURE__ */ jsx("span", { children: "Trigger Simulator Run" })
                ] })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "lg:col-span-2 space-y-4", children: /* @__PURE__ */ jsx("div", { className: "bg-canvas border border-hairline rounded-lg shadow-lvl3 p-8 flex flex-col items-center min-h-[500px]", children: /* @__PURE__ */ jsx("div", { className: "space-y-6 w-full max-w-sm relative", children: nodes.map((node, idx) => {
        const isSelected = selectedNodeIdx === idx;
        const isExecuting = simulationStep === idx;
        const getNodeClass = () => {
          let base = "p-4 border rounded-md cursor-pointer transition-all duration-300 relative ";
          if (isExecuting) {
            base += "border-link ring-4 ring-link/10 bg-link-bg-soft/10 scale-105 ";
          } else if (isSelected) {
            base += "border-primary ring-2 ring-primary/5 bg-canvas-soft-2 ";
          } else {
            base += "border-hairline bg-canvas hover:border-hairline-strong hover:bg-canvas-soft ";
          }
          return base;
        };
        return /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ jsxs(
            "div",
            {
              onClick: () => setSelectedNodeIdx(idx),
              className: getNodeClass(),
              style: { width: "100%" },
              children: [
                idx !== 0 && idx < nodes.length - 2 && /* @__PURE__ */ jsx(
                  "button",
                  {
                    onClick: (e) => handleDeleteNode(idx, e),
                    className: "absolute right-2 top-2 opacity-0 hover:opacity-100 group-hover:opacity-100 text-mute hover:text-error transition-all p-1",
                    "aria-label": "Delete block",
                    children: /* @__PURE__ */ jsx(Trash2, { size: 12 })
                  }
                ),
                /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                  /* @__PURE__ */ jsx(GitBranch, { size: 16, className: `mt-0.5 ${isExecuting ? "text-link" : "text-body"}` }),
                  /* @__PURE__ */ jsxs("div", { children: [
                    /* @__PURE__ */ jsx("h4", { className: "text-[13px] font-semibold text-ink leading-snug", children: node.label }),
                    /* @__PURE__ */ jsx("p", { className: "text-[11px] text-body mt-0.5", children: node.desc })
                  ] })
                ] })
              ]
            }
          ),
          idx < nodes.length - 1 && /* @__PURE__ */ jsx("div", { className: "h-6 w-[2px] bg-hairline relative flex justify-center", children: /* @__PURE__ */ jsx(ChevronRight, { size: 12, className: "rotate-90 text-hairline-strong absolute -bottom-1" }) })
        ] }, idx);
      }) }) }) }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2 flex flex-col justify-between h-[500px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex-1 overflow-y-auto", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute border-b border-hairline pb-2 mb-4", children: "Properties Drawer" }),
          selectedNodeIdx === null ? /* @__PURE__ */ jsx("div", { className: "text-center py-10 text-mute font-mono text-[12px]", children: "Click on any node on the canvas layout to view parameters." }) : /* @__PURE__ */ jsxs("div", { className: "space-y-4 text-[13px] animate-fade-in", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Node Headline" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: nodes[selectedNodeIdx].label,
                  onChange: (e) => handleUpdateNodeProp("label", e.target.value),
                  className: "form-input-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Description" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: nodes[selectedNodeIdx].desc,
                  onChange: (e) => handleUpdateNodeProp("desc", e.target.value),
                  className: "form-input-sm"
                }
              )
            ] }),
            nodes[selectedNodeIdx].duration !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Hold Duration (Days)" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "number",
                  value: nodes[selectedNodeIdx].duration,
                  onChange: (e) => handleUpdateNodeProp("duration", e.target.value),
                  className: "form-input-sm font-mono text-[12px]",
                  min: "1"
                }
              )
            ] }),
            nodes[selectedNodeIdx].threshold !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Qualification Score Threshold" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "number",
                  value: nodes[selectedNodeIdx].threshold,
                  onChange: (e) => handleUpdateNodeProp("threshold", parseInt(e.target.value)),
                  className: "form-input-sm font-mono text-[12px]",
                  min: "0",
                  max: "100"
                }
              )
            ] }),
            nodes[selectedNodeIdx].templateId !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Select Dispatch Template" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: nodes[selectedNodeIdx].templateId,
                  onChange: (e) => handleUpdateNodeProp("templateId", e.target.value),
                  className: "form-input-sm text-[12px] appearance-none",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "", children: "-- Choose a template --" }),
                    templates.map((t) => /* @__PURE__ */ jsx("option", { value: t.id, children: t.name }, t.id))
                  ]
                }
              )
            ] }),
            nodes[selectedNodeIdx].tag !== void 0 && /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { className: "text-[11px] font-mono text-body", children: "Tag Parameter Value" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  type: "text",
                  value: nodes[selectedNodeIdx].tag,
                  onChange: (e) => handleUpdateNodeProp("tag", e.target.value),
                  className: "form-input-sm"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "border-t border-hairline pt-4 mt-4 h-48 flex flex-col", children: [
          /* @__PURE__ */ jsxs("span", { className: "text-[11px] font-mono uppercase tracking-wider text-mute mb-2 flex items-center justify-between", children: [
            /* @__PURE__ */ jsx("span", { children: "Simulation logs" }),
            isSimulating && /* @__PURE__ */ jsx("span", { className: "w-1.5 h-1.5 bg-link rounded-full animate-ping" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "flex-1 bg-canvas-soft-2 border border-hairline rounded p-3 overflow-y-auto font-mono text-[11px] space-y-1.5", children: simulationLogs.length === 0 ? /* @__PURE__ */ jsx("div", { className: "text-mute text-center py-10", children: "Simulation outputs will display here." }) : simulationLogs.map((l, i) => /* @__PURE__ */ jsxs("div", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ jsxs("span", { className: "text-mute", children: [
              "[",
              l.time,
              "]"
            ] }),
            /* @__PURE__ */ jsx("span", { className: "text-ink break-words", children: l.msg })
          ] }, i)) })
        ] })
      ] })
    ] })
  ] });
}

function Integrations({ integrations, onToggleIntegration, onAddLog }) {
  const [apiKey, setApiKey] = useState("mk_live_83a1b02de9c8b671a4bc88a5");
  const [webhookUrl, setWebhookUrl] = useState("https://api.midmarket-client.com/v1/webhook");
  const [webhookLogs, setWebhookLogs] = useState([
    { id: 1, time: "17:15:02", event: "contact.created", status: 200, url: "https://api.midmarket-client.com/v1/webhook" },
    { id: 2, time: "17:15:03", event: "campaign.sent", status: 200, url: "https://api.midmarket-client.com/v1/webhook" }
  ]);
  const [activeLogPayload, setActiveLogPayload] = useState(null);
  const integrationList = [
    {
      id: "hubspot",
      name: "HubSpot Sync",
      desc: "Bidirectional contact synchronization and qualification score updates.",
      icon: "🟠"
    },
    {
      id: "salesforce",
      name: "Salesforce CRM",
      desc: "Inject qualified MQL leads directly into Salesforce pipelines.",
      icon: "🔵"
    },
    {
      id: "shopify",
      name: "Shopify Store",
      desc: "Ingest purchases and page-view events to trigger abandonment drips.",
      icon: "🟢"
    },
    {
      id: "google_ads",
      name: "Google Ads offline conversion",
      desc: "Feed purchase values back into Google Conversion API for smart bidding.",
      icon: "🟡"
    }
  ];
  const handleToggle = (id) => {
    const isConnected = integrations[id];
    if (isConnected) {
      onToggleIntegration(id);
    } else {
      if (id === "shopify") {
        const shop = prompt("Enter your Shopify store domain (e.g., your-store-name.myshopify.com):", "mock-store");
        if (shop === null) return;
        const cleanShop = shop.trim() || "mock-store";
        window.location.href = `/api/auth/login?provider=shopify&shop=${encodeURIComponent(cleanShop)}`;
      } else {
        window.location.href = `/api/auth/login?provider=${encodeURIComponent(id)}`;
      }
    }
  };
  const handleGenerateKey = () => {
    const chars = "abcdef0123456789";
    let key = "mk_live_";
    for (let i = 0; i < 24; i++) {
      key += chars[Math.floor(Math.random() * chars.length)];
    }
    setApiKey(key);
    onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: "Generated new production API key." });
  };
  const dispatchTestWebhook = () => {
    const newLog = {
      id: Date.now(),
      time: (/* @__PURE__ */ new Date()).toLocaleTimeString("en-US", { hour12: false }),
      event: ["contact.score_updated", "contact.created", "campaign.opened"][Math.floor(Math.random() * 3)],
      status: [200, 201, 202][Math.floor(Math.random() * 3)],
      url: webhookUrl
    };
    setWebhookLogs([newLog, ...webhookLogs]);
    const payload = {
      timestamp: (/* @__PURE__ */ new Date()).toISOString(),
      event: newLog.event,
      target_url: newLog.url,
      payload: {
        id: "con_9x8a7b6",
        email: "alice.vance@acme.com",
        leadScore: 84,
        lifecycleStage: "SQL"
      },
      response: {
        code: newLog.status,
        body: '{"success": true, "message": "Webhook processed"}'
      }
    };
    setActiveLogPayload(payload);
    onAddLog({ time: newLog.time, message: `Dispatched outbound webhook event '${newLog.event}' to receiver endpoint` });
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in", children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Integration Marketplace." }),
      /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Connect third-party CRMs, e-commerce stores, and ad platforms, and monitor webhook pipelines." })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: integrationList.map((int) => {
      const isConnected = integrations[int.id];
      return /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl2 flex flex-col justify-between hover:shadow-lvl3 transition-all", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "text-3xl bg-canvas-soft-2 p-2 rounded-md border border-hairline", children: int.icon }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxs("h3", { className: "text-[14px] font-semibold text-ink flex items-center gap-2", children: [
              /* @__PURE__ */ jsx("span", { children: int.name }),
              isConnected && /* @__PURE__ */ jsx("span", { className: "text-[10px] font-mono bg-link-bg-soft text-link px-2 py-0.5 rounded-full font-medium", children: "Live Sync" })
            ] }),
            /* @__PURE__ */ jsx("p", { className: "text-[12px] text-body", children: int.desc })
          ] })
        ] }),
        isConnected && /* @__PURE__ */ jsxs("div", { className: "mt-4 pt-4 border-t border-hairline space-y-3 animate-fade-in text-[12px]", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsx("span", { className: "text-mute font-mono text-[11px]", children: "Sync Frequency" }),
            /* @__PURE__ */ jsx("span", { className: "text-ink font-semibold", children: "Real-time webhooks" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center", children: [
            /* @__PURE__ */ jsx("span", { className: "text-mute font-mono text-[11px]", children: "Last Synced" }),
            /* @__PURE__ */ jsx("span", { className: "text-body font-mono text-[11px]", children: "Just now" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 flex justify-between items-center", children: [
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleToggle(int.id),
              className: `btn-secondary-sm gap-2 ${isConnected ? "text-link bg-link-bg-soft/10 border-link/25" : ""}`,
              children: isConnected ? "Disconnect Integration" : "Connect Integration"
            }
          ),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => handleToggle(int.id),
              "aria-label": `Toggle connection status of ${int.name}`,
              className: "text-mute hover:text-ink transition-colors cursor-pointer",
              children: isConnected ? /* @__PURE__ */ jsx(ToggleRight, { size: 28, className: "text-link" }) : /* @__PURE__ */ jsx(ToggleLeft, { size: 28 })
            }
          )
        ] })
      ] }, int.id);
    }) }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-5 shadow-lvl3 space-y-4 self-start", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-mute border-b border-hairline pb-2", children: [
          /* @__PURE__ */ jsx(Key, { size: 14 }),
          /* @__PURE__ */ jsx("span", { children: "Developer Credentials" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3 text-[13px]", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "api-key-input", className: "text-[11px] font-mono text-body", children: "Production API Key" }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "api-key-input",
                  type: "text",
                  readOnly: true,
                  value: apiKey,
                  className: "form-input-sm font-mono text-[11px] bg-canvas-soft-2 cursor-text"
                }
              ),
              /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => {
                    navigator.clipboard.writeText(apiKey);
                    alert("API Key copied!");
                  },
                  className: "btn-secondary-sm py-1 h-auto",
                  children: "Copy"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: handleGenerateKey,
              className: "w-full btn-secondary-sm justify-center",
              children: "Generate New Key"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 bg-canvas border border-hairline rounded-lg p-5 shadow-lvl3 flex flex-col justify-between min-h-[380px]", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center border-b border-hairline pb-2 mb-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-mute", children: [
              /* @__PURE__ */ jsx(Terminal, { size: 14 }),
              /* @__PURE__ */ jsx("span", { children: "Outbound Webhook Delivery Console" })
            ] }),
            /* @__PURE__ */ jsxs(
              "button",
              {
                onClick: dispatchTestWebhook,
                className: "btn-primary-sm gap-1.5 flex items-center h-7 px-2.5 py-0.5 text-[11px]",
                children: [
                  /* @__PURE__ */ jsx(RefreshCw, { size: 10 }),
                  /* @__PURE__ */ jsx("span", { children: "Send Mock Webhook Event" })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-1 mb-4", children: [
            /* @__PURE__ */ jsx("label", { htmlFor: "webhook-endpoint-input", className: "text-[11px] font-mono text-body", children: "Webhook Destination URL" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                id: "webhook-endpoint-input",
                type: "text",
                value: webhookUrl,
                onChange: (e) => setWebhookUrl(e.target.value),
                className: "form-input-sm font-mono text-[12px]",
                spellCheck: false
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsx("div", { className: "space-y-1.5 max-h-[180px] overflow-y-auto border border-hairline rounded p-2 bg-canvas-soft-2 font-mono text-[11px]", children: webhookLogs.map((log) => /* @__PURE__ */ jsxs(
              "div",
              {
                onClick: () => setActiveLogPayload({
                  timestamp: (/* @__PURE__ */ new Date()).toISOString(),
                  event: log.event,
                  target_url: log.url,
                  payload: { id: "con_9x8a7b6", email: "alice.vance@acme.com", leadScore: 84, lifecycleStage: "SQL" },
                  response: { code: log.status, body: '{"success": true}' }
                }),
                className: "flex justify-between items-center p-1.5 hover:bg-canvas rounded cursor-pointer border border-transparent hover:border-hairline",
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxs("span", { className: "text-mute", children: [
                      "[",
                      log.time,
                      "]"
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: "text-ink font-semibold", children: log.event })
                  ] }),
                  /* @__PURE__ */ jsx("span", { className: `px-1.5 py-0.5 rounded text-[10px] ${log.status === 200 || log.status === 201 ? "bg-success/10 text-success" : "bg-error/10 text-error"}`, children: log.status })
                ]
              },
              log.id
            )) }),
            /* @__PURE__ */ jsx("div", { className: "bg-primary text-on-primary rounded p-3 font-mono text-[10px] overflow-auto max-h-[180px] border border-hairline-strong", children: activeLogPayload ? /* @__PURE__ */ jsx("pre", { children: /* @__PURE__ */ jsx("code", { className: "text-on-primary", children: JSON.stringify(activeLogPayload, null, 2) }) }) : /* @__PURE__ */ jsx("div", { className: "text-mute text-center py-12", children: "Click a webhook log in the left list to inspect JSON payload." }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-[11px] text-body mt-4 border-t border-hairline pt-3", children: [
          "Outbound webhooks will be dispatched with an ",
          /* @__PURE__ */ jsx("code", { className: "bg-canvas-soft-2 border border-hairline px-1 rounded", children: "X-Acme-Signature" }),
          " header calculated using HMAC."
        ] })
      ] })
    ] })
  ] });
}

function Settings({ onResetData, onAddLog }) {
  const [firstName, setFirstName] = useState("John");
  const [lastName, setLastName] = useState("Doe");
  const [companyName, setCompanyName] = useState("Acme Platforms Inc");
  const [replyToEmail, setReplyToEmail] = useState("marketing@acme.com");
  const defaultMembers = [
    { email: "john@acme.com", name: "John Doe", role: "Owner" },
    { email: "sarah@acme.com", name: "Sarah Connor", role: "Campaign Manager" },
    { email: "alex@acme.com", name: "Alex Mercer", role: "Analyst" }
  ];
  const [members, setMembers] = useState(defaultMembers);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Campaign Manager");
  useEffect(() => {
    const savedFirst = localStorage.getItem("acme_first_name");
    const savedLast = localStorage.getItem("acme_last_name");
    const savedCompany = localStorage.getItem("acme_company_name");
    const savedReply = localStorage.getItem("acme_reply_to");
    const savedMembers = localStorage.getItem("acme_members");
    if (savedFirst) setFirstName(savedFirst);
    if (savedLast) setLastName(savedLast);
    if (savedCompany) setCompanyName(savedCompany);
    if (savedReply) setReplyToEmail(savedReply);
    if (savedMembers) setMembers(JSON.parse(savedMembers));
  }, []);
  const handleSaveProfile = () => {
    localStorage.setItem("acme_first_name", firstName);
    localStorage.setItem("acme_last_name", lastName);
    localStorage.setItem("acme_company_name", companyName);
    localStorage.setItem("acme_reply_to", replyToEmail);
    alert("Profile settings saved successfully!");
    onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: "Saved general profile details." });
  };
  const handleInvite = (e) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    const newMember = {
      email: inviteEmail,
      name: inviteEmail.split("@")[0],
      role: inviteRole
    };
    const updatedMembers = [...members, newMember];
    setMembers(updatedMembers);
    localStorage.setItem("acme_members", JSON.stringify(updatedMembers));
    setInviteEmail("");
    onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Invited new team member ${inviteEmail} to workspace.` });
    alert(`Invite sent to ${inviteEmail}!`);
  };
  const handleResetClick = () => {
    if (confirm("Are you sure you want to restore all platform data to their original defaults? All campaigns, templates, and leads created during this session will be permanently reset.")) {
      onResetData();
      localStorage.removeItem("acme_first_name");
      localStorage.removeItem("acme_last_name");
      localStorage.removeItem("acme_company_name");
      localStorage.removeItem("acme_reply_to");
      localStorage.removeItem("acme_members");
      setFirstName("John");
      setLastName("Doe");
      setCompanyName("Acme Platforms Inc");
      setReplyToEmail("marketing@acme.com");
      setMembers(defaultMembers);
      onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: "Restored application database to defaults." });
      alert("Database reset completed successfully!");
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 animate-fade-in text-[13px]", children: [
    /* @__PURE__ */ jsx("div", { className: "flex justify-between items-center pb-4 border-b border-hairline", children: /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("h1", { className: "display-sm text-ink", children: "Platform Configuration." }),
      /* @__PURE__ */ jsx("p", { className: "body-sm text-body", children: "Manage organization metadata, brand defaults, team access, and session databases." })
    ] }) }),
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute border-b border-hairline pb-2 mb-2 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsx(Settings$1, { size: 14 }),
            " Profile details"
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "first-name", className: "text-[11px] font-mono text-body", children: "First Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "first-name",
                  type: "text",
                  value: firstName,
                  onChange: (e) => setFirstName(e.target.value),
                  className: "form-input-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "last-name", className: "text-[11px] font-mono text-body", children: "Last Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "last-name",
                  type: "text",
                  value: lastName,
                  onChange: (e) => setLastName(e.target.value),
                  className: "form-input-sm"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "company-name", className: "text-[11px] font-mono text-body", children: "Organization Name" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "company-name",
                  type: "text",
                  value: companyName,
                  onChange: (e) => setCompanyName(e.target.value),
                  className: "form-input-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "reply-to", className: "text-[11px] font-mono text-body", children: "Reply-To Send Address" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "reply-to",
                  type: "email",
                  value: replyToEmail,
                  onChange: (e) => setReplyToEmail(e.target.value),
                  className: "form-input-sm"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "pt-2", children: /* @__PURE__ */ jsx(
            "button",
            {
              onClick: handleSaveProfile,
              className: "btn-primary-sm",
              children: "Save Profile"
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl2 space-y-4", children: [
          /* @__PURE__ */ jsxs("h3", { className: "text-xs font-mono uppercase tracking-wider text-mute border-b border-hairline pb-2 flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsx(Users, { size: 14 }),
            " Team & Collaboration"
          ] }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2 max-h-[160px] overflow-y-auto border border-hairline rounded p-2 bg-canvas-soft-2 font-mono text-[11px]", children: members.map((mem, idx) => /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-center py-1 border-b border-hairline/30 last:border-0", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("span", { className: "font-semibold text-ink", children: mem.name }),
              /* @__PURE__ */ jsxs("span", { className: "text-mute ml-2", children: [
                "(",
                mem.email,
                ")"
              ] })
            ] }),
            /* @__PURE__ */ jsx("span", { className: "bg-primary/5 text-primary border border-primary/10 px-2 py-0.5 rounded text-[10px]", children: mem.role })
          ] }, idx)) }),
          /* @__PURE__ */ jsxs("form", { onSubmit: handleInvite, className: "flex flex-col sm:flex-row gap-3 pt-2", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "invite-email", className: "sr-only", children: "Invite Email" }),
              /* @__PURE__ */ jsx(
                "input",
                {
                  id: "invite-email",
                  type: "email",
                  placeholder: "colleague@acme.com…",
                  value: inviteEmail,
                  onChange: (e) => setInviteEmail(e.target.value),
                  className: "form-input-sm"
                }
              )
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsx("label", { htmlFor: "invite-role", className: "sr-only", children: "Role" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  id: "invite-role",
                  value: inviteRole,
                  onChange: (e) => setInviteRole(e.target.value),
                  className: "form-input-sm text-[12px] bg-canvas border border-hairline select-none",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "Owner", children: "Owner" }),
                    /* @__PURE__ */ jsx("option", { value: "Campaign Manager", children: "Campaign Manager" }),
                    /* @__PURE__ */ jsx("option", { value: "Analyst", children: "Analyst" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsx("button", { type: "submit", className: "btn-secondary-sm", children: "Invite Team Member" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg p-6 shadow-lvl3 space-y-4 self-start", children: [
        /* @__PURE__ */ jsxs("h3", { className: "text-xs font-mono uppercase tracking-wider text-error border-b border-hairline pb-2 mb-2 flex items-center gap-1.5", children: [
          /* @__PURE__ */ jsx(ShieldAlert, { size: 14 }),
          " Maintenance zone"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxs("div", { className: "p-3 bg-error-soft/10 border border-error-soft rounded flex items-start gap-3", children: [
            /* @__PURE__ */ jsx(HardDrive, { size: 18, className: "text-error mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxs("div", { className: "space-y-1 text-body text-[12px]", children: [
              /* @__PURE__ */ jsx("p", { className: "font-semibold text-ink", children: "Local Session Storage" }),
              /* @__PURE__ */ jsx("p", { children: "This console operates fully inside your local browser storage context." })
            ] })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: handleResetClick,
              className: "w-full btn-secondary-sm text-error border-error-soft hover:bg-error-soft/10 justify-center gap-2",
              children: [
                /* @__PURE__ */ jsx(RefreshCw, { size: 12 }),
                /* @__PURE__ */ jsx("span", { children: "Reset Database Defaults" })
              ]
            }
          )
        ] })
      ] })
    ] })
  ] });
}

function AiDrawer({ isOpen, onClose, contacts, campaigns, templates, onSaveTemplate, onAddLog }) {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! I am your Marketing Analytics Copilot. I can analyze lead scores, review campaign performances, or generate re-engagement email templates. What would you like to build today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);
  const quickPrompts = [
    { label: "Analyze campaign performance", prompt: "Can you analyze our current campaigns and tell me which is performing best?" },
    { label: "Draft a re-engagement email", prompt: "Generate a custom re-engagement email template for cold leads." },
    { label: "Recommend high-score segment", prompt: "Recommend a segmentation rule for qualified contacts." }
  ];
  const handleSend = async (text) => {
    if (!text.trim()) return;
    const userMsg = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((res) => setTimeout(res, 1200));
    let botResponse = "";
    let actionCallback = null;
    const lowerText = text.toLowerCase();
    if (lowerText.includes("campaign") || lowerText.includes("perform")) {
      const sentCampaigns = campaigns.filter((c) => c.status === "Sent");
      if (sentCampaigns.length === 0) {
        botResponse = "I analyzed our campaigns. Currently, there are no sent campaigns to compile rates for. Try creating one in the Campaigns tab!";
      } else {
        let bestCamp = sentCampaigns[0];
        let bestRate = 0;
        sentCampaigns.forEach((c) => {
          const rate = c.recipients ? c.opens / c.recipients : 0;
          if (rate > bestRate) {
            bestRate = rate;
            bestCamp = c;
          }
        });
        const openRate = bestCamp.recipients ? Math.round(bestCamp.opens / bestCamp.recipients * 100) : 0;
        const clickRate = bestCamp.recipients ? Math.round(bestCamp.clicks / bestCamp.recipients * 100) : 0;
        botResponse = `Based on campaign analytics, **${bestCamp.name}** is the top-performing email campaign with an open rate of **${openRate}%** and click-through rate of **${clickRate}%** (sent to ${bestCamp.recipients} recipients). I recommend cloning its structural elements for future campaigns.`;
      }
    } else if (lowerText.includes("re-engagement") || lowerText.includes("draft") || lowerText.includes("email")) {
      botResponse = "I have drafted a re-engagement email for inactive contacts. It contains a friendly subject and a direct primary CTA. Would you like me to inject this directly into your template database?";
      actionCallback = {
        label: "Create 'Re-engagement Drip' Template",
        action: () => {
          const newTemplate = {
            id: "t_ai_" + Date.now(),
            name: "AI Re-engagement Draft",
            subject: "We miss you - Here is something special!",
            blocks: [
              { type: "header", content: "Acme Systems", align: "center", color: "#171717", size: "20px" },
              { type: "text", content: "It has been a while since you last checked in. We have added new optimization metrics to your account.", align: "left", color: "#4d4d4d", size: "14px" },
              { type: "button", content: "Claim 20% Discount", url: "https://acme.com/promo", align: "center", color: "#ffffff", bg: "#171717" },
              { type: "divider", color: "#ebebeb", height: "1px" },
              { type: "text", content: "Offer valid for 7 days.", align: "center", color: "#888888", size: "11px" }
            ]
          };
          onSaveTemplate(newTemplate);
          onAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: "Injected new email template via AI prompt assistant." });
        }
      };
    } else if (lowerText.includes("segment") || lowerText.includes("score") || lowerText.includes("high")) {
      const highScores = contacts.filter((c) => c.leadScore >= 70);
      botResponse = `I scanned your contact base. We currently have **${highScores.length} qualified leads** with a lead score of 70 or higher (representing ${Math.round(highScores.length / (contacts.length || 1) * 100)}% of your database). 

I recommend establishing a workflow segment targeting:
* **Lifecycle Stage**: \`SQL\` or \`Opportunity\`
* **Lead Qualification Score**: \`>= 75\`
This cohort yields a high conversion propensity.`;
    } else {
      botResponse = "I can help with campaign evaluation, segment recommendations, or writing email templates. Try asking: 'Analyze campaign performance' or 'Draft a re-engagement email'.";
    }
    setIsTyping(false);
    setMessages((prev) => [
      ...prev,
      { sender: "bot", text: botResponse, action: actionCallback }
    ]);
  };
  if (!isOpen) return null;
  return /* @__PURE__ */ jsxs("div", { className: "fixed inset-y-0 right-0 w-96 bg-canvas border-l border-hairline shadow-lvl5 z-50 flex flex-col justify-between animate-fade-in", children: [
    /* @__PURE__ */ jsxs("div", { className: "p-4 border-b border-hairline flex justify-between items-center bg-canvas-soft-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Sparkles, { size: 16, className: "text-violet-deep animate-pulse" }),
        /* @__PURE__ */ jsx("span", { className: "font-sans font-semibold text-ink text-[14px]", children: "Ask AI Copilot" })
      ] }),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: onClose,
          className: "text-mute hover:text-ink transition-colors p-1",
          "aria-label": "Close AI copilot drawer",
          children: /* @__PURE__ */ jsx(X, { size: 16 })
        }
      )
    ] }),
    /* @__PURE__ */ jsxs("div", { ref: scrollRef, className: "flex-1 overflow-y-auto p-4 space-y-4 font-sans text-[13px] bg-canvas-soft", children: [
      messages.map((m, i) => /* @__PURE__ */ jsxs("div", { className: `flex gap-3 ${m.sender === "user" ? "justify-end" : ""}`, children: [
        m.sender === "bot" && /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-full bg-violet-soft/20 text-violet-deep flex items-center justify-center shrink-0 border border-violet/10", children: /* @__PURE__ */ jsx(Bot, { size: 14 }) }),
        /* @__PURE__ */ jsxs("div", { className: `p-3 rounded-lg max-w-[80%] space-y-2 leading-relaxed ${m.sender === "user" ? "bg-primary text-on-primary rounded-br-none" : "bg-canvas text-ink border border-hairline rounded-bl-none shadow-lvl2"}`, children: [
          /* @__PURE__ */ jsx(
            "div",
            {
              className: "whitespace-pre-wrap",
              dangerouslySetInnerHTML: { __html: m.text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }
            }
          ),
          m.action && /* @__PURE__ */ jsx("div", { className: "pt-2 border-t border-hairline/50 mt-1", children: /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => {
                m.action.action();
                setMessages((prev) => [
                  ...prev,
                  { sender: "bot", text: `Success! I have added the **${m.action.label.replace("Create ", "")}** directly into your Email Templates. You can view and edit it inside the Email Builder tab.` }
                ]);
              },
              className: "w-full flex items-center justify-center gap-1.5 py-1 px-3 bg-link text-on-primary rounded font-mono text-[11px] font-semibold hover:bg-link-deep transition-colors",
              children: [
                /* @__PURE__ */ jsx("span", { children: m.action.label }),
                /* @__PURE__ */ jsx(ArrowRight, { size: 10 })
              ]
            }
          ) })
        ] }),
        m.sender === "user" && /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-full bg-primary text-on-primary flex items-center justify-center shrink-0 font-semibold text-[11px]", children: "US" })
      ] }, i)),
      isTyping && /* @__PURE__ */ jsxs("div", { className: "flex gap-3", children: [
        /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-full bg-violet-soft/20 text-violet-deep flex items-center justify-center shrink-0 border border-violet/10", children: /* @__PURE__ */ jsx(Bot, { size: 14 }) }),
        /* @__PURE__ */ jsxs("div", { className: "p-3 bg-canvas text-ink border border-hairline rounded-lg rounded-bl-none shadow-lvl2 flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Loader2, { size: 12, className: "animate-spin text-mute" }),
          /* @__PURE__ */ jsx("span", { className: "text-mute font-mono text-[11px] uppercase", children: "AI is analyzing…" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "px-4 py-2 bg-canvas-soft border-t border-hairline space-y-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "text-[10px] font-mono uppercase tracking-wider text-mute", children: "Suggested Prompts" }),
      /* @__PURE__ */ jsx("div", { className: "flex flex-wrap gap-1", children: quickPrompts.map((p, idx) => /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => handleSend(p.prompt),
          className: "text-[11px] px-2.5 py-1 bg-canvas hover:bg-canvas-soft-2 border border-hairline rounded-full text-body hover:text-ink transition-colors cursor-pointer text-left",
          children: p.label
        },
        idx
      )) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "p-3 border-t border-hairline bg-canvas flex gap-2", children: [
      /* @__PURE__ */ jsx(
        "input",
        {
          type: "text",
          placeholder: "Ask AI Copilot to analyze data or write emails…",
          value: input,
          onChange: (e) => setInput(e.target.value),
          onKeyDown: (e) => {
            if (e.key === "Enter") handleSend(input);
          },
          className: "form-input-sm flex-1 font-sans text-[13px]",
          spellCheck: false,
          autoComplete: "off"
        }
      ),
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => handleSend(input),
          className: "btn-primary-sm px-3 h-8 flex items-center justify-center",
          "aria-label": "Send query",
          children: /* @__PURE__ */ jsx(Send, { size: 12 })
        }
      )
    ] })
  ] });
}

const DEFAULT_CONTACTS = [
  { id: "c1", firstName: "Clara", lastName: "Oswald", email: "clara.oswald@techflow.io", company: "Techflow Inc", leadScore: 95, lifecycleStage: "Customer", status: "Active", createdAt: "2026-06-01" },
  { id: "c2", firstName: "Alice", lastName: "Vance", email: "alice.vance@acme.com", company: "Acme Corp", leadScore: 68, lifecycleStage: "MQL", status: "Active", createdAt: "2026-06-05" },
  { id: "c3", firstName: "Devon", lastName: "Lane", email: "devon.lane@saasify.net", company: "Saasify Ltd", leadScore: 72, lifecycleStage: "SQL", status: "Active", createdAt: "2026-06-12" },
  { id: "c4", firstName: "Grace", lastName: "Hopper", email: "grace.h@compiler.net", company: "Compiler Co", leadScore: 88, lifecycleStage: "Customer", status: "Active", createdAt: "2026-06-15" },
  { id: "c5", firstName: "Felix", lastName: "Vance", email: "felix.vance@acme.com", company: "Acme Corp", leadScore: 55, lifecycleStage: "MQL", status: "Active", createdAt: "2026-06-20" },
  { id: "c6", firstName: "Henry", lastName: "Ford", email: "henry.ford@motorlabs.com", company: "Motorlabs Inc", leadScore: 48, lifecycleStage: "SQL", status: "Active", createdAt: "2026-06-25" },
  { id: "c7", firstName: "Bob", lastName: "Miller", email: "bob.miller@venture.co", company: "Venture Co", leadScore: 32, lifecycleStage: "Lead", status: "Active", createdAt: "2026-07-02" },
  { id: "c8", firstName: "Elsa", lastName: "Finch", email: "elsa.finch@colddrips.org", company: "Colddrips", leadScore: 12, lifecycleStage: "Lead", status: "Active", createdAt: "2026-07-04" }
];
const DEFAULT_CAMPAIGNS = [
  { id: "cp1", name: "Q3 Product Announcement", type: "email", status: "Sent", recipients: 2450, opens: 1450, clicks: 320, sentAt: "2026-07-05", templateId: "welcome" },
  { id: "cp2", name: "Welcome Drip Sequence", type: "email", status: "Active", recipients: 154, opens: 110, clicks: 62, sentAt: "2026-07-08", templateId: "welcome" },
  { id: "cp3", name: "Developer Survey 2026", type: "multi-channel", status: "Draft", recipients: 0, opens: 0, clicks: 0, sentAt: "", templateId: "" }
];
const DEFAULT_TEMPLATES = [
  {
    id: "welcome",
    name: "Default Welcome Email",
    subject: "Welcome to Acme Corporation!",
    blocks: [
      { type: "header", content: "Acme Platform", align: "center", color: "#171717", size: "20px" },
      { type: "text", content: "Hello there, thank you for joining our platform. We are excited to help you automate and analyze your marketing efforts.", align: "left", color: "#4d4d4d", size: "14px" },
      { type: "button", content: "Access Dashboard", url: "https://midmarket.io/dashboard", align: "center", color: "#ffffff", bg: "#171717" },
      { type: "divider", color: "#ebebeb", height: "1px" },
      { type: "text", content: "If you have any questions, reply directly to this email.", align: "center", color: "#888888", size: "12px" }
    ]
  },
  {
    id: "followup",
    name: "Standard Lead Re-engagement",
    subject: "Did you get a chance to read this?",
    blocks: [
      { type: "header", content: "Acme Systems", align: "center", color: "#171717", size: "20px" },
      { type: "text", content: "We noticed you haven't qualified your lead parameters yet. Here is a custom guide to boost conversions.", align: "left", color: "#4d4d4d", size: "14px" },
      { type: "button", content: "View Guide Book", url: "https://midmarket.io/docs", align: "center", color: "#ffffff", bg: "#0070f3" },
      { type: "divider", color: "#ebebeb", height: "1px" }
    ]
  }
];
const DEFAULT_WORKFLOWS = [
  {
    id: "wf1",
    name: "Customer Onboarding Drip",
    nodes: [
      { type: "trigger", label: "Trigger: Contact Registered", desc: "Runs when contact is added to Database.", param: "all" },
      { type: "action", label: "Action: Send Welcome Email", desc: "Dispatches onboarding templates.", templateId: "welcome" },
      { type: "delay", label: "Delay: Wait 3 Days", desc: "Holds execution context temporarily.", duration: "3" },
      { type: "split", label: "Condition: Lead Qualification", desc: "Branches depending on Lead Score.", criteria: "score", threshold: 50 },
      { type: "yes_action", label: "If Yes: Add Tag [Hot Lead]", desc: "Updates contact properties in memory.", tag: "Hot Lead" },
      { type: "no_action", label: "If No: Send Followup Email", desc: "Retargets cold user base.", templateId: "followup" }
    ]
  }
];
const DEFAULT_INTEGRATIONS = {
  hubspot: false,
  salesforce: false,
  shopify: false,
  google_ads: false
};
const DEFAULT_LOGS = [
  { time: "18:01:10", message: "Campaign console initialized successfully." },
  { time: "18:01:12", message: "Contacts sync engaged. Database contains 8 leads." },
  { time: "18:01:15", message: "Local storage state verified and active." }
];
function DashboardShell() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [contacts, setContacts] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [workflows, setWorkflows] = useState([]);
  const [integrations, setIntegrations] = useState(DEFAULT_INTEGRATIONS);
  const [logs, setLogs] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [isAiDrawerOpen, setIsAiDrawerOpen] = useState(false);
  const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
  useEffect(() => {
    const localContacts = localStorage.getItem("acme_contacts");
    const localCampaigns = localStorage.getItem("acme_campaigns");
    const localTemplates = localStorage.getItem("acme_templates");
    const localWorkflows = localStorage.getItem("acme_workflows");
    const localIntegrations = localStorage.getItem("acme_integrations");
    const localLogs = localStorage.getItem("acme_logs");
    if (localContacts) setContacts(JSON.parse(localContacts));
    else {
      setContacts(DEFAULT_CONTACTS);
      localStorage.setItem("acme_contacts", JSON.stringify(DEFAULT_CONTACTS));
    }
    if (localCampaigns) setCampaigns(JSON.parse(localCampaigns));
    else {
      setCampaigns(DEFAULT_CAMPAIGNS);
      localStorage.setItem("acme_campaigns", JSON.stringify(DEFAULT_CAMPAIGNS));
    }
    if (localTemplates) setTemplates(JSON.parse(localTemplates));
    else {
      setTemplates(DEFAULT_TEMPLATES);
      localStorage.setItem("acme_templates", JSON.stringify(DEFAULT_TEMPLATES));
    }
    if (localWorkflows) setWorkflows(JSON.parse(localWorkflows));
    else {
      setWorkflows(DEFAULT_WORKFLOWS);
      localStorage.setItem("acme_workflows", JSON.stringify(DEFAULT_WORKFLOWS));
    }
    let initialIntegrations = DEFAULT_INTEGRATIONS;
    if (localIntegrations) {
      initialIntegrations = JSON.parse(localIntegrations);
      setIntegrations(initialIntegrations);
    } else {
      setIntegrations(DEFAULT_INTEGRATIONS);
      localStorage.setItem("acme_integrations", JSON.stringify(DEFAULT_INTEGRATIONS));
    }
    if (localLogs) setLogs(JSON.parse(localLogs));
    else {
      setLogs(DEFAULT_LOGS);
      localStorage.setItem("acme_logs", JSON.stringify(DEFAULT_LOGS));
    }
    const urlParams = new URLSearchParams(window.location.search);
    const integrationParam = urlParams.get("integration");
    const statusParam = urlParams.get("status");
    const messageParam = urlParams.get("message");
    if (integrationParam && statusParam) {
      if (statusParam === "success") {
        const updated = { ...initialIntegrations, [integrationParam]: true };
        setIntegrations(updated);
        localStorage.setItem("acme_integrations", JSON.stringify(updated));
        const timeStr = (/* @__PURE__ */ new Date()).toLocaleTimeString();
        const logMsg = `Connected integration '${integrationParam}' via OAuth.`;
        const localLogsParsed = localLogs ? JSON.parse(localLogs) : DEFAULT_LOGS;
        const updatedLogs = [{ time: timeStr, message: logMsg }, ...localLogsParsed].slice(0, 50);
        setLogs(updatedLogs);
        localStorage.setItem("acme_logs", JSON.stringify(updatedLogs));
        setTimeout(() => {
          showToast(`Successfully connected to ${integrationParam.toUpperCase()}!`);
        }, 100);
      } else {
        setTimeout(() => {
          showToast(`OAuth Error: ${messageParam || "Failed to connect"}`);
        }, 100);
      }
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    fetch("/api/auth/status").then((res) => res.json()).then((dbIntegrations) => {
      setIntegrations((prev) => {
        const merged = { ...prev, ...dbIntegrations };
        localStorage.setItem("acme_integrations", JSON.stringify(merged));
        return merged;
      });
    }).catch((err) => console.error("Failed to sync integration statuses with DB:", err));
  }, []);
  const saveState = (key, data, setter) => {
    setter(data);
    localStorage.setItem(key, JSON.stringify(data));
  };
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4e3);
  };
  const handleAddCampaign = (camp) => {
    const updated = [camp, ...campaigns];
    saveState("acme_campaigns", updated, setCampaigns);
    showToast(`Campaign '${camp.name}' created!`);
    handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Created campaign '${camp.name}'.` });
  };
  const handleDeleteCampaign = (id) => {
    const camp = campaigns.find((c) => c.id === id);
    const updated = campaigns.filter((c) => c.id !== id);
    saveState("acme_campaigns", updated, setCampaigns);
    if (camp) {
      showToast(`Campaign '${camp.name}' deleted.`);
      handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Deleted campaign '${camp.name}'.` });
    }
  };
  const handleSaveTemplate = (temp) => {
    const exists = templates.some((t) => t.id === temp.id);
    let updated;
    if (exists) {
      updated = templates.map((t) => t.id === temp.id ? temp : t);
      showToast(`Template '${temp.name}' updated!`);
      handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Updated email template '${temp.name}'.` });
    } else {
      updated = [...templates, temp];
      showToast(`Template '${temp.name}' created!`);
      handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Created email template '${temp.name}'.` });
    }
    saveState("acme_templates", updated, setTemplates);
  };
  const handleSaveWorkflow = (wf) => {
    const exists = workflows.some((w) => w.id === wf.id);
    let updated;
    if (exists) {
      updated = workflows.map((w) => w.id === wf.id ? wf : w);
      showToast(`Workflow '${wf.name}' configuration saved.`);
      handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Saved workflow logic for '${wf.name}'.` });
    } else {
      updated = [...workflows, wf];
      showToast(`Workflow '${wf.name}' created.`);
      handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Created workflow '${wf.name}'.` });
    }
    saveState("acme_workflows", updated, setWorkflows);
  };
  const handleAddContacts = (newCons) => {
    const updated = [...contacts, ...newCons];
    saveState("acme_contacts", updated, setContacts);
    showToast(`Successfully processed and loaded ${newCons.length} contacts.`);
    handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Imported ${newCons.length} leads to registry.` });
  };
  const handleToggleIntegration = async (id) => {
    const isConnecting = !integrations[id];
    if (isConnecting) {
      return;
    }
    try {
      const response = await fetch("/api/auth/disconnect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: id })
      });
      if (response.ok) {
        const updated = { ...integrations, [id]: false };
        saveState("acme_integrations", updated, setIntegrations);
        showToast(`${id.toUpperCase()} connection has been disconnected.`);
        handleAddLog({ time: (/* @__PURE__ */ new Date()).toLocaleTimeString(), message: `Disconnected integration '${id}' and removed API tokens.` });
      } else {
        showToast(`Failed to disconnect ${id.toUpperCase()}`);
      }
    } catch (err) {
      console.error(err);
      showToast(`Error disconnecting ${id.toUpperCase()}`);
    }
  };
  const handleAddLog = (logObj) => {
    const updated = [logObj, ...logs].slice(0, 50);
    saveState("acme_logs", updated, setLogs);
  };
  const handleResetData = () => {
    localStorage.clear();
    setContacts(DEFAULT_CONTACTS);
    setCampaigns(DEFAULT_CAMPAIGNS);
    setTemplates(DEFAULT_TEMPLATES);
    setWorkflows(DEFAULT_WORKFLOWS);
    setIntegrations(DEFAULT_INTEGRATIONS);
    setLogs(DEFAULT_LOGS);
    showToast("Application data reset to default presets.");
  };
  const handleHeaderAction = (action) => {
    if (action === "ai_help") {
      setIsAiDrawerOpen(true);
    } else if (action === "subscription_modal") {
      setIsSubscriptionModalOpen(true);
    } else if (action === "notifications") {
      showToast("Workspace invite accepted by Sarah Connor.");
    } else if (action === "help") {
      alert("Help center: For webhook syntax check the Integrations console. Outbound payloads are in JSON.");
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "flex h-screen overflow-hidden bg-canvas-soft select-none text-ink font-sans", children: [
    /* @__PURE__ */ jsx(Sidebar, { activeTab, onTabChange: setActiveTab }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 flex flex-col min-w-0 overflow-hidden", children: [
      /* @__PURE__ */ jsx(Header, { activeTab, onSimulateAction: handleHeaderAction }),
      /* @__PURE__ */ jsxs("main", { className: "flex-1 overflow-y-auto p-6 md:p-8 relative", children: [
        activeTab === "dashboard" && /* @__PURE__ */ jsx(
          Overview,
          {
            contacts,
            campaigns,
            logs,
            onAddLog: handleAddLog
          }
        ),
        activeTab === "campaigns" && /* @__PURE__ */ jsx(
          Campaigns,
          {
            campaigns,
            contacts,
            templates,
            onAddCampaign: handleAddCampaign,
            onDeleteCampaign: handleDeleteCampaign
          }
        ),
        activeTab === "builder" && /* @__PURE__ */ jsx(
          EmailBuilder,
          {
            templates,
            onSaveTemplate: handleSaveTemplate
          }
        ),
        activeTab === "audience" && /* @__PURE__ */ jsx(
          Audience,
          {
            contacts,
            onAddContacts: handleAddContacts
          }
        ),
        activeTab === "workflows" && /* @__PURE__ */ jsx(
          Workflows,
          {
            contacts,
            templates,
            workflows,
            onSaveWorkflow: handleSaveWorkflow,
            onAddLog: handleAddLog
          }
        ),
        activeTab === "integrations" && /* @__PURE__ */ jsx(
          Integrations,
          {
            integrations,
            onToggleIntegration: handleToggleIntegration,
            onAddLog: handleAddLog
          }
        ),
        activeTab === "settings" && /* @__PURE__ */ jsx(
          Settings,
          {
            onResetData: handleResetData,
            onAddLog: handleAddLog
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "fixed bottom-6 right-6 z-50 space-y-2 pointer-events-none", "aria-live": "polite", children: toasts.map((toast) => /* @__PURE__ */ jsxs(
      "div",
      {
        className: "p-4 bg-canvas text-ink border border-hairline rounded-md shadow-lvl4 font-sans text-body-sm text-[13px] animate-fade-in pointer-events-auto flex items-center justify-between gap-4 max-w-sm",
        children: [
          /* @__PURE__ */ jsx("span", { children: toast.message }),
          /* @__PURE__ */ jsx(
            "button",
            {
              onClick: () => setToasts((prev) => prev.filter((t) => t.id !== toast.id)),
              className: "text-[10px] text-mute hover:text-ink font-mono uppercase",
              children: "Dismiss"
            }
          )
        ]
      },
      toast.id
    )) }),
    /* @__PURE__ */ jsx(
      AiDrawer,
      {
        isOpen: isAiDrawerOpen,
        onClose: () => setIsAiDrawerOpen(false),
        contacts,
        campaigns,
        templates,
        onSaveTemplate: handleSaveTemplate,
        onAddLog: handleAddLog
      }
    ),
    isSubscriptionModalOpen && /* @__PURE__ */ jsx("div", { className: "fixed inset-0 bg-primary/20 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in", children: /* @__PURE__ */ jsxs("div", { className: "bg-canvas border border-hairline rounded-lg shadow-lvl5 max-w-sm w-full p-6 space-y-4 relative", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex justify-between items-start", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "font-sans font-semibold text-ink text-sm", children: "Workspace Subscription." }),
          /* @__PURE__ */ jsx("p", { className: "text-[11px] text-body mt-0.5 font-mono", children: "Plan: Pro Developer Tier" })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setIsSubscriptionModalOpen(false),
            className: "text-mute hover:text-ink transition-colors p-1",
            "aria-label": "Close subscription popover",
            children: /* @__PURE__ */ jsx(X, { size: 14 })
          }
        )
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "bg-canvas-soft-2 border border-hairline rounded p-3 space-y-1 text-[12px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-body", children: [
          /* @__PURE__ */ jsx("span", { children: "Cycle cost" }),
          /* @__PURE__ */ jsx("span", { className: "font-mono font-semibold text-ink", children: "$49.00 / month" })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-body", children: [
          /* @__PURE__ */ jsx("span", { children: "Renewal date" }),
          /* @__PURE__ */ jsx("span", { className: "font-mono text-ink", children: "August 08, 2026" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-3 pt-2 text-[12px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-body", children: [
            /* @__PURE__ */ jsx("span", { children: "Contacts Usage" }),
            /* @__PURE__ */ jsxs("span", { className: "font-mono text-ink", children: [
              contacts.length,
              " / 10,000"
            ] })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-1.5 bg-canvas-soft-2 border border-hairline rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-link", style: { width: `${contacts.length / 1e4 * 100}%` } }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-body", children: [
            /* @__PURE__ */ jsx("span", { children: "Campaigns Limit" }),
            /* @__PURE__ */ jsx("span", { className: "font-mono text-ink", children: "Unlimited" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-1.5 bg-canvas-soft-2 border border-hairline rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-success w-full" }) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex justify-between text-body", children: [
            /* @__PURE__ */ jsx("span", { children: "Webhook Sync Rate" }),
            /* @__PURE__ */ jsx("span", { className: "font-mono text-ink", children: "24h Continuous stream" })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-1.5 bg-canvas-soft-2 border border-hairline rounded-full overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-violet-deep w-full animate-pulse" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pt-4 border-t border-hairline flex gap-2 justify-end", children: [
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => setIsSubscriptionModalOpen(false),
            className: "btn-secondary-sm",
            children: "Close details"
          }
        ),
        /* @__PURE__ */ jsx(
          "button",
          {
            onClick: () => {
              setIsSubscriptionModalOpen(false);
              setActiveTab("settings");
            },
            className: "btn-primary-sm py-1.5 h-auto text-[12px]",
            children: "Manage Plan"
          }
        )
      ] })
    ] }) })
  ] });
}

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "Marketing Automation & Analytics Platform." }, { "default": ($$result2) => renderTemplate` ${renderComponent($$result2, "DashboardShell", DashboardShell, { "client:load": true, "client:component-hydration": "load", "client:component-path": "D:/claude code/marketing-analytics-platform-/src/components/dashboard/DashboardShell", "client:component-export": "default" })} ` })}`;
}, "D:/claude code/marketing-analytics-platform-/src/pages/index.astro", void 0);

const $$file = "D:/claude code/marketing-analytics-platform-/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
