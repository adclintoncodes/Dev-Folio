"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Car,
  ChevronDown,
  CircleDot,
  Clock,
  Home,
  Info,
  Lightbulb,
  Menu,
  Plus,
  Settings,
  ShoppingBag,
  ShoppingBasket,
  ShoppingCart,
  Star,
  TrendingUp,
  Utensils,
  Wallet,
  X,
} from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { PiggyBank } from "@/components/expense/PiggyBank";

type IconKey = "coffee" | "target" | "bag" | "shop" | "car" | "other";

type Tx = {
  id: number;
  description: string;
  amount: number;
  categoryId: number;
  date: string;
  icon: IconKey;
};

type Slice = {
  id: number;
  name: string;
  color: string;
  amount: number;
  pct: number;
};

const CATEGORIES: Slice[] = [
  { id: 1, name: "Food & Dining", color: "#801E2F", amount: 163.9, pct: 38.3 },
  { id: 2, name: "Shopping", color: "#DE798A", amount: 120, pct: 28 },
  { id: 3, name: "Groceries", color: "#FCB27A", amount: 72.5, pct: 17 },
  { id: 4, name: "Transportation", color: "#B29DD5", amount: 39, pct: 9.1 },
  { id: 5, name: "Other", color: "#99C5FB", amount: 32.1, pct: 7.5 },
];

const BASE_TOTAL = 428.5;
const BASE_COUNT = 18;
const BASE_AVG = 23.8;

/** Clockwise from 12 o'clock, matching the mockup ring. */
const DONUT_ORDER = [1, 2, 3, 4, 5];

const INITIAL: Tx[] = [
  {
    id: 1,
    description: "Starbucks",
    amount: 6.5,
    categoryId: 1,
    date: "Nov 23, 2026",
    icon: "coffee",
  },
  {
    id: 2,
    description: "Target",
    amount: 45.2,
    categoryId: 2,
    date: "Nov 22, 2026",
    icon: "target",
  },
  {
    id: 3,
    description: "Trader Joe's",
    amount: 32.17,
    categoryId: 3,
    date: "Nov 20, 2026",
    icon: "bag",
  },
  {
    id: 4,
    description: "Uber",
    amount: 18.9,
    categoryId: 4,
    date: "Nov 19, 2026",
    icon: "car",
  },
];

const ICON_FOR_CATEGORY: Record<number, IconKey> = {
  1: "coffee",
  2: "shop",
  3: "bag",
  4: "car",
  5: "other",
};

const NAV = [
  { label: "Home", icon: Home, active: true },
  { label: "Analytics", icon: BarChart3, active: false },
  { label: "Settings", icon: Settings, active: false },
  { label: "About", icon: Info, active: false },
];

const FIELD =
  "h-11 w-full rounded-xl border border-[#E4DFE6] bg-white px-3 text-sm text-[#1A1520] outline-none transition placeholder:text-[#B0AAB2] focus:border-[#701A23]/35 focus:ring-2 focus:ring-[#701A23]/12";

const CARD =
  "rounded-2xl bg-white shadow-[0_1px_2px_rgba(70,20,30,0.04),0_12px_28px_-16px_rgba(70,20,30,0.28)]";

function money(n: number) {
  return n.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function formatInputDate(iso: string) {
  const [year, month, day] = iso.split("-");
  if (!year || !month || !day) return iso;
  return `${month}/${day}/${year}`;
}

function formatTxDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function TxGlyph({ icon }: { icon: IconKey }) {
  if (icon === "coffee") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path d="M7 12.2h14.2v2H7z" fill="#F4E4D0" />
        <path d="M7.2 14h13.8v7.2a6.6 6.6 0 0 1-13.2.3V14z" fill="#C47B3A" />
        <path d="M7.2 17.2h13.8v3.5H7.2z" fill="#C4374A" />
        <path
          d="M21 15.4h2.7a3.2 3.2 0 0 1 0 6.4H21"
          fill="none"
          stroke="#C47B3A"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (icon === "target") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <circle cx="16" cy="16" r="11.5" fill="#E10600" />
        <circle cx="16" cy="16" r="7.2" fill="#fff" />
        <circle cx="16" cy="16" r="3.5" fill="#E10600" />
      </svg>
    );
  }
  if (icon === "bag" || icon === "shop") {
    const fill = icon === "shop" ? "#DE798A" : "#F2A30A";
    const stroke = icon === "shop" ? "#C45B70" : "#C98408";
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path
          d="M12.2 13.2V10.8a3.8 3.8 0 0 1 7.6 0v2.4"
          fill="none"
          stroke={stroke}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M8.4 13.2h15.2l-1.5 13a2 2 0 0 1-2 1.8H11.9a2 2 0 0 1-2-1.8l-1.5-13z"
          fill={fill}
        />
      </svg>
    );
  }
  if (icon === "car") {
    return (
      <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
        <path
          d="M6.2 19.2 8.8 13.4A2 2 0 0 1 10.6 12h8.6a2 2 0 0 1 1.85 1.25l2.85 6H6.2z"
          fill="#222"
        />
        <rect x="4.2" y="18.2" width="23.6" height="5.4" rx="2" fill="#222" />
        <circle cx="10" cy="23.2" r="2.25" fill="#222" />
        <circle cx="22" cy="23.2" r="2.25" fill="#222" />
        <circle cx="10" cy="23.2" r="0.9" fill="#fff" />
        <circle cx="22" cy="23.2" r="0.9" fill="#fff" />
        <path d="M11.2 13.6h6.4l1.5 4.2H9.4l1.8-4.2z" fill="#D7DEE8" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden>
      <rect x="8" y="6" width="16" height="20" rx="3" fill="#99C5FB" />
      <path d="M11.5 12h9M11.5 16h9M11.5 20h6" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function CategoryMark({ id }: { id: number }) {
  const className =
    "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2C2730]";
  if (id === 1) return <Utensils className={className} strokeWidth={2} />;
  if (id === 2) return <ShoppingBag className={className} strokeWidth={2} />;
  if (id === 3) return <ShoppingBasket className={className} strokeWidth={2} />;
  if (id === 4) return <Car className={className} strokeWidth={2} />;
  return <CircleDot className={className} strokeWidth={2} />;
}

export default function ExpenseTrackerDemo() {
  const [added, setAdded] = useState<Tx[]>([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [categoryId, setCategoryId] = useState(1);
  const [date, setDate] = useState("2026-11-23");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const txs = useMemo(() => [...added, ...INITIAL], [added]);

  const slices = useMemo(() => {
    if (added.length === 0) return CATEGORIES;
    const extra: Record<number, number> = {};
    for (const tx of added) {
      extra[tx.categoryId] = (extra[tx.categoryId] ?? 0) + tx.amount;
    }
    const next = CATEGORIES.map((slice) => ({
      ...slice,
      amount: Math.round((slice.amount + (extra[slice.id] ?? 0)) * 100) / 100,
    }));
    const sum = next.reduce((total, slice) => total + slice.amount, 0);
    return next.map((slice) => ({
      ...slice,
      pct: sum ? (slice.amount / sum) * 100 : 0,
    }));
  }, [added]);

  const chartData = useMemo(
    () =>
      DONUT_ORDER.map((id) => {
        const slice = slices.find((item) => item.id === id)!;
        return { name: slice.name, value: slice.amount, color: slice.color };
      }),
    [slices],
  );

  const addedSum = added.reduce((total, tx) => total + tx.amount, 0);
  const totalSpent = BASE_TOTAL + addedSum;
  const txCount = BASE_COUNT + added.length;
  const avg = added.length === 0 ? BASE_AVG : totalSpent / txCount;
  const visibleTxs = showAll ? txs : txs.slice(0, 4);

  function onAdd(event: FormEvent) {
    event.preventDefault();
    const value = Math.round(Number(amount) * 100) / 100;
    if (!description.trim() || !Number.isFinite(value) || value <= 0) {
      setError("Add a description and an amount greater than zero.");
      return;
    }
    setAdded((current) => [
      {
        id: Date.now(),
        description: description.trim(),
        amount: value,
        categoryId,
        date: formatTxDate(date),
        icon: ICON_FOR_CATEGORY[categoryId] ?? "other",
      },
      ...current,
    ]);
    setDescription("");
    setAmount("");
    setError("");
    setShowAll(true);
  }

  const summary = [
    {
      label: "Total Spent",
      value: money(totalSpent),
      delta: "12% vs last month",
      up: false,
      icon: Wallet,
    },
    {
      label: "Transactions",
      value: String(txCount),
      delta: "2% vs last month",
      up: true,
      icon: ShoppingCart,
    },
    {
      label: "Avg. per Purchase",
      value: money(avg),
      delta: "8% vs last month",
      up: false,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="scheme-light min-h-[calc(100vh-41px)] bg-[#F8F6F7] text-[#1A1520]">
      {menuOpen ? (
        <button
          type="button"
          className="fixed inset-x-0 bottom-0 top-[41px] z-30 bg-[#1A1014]/45 lg:hidden"
          aria-label="Close menu backdrop"
          onClick={() => setMenuOpen(false)}
        />
      ) : null}

      <div className="flex min-h-[calc(100vh-41px)]">
        <aside
          id="expense-nav"
          className={`fixed bottom-0 top-[41px] z-40 flex w-[216px] shrink-0 flex-col bg-[#701A23] text-white transition-transform duration-200 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          } lg:sticky lg:bottom-auto lg:z-auto lg:h-[calc(100vh-41px)] lg:translate-x-0`}
        >
          <div className="relative flex h-full flex-col overflow-y-auto px-3.5 pb-7 pt-7">
            <button
              type="button"
              className="absolute right-3 top-6 rounded-lg p-1 text-white/80 hover:bg-white/10 lg:hidden"
              aria-label="Close navigation"
              onClick={() => setMenuOpen(false)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="px-2">
              <ShoppingCart className="h-8 w-8" strokeWidth={1.75} />
              <p className="mt-3 text-[22px] font-bold leading-[1.05] tracking-tight">
                Expense
                <br />
                Tracker
              </p>
            </div>

            <nav className="mt-10 space-y-1.5" aria-label="Expense tracker">
              {NAV.map(({ label, icon: Icon, active }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-[15px] font-medium transition ${
                    active ? "bg-[#84303C] text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={1.75} />
                  {label}
                </button>
              ))}
            </nav>

            <div className="mt-auto px-2 pt-8">
              <div className="mb-4 h-px bg-white/25" />
              <p className="text-[13px] italic leading-relaxed text-white/75">
                Track smart.
                <br />
                Spend better.{" "}
                <ArrowUpRight className="inline h-3.5 w-3.5 -translate-y-px" strokeWidth={2.25} aria-hidden />
              </p>
            </div>
          </div>
        </aside>

        <main className="flex min-w-0 flex-1 flex-col gap-5 px-4 py-6 sm:px-6 lg:gap-6 lg:px-10 lg:py-8">
          <header className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <button
                type="button"
                className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#701A23] shadow-[0_8px_20px_-14px_rgba(80,20,30,0.8)] lg:hidden"
                aria-label="Open navigation"
                aria-expanded={menuOpen}
                aria-controls="expense-nav"
                onClick={() => setMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-[32px] font-bold leading-[1.05] tracking-[-0.03em] text-[#141218] sm:text-[40px]">
                  Hello, Clinton!
                </h1>
                <p className="mt-1.5 text-[15px] text-[#6B6570]">
                  Here&apos;s your spending overview this month.
                </p>
              </div>
            </div>
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#701A23] text-[17px] font-semibold text-white sm:h-12 sm:w-12">
              C
            </div>
          </header>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
            {summary.map(({ label, value, delta, up, icon: Icon }) => (
              <article key={label} className={`${CARD} flex items-center gap-4 px-5 py-5`}>
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F4E4E8] text-[#701A23]">
                  <Icon className="h-6 w-6" strokeWidth={1.85} />
                </div>
                <div className="min-w-0">
                  <p className="text-[13px] font-medium text-[#8A8490]">{label}</p>
                  <p className="mt-1 text-[26px] font-bold leading-none tracking-tight text-[#141218] tabular-nums sm:text-[28px]">
                    {value}
                  </p>
                  <p
                    className={`mt-2 flex items-center gap-1 text-[12.5px] font-semibold ${
                      up ? "text-[#6A7088]" : "text-[#1B9A58]"
                    }`}
                  >
                    <span aria-hidden>{up ? "↑" : "↓"}</span>
                    {delta}
                  </p>
                </div>
              </article>
            ))}
          </section>

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1.28fr)_minmax(280px,1fr)] lg:gap-5">
            <section className={`${CARD} flex flex-col p-5 sm:p-6`}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-[18px] w-[18px] text-[#701A23]" strokeWidth={2.1} />
                  <h2 className="text-lg font-bold tracking-tight">Spending Breakdown</h2>
                </div>
                <div className="relative shrink-0">
                  <select
                    aria-label="Spending period"
                    defaultValue="This Month"
                    className="h-9 appearance-none rounded-full border border-[#E6E1E8] bg-white py-1 pl-3.5 pr-8 text-xs font-medium text-[#5C5662] outline-none focus:border-[#701A23]/30"
                  >
                    <option>This Month</option>
                    <option>Last Month</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#6B6570]" />
                </div>
              </div>

              <div className="flex flex-1 flex-col items-center gap-6 sm:flex-row sm:items-center sm:justify-center lg:gap-8">
                <div
                  className="relative h-[228px] w-[228px] shrink-0"
                  role="img"
                  aria-label={`Donut chart of spending totaling ${money(totalSpent)}`}
                >
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={64}
                        outerRadius={106}
                        startAngle={100}
                        endAngle={-260}
                        paddingAngle={2}
                        cornerRadius={2}
                        stroke="#ffffff"
                        strokeWidth={2}
                        animationDuration={600}
                      >
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-[22px] font-bold leading-none tracking-tight text-[#141218] tabular-nums">
                      {money(totalSpent)}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#9A949E]">Total Spent</p>
                  </div>
                </div>

                <ul className="flex w-full max-w-md flex-1 flex-col justify-center gap-3.5 sm:gap-4">
                  {slices.map((slice) => (
                    <li
                      key={slice.id}
                      className="grid grid-cols-[10px_minmax(0,1fr)_3.25rem_4.75rem] items-center gap-x-3 text-sm"
                    >
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: slice.color }} />
                      <span className="font-medium text-[#3C3742]">{slice.name}</span>
                      <span className="text-right text-[#9A949E] tabular-nums">
                        {slice.pct.toFixed(1)}%
                      </span>
                      <span className="text-right font-semibold tabular-nums text-[#1A1520]">
                        {money(slice.amount)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <form onSubmit={onAdd} className={`${CARD} flex flex-col p-5 sm:p-6`}>
              <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#701A23] text-white">
                  <Plus className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <h2 className="text-lg font-bold tracking-tight">Add Expense</h2>
              </div>

              <div className="flex flex-1 flex-col">
                <label className="block text-[12.5px] font-medium text-[#8A8490]">
                  Description
                  <input
                    value={description}
                    onChange={(event) => {
                      setDescription(event.target.value);
                      setError("");
                    }}
                    placeholder="e.g. Starbucks, Amazon..."
                    className={`${FIELD} mt-1.5`}
                    maxLength={80}
                  />
                </label>

                <div className="mt-3 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                  <label className="block min-w-0 text-[12.5px] font-medium text-[#8A8490]">
                    Amount ($)
                    <input
                      value={amount}
                      onChange={(event) => {
                        setAmount(event.target.value);
                        setError("");
                      }}
                      type="number"
                      min="0.01"
                      step="0.01"
                      inputMode="decimal"
                      placeholder="0.00"
                      className={`${FIELD} mt-1.5 appearance-none`}
                    />
                  </label>
                  <label className="block min-w-0 text-[12.5px] font-medium text-[#8A8490]">
                    Category
                    <span className="relative mt-1.5 block">
                      <CategoryMark id={categoryId} />
                      <select
                        value={categoryId}
                        onChange={(event) => setCategoryId(Number(event.target.value))}
                        className="h-11 w-full appearance-none rounded-xl border border-[#E4DFE6] bg-white pl-9 pr-8 text-sm text-[#1A1520] outline-none focus:border-[#701A23]/35 focus:ring-2 focus:ring-[#701A23]/12"
                      >
                        {CATEGORIES.map((category) => (
                          <option key={category.id} value={category.id}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B6570]" />
                    </span>
                  </label>
                </div>

                <label className="mt-3 block text-[12.5px] font-medium text-[#8A8490]">
                  Date
                  <span className="relative mt-1.5 block w-full max-w-[240px]">
                    <span className="flex h-11 items-center justify-between rounded-xl border border-[#E4DFE6] bg-white px-3 text-sm text-[#1A1520]">
                      <span>{formatInputDate(date)}</span>
                      <CalendarDays className="h-4 w-4 text-[#6B6570]" strokeWidth={1.75} />
                    </span>
                    <input
                      type="date"
                      value={date}
                      onChange={(event) => setDate(event.target.value)}
                      className="absolute inset-0 cursor-pointer opacity-0"
                      aria-label="Date"
                      required
                    />
                  </span>
                </label>

                {error ? (
                  <p className="mt-2 text-xs font-medium text-[#9A2340]" role="alert">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  className="mt-4 h-11 w-full rounded-lg bg-[#701A23] text-sm font-semibold text-white transition hover:bg-[#5c1520] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701A23] active:scale-[0.99] lg:mt-auto"
                >
                  Add Expense
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1.28fr)_minmax(280px,1fr)] lg:gap-5">
            <section className={`${CARD} p-5 sm:p-6`}>
              <div className="mb-1 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Clock className="h-[18px] w-[18px] text-[#701A23]" strokeWidth={1.85} />
                  <h2 className="text-lg font-bold tracking-tight">Recent Transactions</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAll((open) => !open)}
                  className="text-sm font-semibold text-[#9A2340] hover:text-[#701A23]"
                >
                  {showAll && txs.length > 4 ? "Show less" : "View All →"}
                </button>
              </div>
              <ul className="divide-y divide-[#F1ECEE]">
                {visibleTxs.map((tx) => {
                  const category = CATEGORIES.find((item) => item.id === tx.categoryId)!;
                  return (
                    <li key={tx.id} className="flex items-center gap-3 py-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3F1F3]">
                        <TxGlyph icon={tx.icon} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-[#1A1520]">{tx.description}</p>
                        <p className="text-xs text-[#9A949E]">{category.name}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold tabular-nums text-[#9A2340]">-{money(tx.amount)}</p>
                        <p className="text-xs text-[#9A949E]">{tx.date}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>

            <section className={`${CARD} flex flex-col p-5 sm:p-6`}>
              <div className="mb-4 flex items-center gap-2">
                <Lightbulb className="h-[18px] w-[18px] fill-[#FDE68A] text-[#E7A317]" strokeWidth={1.75} />
                <h2 className="text-lg font-bold tracking-tight">Insights</h2>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-[#E3F6EA] px-3.5 py-3 text-[13.5px] font-medium leading-snug text-[#178A4E]">
                <TrendingUp className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.25} />
                <p>You&apos;re spending 12% less this month compared to last month!</p>
              </div>
              <div className="mt-3 flex flex-1 items-center gap-2 rounded-2xl bg-[#FDF1F6] py-2 pl-4 pr-1 sm:gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-2">
                  <Star className="mt-0.5 h-4 w-4 shrink-0 fill-[#F5B400] text-[#F5B400]" strokeWidth={1.5} />
                  <p className="text-[13.5px] leading-snug text-[#4E4852]">
                    <span className="font-semibold text-[#2C2730]">Tip:</span> Try cooking at home more
                    often to save on food costs.
                  </p>
                </div>
                <PiggyBank className="w-[150px] shrink-0 sm:w-[188px]" />
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
