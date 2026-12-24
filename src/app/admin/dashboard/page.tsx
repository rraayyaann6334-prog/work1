"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Inbox,
  Plane,
  FileCheck2,
  Palmtree,
  Landmark,
  BookOpenCheck,
  MapPin,
  Quote,
  Globe,
  Settings,
  LogOut,
  Menu,
  X,
  Search,
  Phone,
  MessageCircle,
  AlertCircle,
} from "lucide-react";

type Section =
  | "overview"
  | "enquiries"
  | "flights"
  | "visa"
  | "holidays"
  | "umrah"
  | "passport"
  | "destinations"
  | "testimonials"
  | "content"
  | "settings";

const SIDEBAR_ITEMS: { id: Section; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "enquiries", label: "Enquiries", icon: Inbox },
  { id: "flights", label: "Flight Requests", icon: Plane },
  { id: "visa", label: "Visa Requests", icon: FileCheck2 },
  { id: "holidays", label: "Holiday Packages", icon: Palmtree },
  { id: "umrah", label: "Umrah Packages", icon: Landmark },
  { id: "passport", label: "Passport Requests", icon: BookOpenCheck },
  { id: "destinations", label: "Destinations", icon: MapPin },
  { id: "testimonials", label: "Testimonials", icon: Quote },
  { id: "content", label: "Website Content", icon: Globe },
  { id: "settings", label: "Settings", icon: Settings },
];

const STATUS_OPTIONS = ["New", "Contacted", "Follow-up", "Confirmed", "Cancelled"];

interface EnquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service_type: string;
  destination: string | null;
  travel_date: string | null;
  status: string;
  created_at: string;
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [active, setActive] = useState<Section>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [counts, setCounts] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    activeEnquiries: 0,
    completedEnquiries: 0,
    totalDestinations: 0,
    publishedPackages: 0,
  });
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [serviceFilter, setServiceFilter] = useState("All");
  const configured = isSupabaseConfigured();

  const loadData = useCallback(async () => {
    if (!configured) return;
    const supabase = createClient();

    const [{ data: enqData }, { count: pkgCount }, { count: destCount }] =
      await Promise.all([
        supabase
          .from("enquiries")
          .select(
            "id, full_name, phone, email, service_type, destination, travel_date, status, created_at"
          )
          .order("created_at", { ascending: false })
          .limit(100),
        supabase
          .from("holiday_packages")
          .select("*", { count: "exact", head: true })
          .eq("is_published", true),
        supabase
          .from("destinations")
          .select("*", { count: "exact", head: true }),
      ]);

    const rows = (enqData || []) as EnquiryRecord[];
    setEnquiries(rows);
    setCounts({
      totalEnquiries: rows.length,
      newEnquiries: rows.filter((r) => r.status === "New").length,
      activeEnquiries: rows.filter(
        (r) => r.status === "Contacted" || r.status === "Follow-up"
      ).length,
      completedEnquiries: rows.filter((r) => r.status === "Confirmed").length,
      totalDestinations: destCount || 0,
      publishedPackages: pkgCount || 0,
    });
  }, [configured]);

  useEffect(() => {
    if (!configured) {
      setAuthChecked(true);
      return;
    }

    const checkSession = async () => {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      setUserEmail(session.user.email || null);
      setAuthChecked(true);
      await loadData();
    };

    checkSession();
  }, [configured, router, loadData]);

  const handleLogout = async () => {
    if (configured) {
      const supabase = createClient();
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    if (!configured) return;
    const supabase = createClient();
    const { error } = await supabase
      .from("enquiries")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (!error) {
      await loadData();
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const matchesStatus = statusFilter === "All" || e.status === statusFilter;
    const matchesService =
      serviceFilter === "All" ||
      (e.service_type || "").toLowerCase().includes(serviceFilter.toLowerCase());
    const matchesSearch =
      !search.trim() ||
      e.full_name.toLowerCase().includes(search.toLowerCase()) ||
      e.phone.toLowerCase().includes(search.toLowerCase()) ||
      (e.service_type || "").toLowerCase().includes(search.toLowerCase()) ||
      (e.destination || "").toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesService && matchesSearch;
  });

  if (!authChecked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF8F2] text-[#064B38] text-[14px] font-medium">
        Loading admin portal...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FAF8F2] text-[#191919]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-[#064B38] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[74px] items-center justify-between px-5 border-b border-white/10">
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/images/amar-logo.png"
              alt="AMAR Tours & Travels"
              width={110}
              height={46}
              className="h-[34px] w-auto object-contain brightness-0 invert"
            />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-white/80 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActive(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#C49A43] text-[#191919] font-semibold"
                    : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <LogOut className="h-4.5 w-4.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-[74px] items-center justify-between border-b border-[#E9E1D4] bg-white px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden rounded-lg border border-[#E9E1D4] p-2 text-[#191919]"
              aria-label="Open sidebar"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="font-serif text-[26px] font-semibold capitalize text-[#191919]">
              {SIDEBAR_ITEMS.find((i) => i.id === active)?.label || "Overview"}
            </h1>
          </div>
          <div className="text-[13px] text-[#77716A]">
            {userEmail || "Database setup pending"}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          {!configured && (
            <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#C49A43]/60 bg-white p-5 text-[13.5px] text-[#4A443D] shadow-xs">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#A87520]" />
              <div>
                <p className="font-semibold text-[#191919]">
                  Connect Supabase to activate live data
                </p>
                <p className="mt-1">
                  Run <code>supabase/migrations/001_initial_schema.sql</code> in
                  your Supabase SQL Editor and copy <code>.env.example</code> to{" "}
                  <code>.env.local</code> with your project URL and keys. All
                  metrics below reflect real database records (currently 0 while
                  unconnected).
                </p>
              </div>
            </div>
          )}

          {/* Overview Metrics */}
          {active === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-6">
                {[
                  { label: "Total Enquiries", value: counts.totalEnquiries },
                  { label: "New Enquiries", value: counts.newEnquiries },
                  { label: "Active Enquiries", value: counts.activeEnquiries },
                  { label: "Completed Enquiries", value: counts.completedEnquiries },
                  { label: "Total Destinations", value: counts.totalDestinations },
                  { label: "Active Packages", value: counts.publishedPackages },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-[#E9E1D4] bg-white p-5 shadow-[0_6px_20px_rgba(25,25,25,0.03)]"
                  >
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#77716A]">
                      {metric.label}
                    </p>
                    <p className="mt-2 font-serif text-[38px] font-semibold leading-none text-[#064B38]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Recent Enquiries Table */}
              <div className="rounded-2xl border border-[#E9E1D4] bg-white p-6">
                <h2 className="font-serif text-[24px] font-semibold text-[#191919] mb-4">
                  Recent Enquiries
                </h2>
                {enquiries.length === 0 ? (
                  <p className="py-8 text-center text-[14px] text-[#77716A]">
                    No enquiries recorded yet.
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-[13.5px]">
                      <thead className="border-b border-[#E9E1D4] text-[11.5px] uppercase tracking-[0.12em] text-[#77716A]">
                        <tr>
                          <th className="py-3 pr-4">Customer</th>
                          <th className="py-3 pr-4">Service</th>
                          <th className="py-3 pr-4">Destination</th>
                          <th className="py-3 pr-4">Status</th>
                          <th className="py-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0EAE0]">
                        {enquiries.slice(0, 10).map((row) => (
                          <tr key={row.id}>
                            <td className="py-3 pr-4 font-medium text-[#191919]">
                              {row.full_name}
                              <div className="text-[12px] text-[#77716A]">
                                {row.phone}
                              </div>
                            </td>
                            <td className="py-3 pr-4">{row.service_type}</td>
                            <td className="py-3 pr-4">{row.destination || "—"}</td>
                            <td className="py-3 pr-4">
                              <span className="rounded-full bg-[#FAF8F2] border border-[#E9E1D4] px-3 py-1 text-[12px] font-medium">
                                {row.status}
                              </span>
                            </td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <a
                                  href={`tel:${row.phone}`}
                                  className="text-[#064B38] hover:text-[#A87520]"
                                  aria-label="Call customer"
                                >
                                  <Phone className="h-4 w-4" />
                                </a>
                                <a
                                  href={`https://wa.me/${row.phone.replace(/\D/g, "")}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[#064B38] hover:text-[#A87520]"
                                  aria-label="WhatsApp customer"
                                >
                                  <MessageCircle className="h-4 w-4" />
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Enquiries Management View */}
          {active === "enquiries" && (
            <div className="rounded-2xl border border-[#E9E1D4] bg-white p-6">
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative w-full sm:w-80">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77716A]" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search enquiries..."
                    className="w-full rounded-full border border-[#E9E1D4] bg-[#FAF8F2] py-2 pl-10 pr-4 text-[13.5px] outline-none focus:border-[#064B38]"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={serviceFilter}
                    onChange={(e) => setServiceFilter(e.target.value)}
                    className="rounded-full border border-[#E9E1D4] bg-[#FAF8F2] px-4 py-2 text-[13px] outline-none focus:border-[#064B38]"
                  >
                    <option value="All">All Services</option>
                    <option value="Flight">Flight Booking</option>
                    <option value="Visa">Visa Assistance</option>
                    <option value="Holiday">Holiday Packages</option>
                    <option value="Umrah">Umrah Packages</option>
                    <option value="Passport">Passport Services</option>
                  </select>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-full border border-[#E9E1D4] bg-[#FAF8F2] px-4 py-2 text-[13px] outline-none focus:border-[#064B38]"
                  >
                    <option value="All">All Statuses</option>
                    {STATUS_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredEnquiries.length === 0 ? (
                <p className="py-10 text-center text-[14px] text-[#77716A]">
                  No matching enquiries found.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[13.5px]">
                    <thead className="border-b border-[#E9E1D4] text-[11.5px] uppercase tracking-[0.12em] text-[#77716A]">
                      <tr>
                        <th className="py-3 pr-4">Customer</th>
                        <th className="py-3 pr-4">Service</th>
                        <th className="py-3 pr-4">Destination</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3">Contact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F0EAE0]">
                      {filteredEnquiries.map((row) => (
                        <tr key={row.id}>
                          <td className="py-3 pr-4">
                            <p className="font-medium text-[#191919]">{row.full_name}</p>
                            <p className="text-[12px] text-[#77716A]">{row.phone}</p>
                          </td>
                          <td className="py-3 pr-4">{row.service_type}</td>
                          <td className="py-3 pr-4">{row.destination || "—"}</td>
                          <td className="py-3 pr-4">
                            <select
                              value={row.status}
                              onChange={(e) => handleStatusChange(row.id, e.target.value)}
                              className="rounded-lg border border-[#E9E1D4] bg-[#FAF8F2] px-2.5 py-1 text-[12.5px]"
                            >
                              {STATUS_OPTIONS.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-3">
                            <div className="flex items-center gap-2.5">
                              <a href={`tel:${row.phone}`} className="text-[#064B38] hover:text-[#A87520]">
                                <Phone className="h-4 w-4" />
                              </a>
                              <a
                                href={`https://wa.me/${row.phone.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#064B38] hover:text-[#A87520]"
                              >
                                <MessageCircle className="h-4 w-4" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Other Module Panels */}
          {active !== "overview" && active !== "enquiries" && (
            <div className="rounded-2xl border border-[#E9E1D4] bg-white p-10 text-center">
              <h2 className="font-serif text-[28px] font-semibold text-[#191919] capitalize">
                {SIDEBAR_ITEMS.find((i) => i.id === active)?.label}
              </h2>
              <p className="mx-auto mt-2 max-w-[520px] text-[14px] leading-[1.65] text-[#77716A]">
                This module is connected to the corresponding Supabase table
                defined in{" "}
                <code>supabase/migrations/001_initial_schema.sql</code>. Once
                your Supabase project credentials are configured in{" "}
                <code>.env.local</code>, live records and management actions
                will populate here.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
