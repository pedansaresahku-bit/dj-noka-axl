import React, { useState, useMemo } from 'react';
import { MapPin, Flame, Eye, ChevronRight, Settings, ChevronLeft, Clock, Sparkles, Calendar } from 'lucide-react';
import { CalendarEvent } from '../types';
import { FadeIn } from './common/FadeIn';

interface EventCalendarSectionProps {
  events: CalendarEvent[];
  onSelectEvent: (event: CalendarEvent) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

const MONTH_NAMES = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'
];

const MONTH_SHORT = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEPT', 'OCT', 'NOV', 'DEC'
];

const DAY_NAMES = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
const DAY_NAMES_ID = ['MINGGU', 'SENIN', 'SELASA', 'RABU', 'KAMIS', 'JUMAT', 'SABTU'];
const MONTH_NAMES_ID = [
  'JANUARI', 'FEBRUARI', 'MARET', 'APRIL', 'MEI', 'JUNI',
  'JULI', 'AGUSTUS', 'SEPTEMBER', 'OKTOBER', 'NOVEMBER', 'DESEMBER'
];

// Helper to get exact current time in WIB (Western Indonesian Time / GMT+7)
const getWIBNow = () => {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 3600000 * 7);
};

export const EventCalendarSection: React.FC<EventCalendarSectionProps> = ({
  events,
  onSelectEvent,
  onOpenBooking,
  onOpenAdmin,
}) => {
  // Always anchor initial view to the CURRENT live date and month in WIB
  const wibNow = useMemo(() => getWIBNow(), []);
  const [activeYear, setActiveYear] = useState<number>(wibNow.getFullYear());
  const [activeMonth, setActiveMonth] = useState<number>(wibNow.getMonth()); // 0-indexed (10 = November)

  // Find if DJ NOKA AXL has an event scheduled today (in WIB)
  const todayDayNumber = wibNow.getDate();
  const todayEvent = useMemo(() => {
    return events.find((ev) => {
      if (ev.day !== todayDayNumber) return false;
      const dLower = (ev.dateStr || '').toLowerCase();
      const currentMName = MONTH_NAMES[wibNow.getMonth()].toLowerCase();
      const currentMShort = MONTH_SHORT[wibNow.getMonth()].toLowerCase();
      return dLower.includes(currentMName) || dLower.includes(currentMShort);
    }) || null;
  }, [events, todayDayNumber, wibNow]);

  // Days in selected month (e.g. 30 in Nov, 31 in Oct)
  const daysInMonth = new Date(activeYear, activeMonth + 1, 0).getDate();

  // Map events by day number specifically for the active month
  const eventsByDay: Record<number, CalendarEvent> = {};
  const currentMonthName = MONTH_NAMES[activeMonth].toLowerCase();
  const currentMonthShort = MONTH_SHORT[activeMonth].toLowerCase();
  const currentMonthNameId = MONTH_NAMES_ID[activeMonth].toLowerCase();

  events.forEach((ev) => {
    // Check if format is DD/MM/YYYY
    const ddmmyyyyMatch = ev.dateStr ? ev.dateStr.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/) : null;
    if (ddmmyyyyMatch) {
      const evDay = parseInt(ddmmyyyyMatch[1], 10);
      const evMonth = parseInt(ddmmyyyyMatch[2], 10) - 1; // 0-indexed month
      const evYear = parseInt(ddmmyyyyMatch[3], 10);
      if (evMonth === activeMonth && evYear === activeYear) {
        eventsByDay[evDay || ev.day] = ev;
      }
      return;
    }

    const dateLower = (ev.dateStr || '').toLowerCase();
    const hasAnyMonth =
      MONTH_NAMES.some((m) => dateLower.includes(m.toLowerCase())) ||
      MONTH_SHORT.some((m) => dateLower.includes(m.toLowerCase())) ||
      MONTH_NAMES_ID.some((m) => dateLower.includes(m.toLowerCase()));

    if (
      !hasAnyMonth ||
      dateLower.includes(currentMonthName) ||
      dateLower.includes(currentMonthShort) ||
      dateLower.includes(currentMonthNameId)
    ) {
      eventsByDay[ev.day] = ev;
    }
  });

  // Generate dynamic days array for active month
  const calendarDays = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNumber = i + 1;
    const dateObj = new Date(activeYear, activeMonth, dayNumber);
    const dayOfWeek = DAY_NAMES[dateObj.getDay()];
    const event = eventsByDay[dayNumber] || null;
    const isWeekend = dayOfWeek === 'FRI' || dayOfWeek === 'SAT' || dayOfWeek === 'SUN';
    const isInternational = event ? event.country !== 'Indonesia' : false;
    const isToday =
      activeYear === wibNow.getFullYear() &&
      activeMonth === wibNow.getMonth() &&
      dayNumber === wibNow.getDate();

    return {
      day: dayNumber,
      dayOfWeek,
      event,
      isWeekend,
      isInternational,
      isToday,
    };
  });

  const nextMonth = () => {
    if (activeMonth === 11) {
      setActiveMonth(0);
      setActiveYear((prev) => prev + 1);
    } else {
      setActiveMonth((prev) => prev + 1);
    }
  };

  const prevMonth = () => {
    if (activeMonth === 0) {
      setActiveMonth(11);
      setActiveYear((prev) => prev - 1);
    } else {
      setActiveMonth((prev) => prev - 1);
    }
  };

  const resetToWIBCurrent = () => {
    const now = getWIBNow();
    setActiveYear(now.getFullYear());
    setActiveMonth(now.getMonth());
    setTimeout(() => {
      const el = document.getElementById('today-event-card');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 80);
  };

  return (
    <section id="calendar" className="relative w-full py-24 sm:py-32 bg-[#0A0A0E] px-4 sm:px-8 md:px-12 border-b border-white/5 content-visibility-auto">
      {/* Background radial atmosphere */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-volt/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <FadeIn delay={0}>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-volt/10 border border-volt/30 text-volt text-xs font-mono tracking-widest uppercase shadow-volt-sm">
                <Clock className="w-3.5 h-3.5 animate-pulse" />
                <span>EVENT TOUR</span>
              </div>

              {/* Real-time date badge showing current date and month */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-volt/15 border border-volt/40 text-volt text-xs font-mono font-bold tracking-wider uppercase shadow-volt-sm">
                <Calendar className="w-3.5 h-3.5" />
                <span>HARI INI: {DAY_NAMES_ID[wibNow.getDay()]}, {wibNow.getDate()} {MONTH_NAMES_ID[wibNow.getMonth()]} {wibNow.getFullYear()}</span>
              </div>

              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-volt text-[11px] font-mono tracking-wider uppercase transition-colors"
                title="Management Event Editor"
              >
                <Settings className="w-3 h-3" />
                <span>MANAGE GIGS</span>
              </button>
            </div>

            <h2 className="font-kanit font-black text-4xl sm:text-6xl md:text-7xl uppercase tracking-tighter text-white">
              <span className="chrome-heading">{MONTH_NAMES[activeMonth]} {activeYear} TOUR</span>
            </h2>
            <p className="text-xs sm:text-sm font-mono text-slate-400 mt-2 max-w-2xl">
              Jadwal otomatis tersinkronisasi dengan zona waktu Asia/Jakarta (WIB). Selalu menampilkan tanggal dan bulan aktif saat ini saat website dimuat. Klik tanggal mana pun untuk detail flyer dan peta lokasi.
            </p>
          </FadeIn>

          {/* Month Navigation Prev / Next Controls */}
          <FadeIn delay={0.1} className="w-full md:w-auto flex items-center justify-center md:justify-end gap-2 sm:gap-3 self-center md:self-end mt-2 md:mt-0">
            <button
              onClick={prevMonth}
              className="shrink-0 p-2.5 sm:p-3 rounded-full bg-white/5 hover:bg-volt hover:text-black border border-white/10 text-white transition-all active:scale-90"
              aria-label="Previous Month"
              title="Bulan Sebelumnya"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            <div className="flex-1 sm:flex-initial flex items-center justify-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-white/5 border border-white/10 max-w-[280px] sm:max-w-none text-center">
              <span className="font-kanit font-black text-xs sm:text-sm md:text-base text-white tracking-wider whitespace-nowrap">
                {MONTH_NAMES[activeMonth]} {activeYear}
              </span>
              <button
                onClick={resetToWIBCurrent}
                className="text-[9px] sm:text-[10px] font-mono px-2 py-0.5 rounded-full bg-volt/15 text-volt hover:bg-volt hover:text-black font-bold uppercase transition-all shrink-0"
                title="Kembali ke Tanggal & Bulan Saat Ini"
              >
                HARI INI
              </button>
            </div>

            <button
              onClick={nextMonth}
              className="shrink-0 p-2.5 sm:p-3 rounded-full bg-white/5 hover:bg-volt hover:text-black border border-white/10 text-white transition-all active:scale-90"
              aria-label="Next Month"
              title="Bulan Berikutnya"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </FadeIn>
        </div>

        {/* Live Spotlight Banner: Tanggal & Bulan Saat Ini */}
        <FadeIn delay={0.08} className="mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#14141E] via-[#0F0F17] to-[#0A0A0E] border-2 border-volt/40 p-4 sm:p-6 shadow-[0_0_35px_rgba(212,255,0,0.12)]">
            {/* Top decorative line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-volt via-cyan-400 to-volt" />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-start sm:items-center gap-4">
                {/* Visual Date Badge */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-volt text-black flex flex-col items-center justify-center font-kanit font-black shrink-0 shadow-volt-sm border-2 border-white/20">
                  <span className="text-[10px] sm:text-xs leading-none uppercase tracking-wider">{MONTH_SHORT[wibNow.getMonth()]}</span>
                  <span className="text-2xl sm:text-3xl leading-none mt-0.5">{wibNow.getDate() < 10 ? `0${wibNow.getDate()}` : wibNow.getDate()}</span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-volt/20 text-volt border border-volt/30 text-[10px] font-mono font-bold tracking-widest uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-volt animate-ping" />
                      STATUS TANGGAL HARI INI
                    </span>
                    <span className="text-xs font-mono text-slate-300 font-semibold">
                      {DAY_NAMES_ID[wibNow.getDay()]}, {wibNow.getDate()} {MONTH_NAMES_ID[wibNow.getMonth()]} {wibNow.getFullYear()} (WIB)
                    </span>
                  </div>

                  {todayEvent ? (
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-kanit font-black text-lg sm:text-xl text-volt uppercase tracking-tight">
                          TONIGHT LIVE: {todayEvent.clubName}
                        </span>
                        <span className="text-slate-500 hidden sm:inline">•</span>
                        <span className="font-kanit font-bold text-base sm:text-lg text-white">
                          {todayEvent.eventTitle}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400 mt-1">
                        <span className="flex items-center gap-1 text-slate-300">
                          <MapPin className="w-3.5 h-3.5 text-volt" />
                          {todayEvent.city} ({todayEvent.venueAddress || todayEvent.clubName})
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-volt font-bold">
                          <Clock className="w-3.5 h-3.5" />
                          {todayEvent.time}
                        </span>
                        <span>•</span>
                        <span className="px-2 py-0.5 rounded bg-volt/10 text-volt text-[10px] font-bold">
                          {todayEvent.ticketStatus}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="font-kanit font-bold text-base sm:text-lg text-white">
                        AVAILABLE FOR BOOKING // TIDAK ADA JADWAL SHOW HARI INI
                      </p>
                      <p className="text-xs font-mono text-slate-400 mt-0.5">
                        Tanggal ini terbuka untuk inquiry festival, club residency, atau event organizer. Hubungi management untuk booking.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
                {todayEvent ? (
                  <>
                    <button
                      onClick={() => onSelectEvent(todayEvent)}
                      className="px-5 py-2.5 rounded-xl bg-volt hover:bg-volt-hover text-black font-kanit font-black text-xs uppercase tracking-wider transition-all shadow-volt-sm flex items-center gap-2 active:scale-95"
                    >
                      <Eye className="w-4 h-4" />
                      <span>DETAIL EVENT HARI INI</span>
                    </button>
                    {todayEvent.googleMapsUrl && (
                      <a
                        href={todayEvent.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white border border-white/10 text-xs font-mono transition-colors"
                        title="Buka Peta Lokasi"
                      >
                        <MapPin className="w-4 h-4 text-volt" />
                      </a>
                    )}
                  </>
                ) : (
                  <button
                    onClick={onOpenBooking}
                    className="px-5 py-2.5 rounded-xl bg-volt hover:bg-volt-hover text-black font-kanit font-bold text-xs uppercase tracking-wider transition-all shadow-volt-sm active:scale-95"
                  >
                    REQUEST TANGGAL INI
                  </button>
                )}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Dynamic Days Grid Layout */}
        <FadeIn delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {calendarDays.map((item) => {
              const hasEvent = item.event !== null;

              if (hasEvent && item.event) {
                const ev = item.event;
                return (
                  <div key={item.day} id={item.isToday ? 'today-event-card' : undefined} className="h-full">
                    <div
                      onClick={() => onSelectEvent(ev)}
                      className={`group relative h-full min-h-[170px] sm:min-h-[190px] rounded-2xl bg-[#111118] hover:bg-[#161622] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-volt-sm hover:-translate-y-1 ${item.isToday
                        ? 'border-volt shadow-[0_0_25px_rgba(212,255,0,0.35)] ring-2 ring-volt bg-[#13131F]'
                        : 'border-volt/50 hover:border-volt'
                        }`}
                    >
                      {/* Top Glow bar */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-volt via-cyan-400 to-volt" />

                      {/* Header: Date Number, Month Tag & Today Indicator */}
                      <div className="flex items-start justify-between">
                        <div className="flex items-baseline gap-1.5">
                          <span className={`font-kanit font-black text-2xl sm:text-3xl transition-colors ${item.isToday ? 'text-volt' : 'text-white group-hover:text-volt'
                            }`}>
                            {item.day < 10 ? `0${item.day}` : item.day}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">
                            {MONTH_SHORT[activeMonth]}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          {item.isToday && (
                            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-volt text-black font-black uppercase tracking-wider flex items-center gap-0.5 shadow-volt-sm animate-pulse">
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>TODAY</span>
                            </span>
                          )}
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-bold tracking-wider ${item.isWeekend ? 'bg-volt/20 text-volt border border-volt/30' : 'bg-white/10 text-slate-300'
                            }`}>
                            {item.dayOfWeek}
                          </span>
                        </div>
                      </div>

                      {/* Middle: Club & City */}
                      <div className="my-2">
                        <div className="flex items-center gap-1 text-[10px] font-mono text-volt mb-1 uppercase tracking-wider line-clamp-1">
                          <Flame className="w-3 h-3 shrink-0" />
                          <span className="truncate">{ev.eventTitle}</span>
                        </div>
                        <h4 className="font-kanit font-black text-sm sm:text-base text-white uppercase tracking-tight group-hover:text-volt transition-colors line-clamp-1">
                          {ev.clubName}
                        </h4>
                        <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 mt-1">
                          <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                          <span className="truncate">{ev.city}</span>
                        </div>
                      </div>

                      {/* Bottom: Status & Quick Action */}
                      <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono">
                        <span className={`px-1.5 py-0.5 rounded uppercase font-bold ${ev.ticketStatus === 'SOLD OUT'
                          ? 'text-red-400 bg-red-500/10'
                          : ev.ticketStatus === 'FEW TICKETS'
                            ? 'text-amber-400 bg-amber-500/10'
                            : 'text-emerald-400 bg-emerald-500/10'
                          }`}>
                          {ev.ticketStatus}
                        </span>

                        <div className="flex items-center gap-1 text-volt group-hover:translate-x-0.5 transition-transform font-bold">
                          <span>DETAIL</span>
                          <Eye className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              // Open date / Available date
              return (
                <div key={item.day} id={item.isToday ? 'today-event-card' : undefined} className="h-full">
                  <div
                    onClick={onOpenBooking}
                    className={`group relative h-full min-h-[170px] sm:min-h-[190px] rounded-2xl bg-[#09090D] hover:bg-[#0E0E14] border transition-all duration-300 p-4 flex flex-col justify-between cursor-pointer ${item.isToday
                      ? 'border-volt shadow-[0_0_20px_rgba(212,255,0,0.25)] ring-2 ring-volt bg-[#13131F]'
                      : 'border-white/5 hover:border-white/20'
                      }`}
                  >
                    {/* Header: Date Number, Month & Day */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className={`font-kanit font-bold text-xl sm:text-2xl transition-colors ${item.isToday ? 'text-volt' : 'text-slate-600 group-hover:text-slate-300'
                          }`}>
                          {item.day < 10 ? `0${item.day}` : item.day}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase">
                          {MONTH_SHORT[activeMonth]}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {item.isToday && (
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-volt text-black font-black uppercase shadow-volt-sm animate-pulse">
                            TODAY
                          </span>
                        )}
                        <span className="text-[9px] font-mono text-slate-500 uppercase">
                          {item.dayOfWeek}
                        </span>
                      </div>
                    </div>

                    {/* Middle: Open date text */}
                    <div className="my-2">
                      <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">
                        AVAILABLE DATE
                      </span>
                      <span className="text-xs font-kanit text-slate-400 group-hover:text-volt transition-colors font-medium">
                        Open for Booking
                      </span>
                    </div>

                    {/* Bottom: Inquire Action */}
                    <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-slate-500 group-hover:text-white transition-colors">
                      <span>INQUIRE</span>
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform text-volt" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeIn>

        {/* Bottom Banner Note */}
        <FadeIn delay={0.2} className="mt-10 p-5 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono text-slate-300">
            <div className="w-2 h-2 rounded-full bg-volt animate-ping" />
            <span>Automated perpetual calendar synced with WIB (GMT+7). Confirmed gigs are highlighted; open dates are available for festival and club booking inquiries.</span>
          </div>

          <button
            onClick={onOpenBooking}
            className="px-6 py-2.5 rounded-full bg-volt hover:bg-volt-hover text-black font-kanit font-bold text-xs uppercase tracking-wider transition-all shrink-0 shadow-volt-sm"
          >
            REQUEST EVENT DATE
          </button>
        </FadeIn>
      </div>
    </section>
  );
};
