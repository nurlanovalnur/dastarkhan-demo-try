"use client";

import { clsx } from "clsx";
import { halls } from "@/lib/demo-data";
import { getTableAvailability } from "@/lib/booking-logic";
import type { Booking, HallId, Table, TableAvailability, TableBlock, WalkIn } from "@/lib/types";

type FloorMapProps = {
  hall: HallId;
  date: string;
  time: string;
  partySize: number;
  bookings: Booking[];
  blocks: TableBlock[];
  walkIns: WalkIn[];
  selectedTableId?: string;
  onSelect?: (table: TableAvailability) => void;
  staffMode?: boolean;
};

export function FloorMap({ hall, date, time, partySize, bookings, blocks, walkIns, selectedTableId, onSelect, staffMode = false }: FloorMapProps) {
  const tables = getTableAvailability(hall, date, time, partySize, bookings, blocks, walkIns);
  const hallName = halls.find((item) => item.id === hall)?.name ?? "Зал";

  return (
    <div className="rounded-2xl border border-line bg-[#f4ecdf] p-3 shadow-panel">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-gold">Карта зала</p>
          <h3 className="font-display text-2xl font-bold text-forest">{hallName}</h3>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <Legend tone="free" label={staffMode ? "Free" : "Available"} />
          <Legend tone="recommended" label="Recommended" />
          <Legend tone="busy" label={staffMode ? "Occupied" : "Unavailable"} />
        </div>
      </div>
      <div className="relative overflow-hidden rounded-xl border border-[#d8cbb8] bg-[#fbf6ed]">
        <svg className="block h-auto w-full" viewBox="0 0 100 100" role="img" aria-label={`Интерактивная карта: ${hallName}`}>
          <defs>
            <pattern id="reserved-stripes" patternUnits="userSpaceOnUse" width="4" height="4" patternTransform="rotate(45)">
              <rect width="4" height="4" fill="#eadfce" />
              <rect width="1.3" height="4" fill="#d9bfae" opacity="0.55" />
            </pattern>
            <filter id="table-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="1" stdDeviation="0.8" floodColor="#1d241f" floodOpacity="0.13" />
            </filter>
          </defs>
          <path d="M6 9h88v78H62l-4 6H42l-4-6H6Z" fill="none" stroke="#cfc1ad" strokeWidth="1.4" />
          <path d="M7 73h88M31 9v78M94 9v30H82v-30M7 87h31M62 87h32" fill="none" stroke="#d9cbb8" strokeWidth="1" />
          <text x="50" y="12" textAnchor="middle" fontSize="3.2" fill="#7b7063" fontWeight="800">{hallName}</text>
          <text x="50" y="94" textAnchor="middle" fontSize="3.2" fill="#7b7063" fontWeight="700">Entrance</text>
          <Plant x={21} y={48} />
          <Plant x={73} y={47} />
          <Plant x={87} y={25} />
          <Plant x={90} y={82} />
          {tables.map((item) => (
            <TableNode
              key={item.table.id}
              item={item}
              selected={selectedTableId === item.table.id}
              onSelect={onSelect}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

function TableNode({
  item,
  selected,
  onSelect
}: {
  item: TableAvailability;
  selected: boolean;
  onSelect?: (table: TableAvailability) => void;
}) {
  const { table } = item;
  const unavailable = !item.available;
  const cx = table.x + table.width / 2;
  const cy = table.y + table.height / 2;
  const marker = selected ? "✓" : item.recommended ? "★" : unavailable ? "!" : "▣";
  const fill = selected ? "#123D2D" : unavailable ? "url(#reserved-stripes)" : item.recommended ? "#fff1bf" : "#dfeadd";
  const stroke = selected ? "#C59A3A" : unavailable ? "#c7b9a7" : item.recommended ? "#C59A3A" : "#94b79b";
  const textFill = selected ? "#fffaf2" : unavailable ? "#766c61" : "#123D2D";

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Стол ${table.number}: ${item.reason}`}
      onClick={() => onSelect?.(item)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect?.(item);
        }
      }}
      className={clsx("cursor-pointer outline-none transition-opacity hover:opacity-90", unavailable && "opacity-80")}
    >
      <ChairMarks table={table} />
      {item.recommended && !selected ? <circle cx={cx} cy={cy} r={Math.max(table.width, table.height) / 2 + 1.9} fill="none" stroke="#C59A3A" strokeWidth="0.55" strokeDasharray="1.2 1.2" /> : null}
      {table.shape === "round" ? (
        <circle cx={cx} cy={cy} r={Math.min(table.width, table.height) / 2} fill={fill} stroke={stroke} strokeWidth={selected ? 0.95 : 0.55} filter="url(#table-shadow)" />
      ) : (
        <rect
          x={table.x}
          y={table.y}
          width={table.width}
          height={table.height}
          rx={table.shape === "rectangle" ? 1.7 : 1.2}
          transform={table.rotation ? `rotate(${table.rotation} ${cx} ${cy})` : undefined}
          fill={fill}
          stroke={stroke}
          strokeWidth={selected ? 0.95 : 0.55}
          filter="url(#table-shadow)"
        />
      )}
      <text x={cx} y={cy + 0.9} textAnchor="middle" fontSize="2.7" fontWeight="900" fill={textFill} pointerEvents="none">
        {table.number}
      </text>
      <g transform={`translate(${table.x + table.width - 0.4} ${table.y + 0.2})`} pointerEvents="none">
        <circle r="1.45" fill="#fffaf2" stroke="#d9cbb8" strokeWidth="0.3" />
        <text y="0.72" textAnchor="middle" fontSize="1.8" fontWeight="900" fill={selected ? "#123D2D" : unavailable ? "#8a6f61" : "#123D2D"}>
          {marker}
        </text>
      </g>
      {table.maxCapacity > 2 ? (
        <text x={cx} y={table.y + table.height + 3.4} textAnchor="middle" fontSize="2" fontWeight="800" fill="#746a5f" pointerEvents="none">
          ♙ {table.maxCapacity}
        </text>
      ) : null}
    </g>
  );
}

function ChairMarks({ table }: { table: Table }) {
  const cx = table.x + table.width / 2;
  const cy = table.y + table.height / 2;
  const rx = table.width / 2 + 1.3;
  const ry = table.height / 2 + 1.3;
  const count = Math.min(table.maxCapacity, 6);
  return (
    <g fill="#d6c9b8" opacity="0.95" pointerEvents="none">
      {Array.from({ length: count }, (_, index) => {
        const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
        return <circle key={index} cx={cx + Math.cos(angle) * rx} cy={cy + Math.sin(angle) * ry} r="0.8" />;
      })}
    </g>
  );
}

function Legend({ tone, label }: { tone: "free" | "recommended" | "busy"; label: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      <span
        className={clsx(
          "h-3 w-3 rounded-sm border",
          tone === "free" && "border-[#9bb99f] bg-mint",
          tone === "recommended" && "border-gold bg-[#fff1bf]",
          tone === "busy" && "border-[#cbbfb0] bg-[#e3dacd] table-pattern"
        )}
      />
      {label}
    </span>
  );
}

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="#9CAF88" opacity="0.75">
      <ellipse rx="1.2" ry="4" transform="rotate(0)" />
      <ellipse rx="1.2" ry="4" transform="rotate(55)" />
      <ellipse rx="1.2" ry="4" transform="rotate(110)" />
    </g>
  );
}
