import { useState, ReactNode } from "react";

type Tab = { key: string; title: string; content: ReactNode };

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0]?.key ?? "");
  return (
    <div className="mt-6">
      <div className="flex gap-3 border-b">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-3 py-2 -mb-px border-b-2 ${active === t.key ? "border-black font-medium" : "border-transparent text-gray-500"}`}
          >
            {t.title}
          </button>
        ))}
      </div>
      <div className="pt-4">
        {tabs.find((t) => t.key === active)?.content}
      </div>
    </div>
  );
}
