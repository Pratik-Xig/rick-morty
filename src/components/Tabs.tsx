import {
  STATUS_FILTERS,
  type StatusFilter,
} from "../constants/character.ts";

interface TabsProps {
  activeTab: StatusFilter;
  onChange: (tab: StatusFilter) => void;
}

export default function Tabs({ activeTab, onChange }: TabsProps) {
  return (
    <div className="tabs">
      {STATUS_FILTERS.map((tab) => (
        <button
          key={tab}
          className={activeTab === tab ? "tab active" : "tab"}
          onClick={() => onChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
