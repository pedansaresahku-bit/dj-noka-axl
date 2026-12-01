33// Cloudflare Pages Function - /api/events with D1 SQL

const DEFAULT_DECEMBER_EVENTS = [
  {
    id: "cal-dec-2",
    day: 2,
    dateStr: "Wednesday, 02 December 2026",
    clubName: "LIL TIGER PLUS X RONIJONI",
    eventTitle: "LIL TIGER PLUS X RONIJONI // PIK",
    city: "PIK, Jakarta",
    country: "Indonesia",
    venueAddress: "Lil Tiger Plus, Pantai Indah Kapuk, Jakarta Utara",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Lil Tiger Resident Crew","Ronijoni"],
    description: "December opening night in PIK as NOKA AXL joins forces with Ronijoni for a heavy breakbeat showcase.",
    googleMapsUrl: "https://maps.google.com/?q=Lil+Tiger+PIK+Jakarta"
  },
  {
    id: "cal-dec-3",
    day: 3,
    dateStr: "Thursday, 03 December 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA THURSDAY BASS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Jakarta Residents"],
    description: "Thursday night bass therapy returns to Sparta Jakarta with relentless breakbeat pressure.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-dec-4",
    day: 4,
    dateStr: "Friday, 04 December 2026",
    clubName: "MCLUB MOJOKERTO",
    eventTitle: "MCLUB FRIDAY RIOT // MOJOKERTO",
    city: "Mojokerto",
    country: "Indonesia",
    venueAddress: "Mclub, Mojokerto, East Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Drop Bass",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 150,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Mclub Resident DJs"],
    description: "Friday night riot in Mojokerto with ground-shaking drops and non-stop rave energy at Mclub.",
    googleMapsUrl: "https://maps.google.com/?q=Mclub+Mojokerto"
  },
  {
    id: "cal-dec-5",
    day: 5,
    dateStr: "Saturday, 05 December 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA WEEKEND TAKEOVER // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Bandung Crew","Resident DJs"],
    description: "Saturday night high-voltage party in Bandung featuring thunderous bass drops and non-stop raving.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-dec-9",
    day: 9,
    dateStr: "Wednesday, 09 December 2026",
    clubName: "TEMBAK LANGIT X RONIJONI",
    eventTitle: "TEMBAK LANGIT X RONIJONI // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Tembak Langit, Bandung, West Java",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Tembak Langit Resident Crew","Ronijoni"],
    description: "NOKA AXL and Ronijoni lock in for a midweek bass session at Tembak Langit Bandung.",
    googleMapsUrl: "https://maps.google.com/?q=Tembak+Langit+Bandung"
  },
  {
    id: "cal-dec-10",
    day: 10,
    dateStr: "Thursday, 10 December 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA THURSDAY ANTHEM // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Mainstage EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Jakarta All-Stars"],
    description: "Relentless bass frequencies and fast syncopated beats return to Sparta Jakarta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-dec-11",
    day: 11,
    dateStr: "Friday, 11 December 2026",
    clubName: "ULTRA SUPERCLUB MAKASSAR",
    eventTitle: "ULTRA SUPERCLUB BASS INVASION // MAKASSAR",
    city: "Makassar",
    country: "Indonesia",
    venueAddress: "Ultra Superclub, Makassar, South Sulawesi",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Hard Bounce",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 250,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Ultra Superclub Resident Lineup","MC Venom"],
    description: "East Indonesia headline night — NOKA AXL takes over Ultra Superclub Makassar.",
    googleMapsUrl: "https://maps.google.com/?q=Ultra+Superclub+Makassar"
  },
  {
    id: "cal-dec-12",
    day: 12,
    dateStr: "Saturday, 12 December 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA SATURDAY BLAST // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Bandung Residents"],
    description: "Saturday night energy unleashed in Bandung with volcanic kicks and electrifying rhythms.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-dec-16",
    day: 16,
    dateStr: "Wednesday, 16 December 2026",
    clubName: "TEMBAK LANGIT X RONIJONI",
    eventTitle: "TEMBAK LANGIT X RONIJONI // SURABAYA",
    city: "Surabaya",
    country: "Indonesia",
    venueAddress: "Tembak Langit, Surabaya, East Java",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Tembak Langit Resident Crew","Ronijoni"],
    description: "The Ronijoni collaboration lands in Surabaya for a heavy midweek takeover at Tembak Langit.",
    googleMapsUrl: "https://maps.google.com/?q=Tembak+Langit+Surabaya"
  },
  {
    id: "cal-dec-17",
    day: 17,
    dateStr: "Thursday, 17 December 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA MID-MONTH MADNESS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Jakarta Crew"],
    description: "Mid-month electric club experience with NOKA AXL driving Jakarta ravers wild at Sparta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-dec-18",
    day: 18,
    dateStr: "Friday, 18 December 2026",
    clubName: "GOLDEN TIGER X RONIJONI",
    eventTitle: "GOLDEN TIGER X RONIJONI // SEMARANG",
    city: "Semarang",
    country: "Indonesia",
    venueAddress: "Golden Tiger Club, Semarang, Central Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Golden Tiger Resident DJs","Ronijoni"],
    description: "Friday night collaboration in Semarang — Golden Tiger meets NOKA AXL and Ronijoni.",
    googleMapsUrl: "https://maps.google.com/?q=Golden+Tiger+Semarang"
  },
  {
    id: "cal-dec-19",
    day: 19,
    dateStr: "Saturday, 19 December 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA HIGH OCTANE // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Bandung Sound System"],
    description: "Bandung weekend party reaches its peak with NOKA AXL delivering high-octane soundscapes.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-dec-23",
    day: 23,
    dateStr: "Wednesday, 23 December 2026",
    clubName: "TEMBAK LANGIT X RONIJONI",
    eventTitle: "TEMBAK LANGIT X RONIJONI // KEMANG",
    city: "Kemang, Jakarta",
    country: "Indonesia",
    venueAddress: "Tembak Langit, Kemang, Jakarta Selatan",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Tembak Langit Resident Crew","Ronijoni"],
    description: "Pre-Christmas bass night in Kemang with the NOKA AXL x Ronijoni combination.",
    googleMapsUrl: "https://maps.google.com/?q=Tembak+Langit+Kemang"
  },
  {
    id: "cal-dec-24",
    day: 24,
    dateStr: "Thursday, 24 December 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA CHRISTMAS EVE BASS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 250,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Jakarta Residents","MC Liquid Voice"],
    description: "Christmas Eve special at Sparta Jakarta — festive lights, heavy bass, zero chill.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-dec-25",
    day: 25,
    dateStr: "Friday, 25 December 2026",
    clubName: "THE NINE MALANG",
    eventTitle: "THE NINE CHRISTMAS NIGHT // MALANG",
    city: "Malang",
    country: "Indonesia",
    venueAddress: "The Nine Club & KTV, Malang, East Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Drop Bass",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["The Nine Resident DJs","MC Giri"],
    description: "Christmas night rave in Malang featuring thunderous drops and viral club anthems.",
    googleMapsUrl: "https://maps.google.com/?q=The+Nine+Malang"
  },
  {
    id: "cal-dec-26",
    day: 26,
    dateStr: "Saturday, 26 December 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA WEEKEND CARNIVAL // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Sparta Bandung All-Stars"],
    description: "Saturday night rave in Paris van Java with thunderous low-end and festival vibes.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-dec-29",
    day: 29,
    dateStr: "Tuesday, 29 December 2026",
    clubName: "UNIVERSE JAKARTA",
    eventTitle: "UNIVERSE YEAR-END BASS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Universe Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Mainstage EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Universe Resident DJs"],
    description: "Year-end bass celebration at Universe Jakarta before the final countdown.",
    googleMapsUrl: "https://maps.google.com/?q=Universe+Jakarta"
  },
  {
    id: "cal-dec-30",
    day: 30,
    dateStr: "Wednesday, 30 December 2026",
    clubName: "ELITE X RONIJONI",
    eventTitle: "ELITE X RONIJONI // MAKASSAR",
    city: "Makassar",
    country: "Indonesia",
    venueAddress: "Elite Club, Makassar, South Sulawesi",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 250,000",
    flyerImage: "/assets/tour-december-2026.png",
    supportingDJs: ["Elite Resident Crew","Ronijoni"],
    description: "December closing night in Makassar — Elite x Ronijoni with NOKA AXL shutting the month down.",
    googleMapsUrl: "https://maps.google.com/?q=Elite+Club+Makassar"
  }
];

export async function onRequestGet(context: any) {
  const { env, request } = context;

  // 1. Query D1 SQL Database
  if (env?.DB) {
    try {
      const url = new URL(request.url);
      const forceSync = url.searchParams.get('sync') === 'dec' || url.searchParams.get('seed') === 'true';

      // Check if December events exist in D1
      const checkDec = await env.DB.prepare("SELECT COUNT(*) as count FROM events WHERE id LIKE 'cal-dec-%'").first();
      const hasDec = (checkDec?.count || 0) > 0;

      if (!hasDec || forceSync) {
        // Auto-seed December events directly into D1 without touching other months
        await env.DB.prepare("DELETE FROM events WHERE id LIKE 'cal-dec-%'").run();
        const batchStmts: any[] = [];
        for (const ev of DEFAULT_DECEMBER_EVENTS) {
          batchStmts.push(
            env.DB.prepare(
              `INSERT OR REPLACE INTO events (
                id, day, dateStr, clubName, eventTitle, city, country,
                venueAddress, time, genre, ticketStatus, ticketPrice,
                flyerImage, supportingDJs, description, googleMapsUrl
              ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
            ).bind(
              ev.id, ev.day, ev.dateStr, ev.clubName, ev.eventTitle, ev.city, ev.country,
              ev.venueAddress, ev.time, ev.genre, ev.ticketStatus, ev.ticketPrice,
              ev.flyerImage, JSON.stringify(ev.supportingDJs || []), ev.description, ev.googleMapsUrl
            )
          );
        }
        await env.DB.batch(batchStmts);
      }

      const { results } = await env.DB.prepare("SELECT * FROM events ORDER BY day ASC").all();
      const rows = results || [];
      const parsed = rows.map((row: any) => ({
        ...row,
        supportingDJs: typeof row.supportingDJs === 'string' ? JSON.parse(row.supportingDJs || '[]') : (row.supportingDJs || []),
      }));
      return new Response(
        JSON.stringify({
          success: true,
          count: parsed.length,
          data: parsed,
          source: 'd1_sql',
        }),
        {
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
          },
        }
      );
    } catch (err: any) {
      console.error('D1 query error:', err);
    }
  }

  // 2. Default December Tour Events State (fallback if D1 not attached)
  return new Response(
    JSON.stringify({
      success: true,
      count: DEFAULT_DECEMBER_EVENTS.length,
      data: DEFAULT_DECEMBER_EVENTS,
      source: 'december_default',
    }),
    {
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
    }
  );
}

async function getRequestBody(request: Request) {
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    try {
      return await request.json();
    } catch {
      return {};
    }
  }
  if (contentType.includes('multipart/form-data') || contentType.includes('application/x-www-form-urlencoded')) {
    try {
      const formData = await request.formData();
      const obj: any = {};
      for (const [key, value] of formData.entries()) {
        obj[key] = value;
      }
      return obj;
    } catch {
      return {};
    }
  }
  try {
    return await request.json();
  } catch {
    return {};
  }
}

export async function onRequestPost(context: any) {
  try {
    const { request, env } = context;
    const body: any = await getRequestBody(request);

    const newEvent = {
      id: body.id || `cal-${Date.now()}`,
      day: parseInt(body.day || '1', 10),
      dateStr: body.dateStr || `Day ${body.day || 1} September 2026`,
      clubName: body.clubName?.trim() || 'VENUE',
      eventTitle: body.eventTitle?.trim() || 'NOKA AXL LIVE',
      city: body.city?.trim() || 'Jakarta',
      country: body.country?.trim() || 'Indonesia',
      venueAddress: body.venueAddress?.trim() || '',
      time: body.time?.trim() || '22:00 - Late',
      genre: body.genre?.trim() || 'Mainstage Techno',
      ticketStatus: body.ticketStatus || 'AVAILABLE',
      ticketPrice: body.ticketPrice?.trim() || 'IDR 250,000',
      flyerImage: body.flyerImage || '/assets/image-1.jpeg',
      supportingDJs: Array.isArray(body.supportingDJs) 
        ? body.supportingDJs 
        : (typeof body.supportingDJs === 'string' ? JSON.parse(body.supportingDJs || '[]') : []),
      description: body.description?.trim() || '',
      googleMapsUrl: body.googleMapsUrl?.trim() || `https://maps.google.com/?q=${encodeURIComponent(body.clubName || '')}`,
    };

    // Insert to D1 SQL database
    if (env?.DB) {
      try {
        await env.DB.prepare(`
          INSERT INTO events (id, day, dateStr, clubName, eventTitle, city, country, venueAddress, time, genre, ticketStatus, ticketPrice, flyerImage, supportingDJs, description, googleMapsUrl)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          newEvent.id,
          newEvent.day,
          newEvent.dateStr,
          newEvent.clubName,
          newEvent.eventTitle,
          newEvent.city,
          newEvent.country,
          newEvent.venueAddress,
          newEvent.time,
          newEvent.genre,
          newEvent.ticketStatus,
          newEvent.ticketPrice,
          newEvent.flyerImage,
          JSON.stringify(newEvent.supportingDJs),
          newEvent.description,
          newEvent.googleMapsUrl
        ).run();
      } catch (dbErr) {
        console.error('D1 insert error:', dbErr);
      }
    }

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Event created successfully.',
        data: newEvent,
      }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err: any) {
    return new Response(
      JSON.stringify({ success: false, message: err.message }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
