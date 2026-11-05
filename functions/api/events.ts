33// Cloudflare Pages Function - /api/events with D1 SQL

const DEFAULT_NOVEMBER_EVENTS = [
  {
    id: "cal-nov-5",
    day: 5,
    dateStr: "Thursday, 05 November 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA THURSDAY BASS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Resident DJs", "MC Liquid Voice"],
    description: "Opening the November tour with high-energy Breakbeat Full Bass and heavy dancefloor resonance at Sparta Jakarta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-nov-6",
    day: 6,
    dateStr: "Friday, 06 November 2026",
    clubName: "ALEXA CLUB PIK",
    eventTitle: "ALEXA PIK SPECIAL RAVE // JAKARTA",
    city: "PIK, Jakarta",
    country: "Indonesia",
    venueAddress: "Alexa Club, Pantai Indah Kapuk, Jakarta Utara",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 250,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Alexa Resident Crew", "Guest DJ"],
    description: "Friday night peak-time madness at Alexa PIK with NOKA AXL commanding the dancefloor with viral anthems.",
    googleMapsUrl: "https://maps.google.com/?q=Alexa+PIK+Jakarta"
  },
  {
    id: "cal-nov-7",
    day: 7,
    dateStr: "Saturday, 07 November 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA WEEKEND TAKEOVER // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Bandung Crew", "Resident DJs"],
    description: "Saturday night high-voltage party in Bandung featuring thunderous bass drops and non-stop raving.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-nov-8",
    day: 8,
    dateStr: "Sunday, 08 November 2026",
    clubName: "GOZADERA SURABAYA",
    eventTitle: "GOZADERA SUNDAY FIESTA // SURABAYA",
    city: "Surabaya",
    country: "Indonesia",
    venueAddress: "Gozadera Bar & Eatery, Surabaya, East Java",
    time: "21:00 - Late (Set: 23:30)",
    genre: "Breakbeat Full Bass / Drop Bass",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Gozadera Resident Crew"],
    description: "Sunday special edition in Surabaya featuring infectious rhythms and explosive basslines at Gozadera.",
    googleMapsUrl: "https://maps.google.com/?q=Gozadera+Surabaya"
  },
  {
    id: "cal-nov-11",
    day: 11,
    dateStr: "Wednesday, 11 November 2026",
    clubName: "BLACK EAGLE CIREBON",
    eventTitle: "BLACK EAGLE MIDWEEK BASS // CIREBON",
    city: "Cirebon",
    country: "Indonesia",
    venueAddress: "Black Eagle Lounge & Club, Cirebon, West Java",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 150,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Black Eagle Residents"],
    description: "NOKA AXL invades Cirebon with signature viral breakbeat hits and ground-shaking drops at Black Eagle.",
    googleMapsUrl: "https://maps.google.com/?q=Black+Eagle+Cirebon"
  },
  {
    id: "cal-nov-12",
    day: 12,
    dateStr: "Thursday, 12 November 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA THURSDAY ANTHEM // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Mainstage EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Jakarta All-Stars"],
    description: "Relentless bass frequencies and fast syncopated beats return to Sparta Jakarta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-nov-13",
    day: 13,
    dateStr: "Friday, 13 November 2026",
    clubName: "THE NINE MALANG",
    eventTitle: "THE NINE EAST JAVA SENSATION // MALANG",
    city: "Malang",
    country: "Indonesia",
    venueAddress: "The Nine Club & KTV, Malang, East Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Drop Bass",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["The Nine Resident DJs", "MC Giri"],
    description: "High-voltage rave night in Malang featuring thunderous drops and viral club anthems.",
    googleMapsUrl: "https://maps.google.com/?q=The+Nine+Malang"
  },
  {
    id: "cal-nov-14",
    day: 14,
    dateStr: "Saturday, 14 November 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA SATURDAY BLAST // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Bandung Residents"],
    description: "Saturday night energy unleashed in Bandung with volcanic kicks and electrifying rhythms.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-nov-17",
    day: 17,
    dateStr: "Tuesday, 17 November 2026",
    clubName: "MONKEY KING GADING SERPONG",
    eventTitle: "MONKEY KING OVERDRIVE // GADING SERPONG",
    city: "Gading Serpong, Tangerang",
    country: "Indonesia",
    venueAddress: "Monkey King Bar & Club, Gading Serpong, Tangerang",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Viral Anthems",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 150,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Monkey King Resident DJs"],
    description: "Tuesday night special showcase at Monkey King Gading Serpong with non-stop bass drops and rave energy.",
    googleMapsUrl: "https://maps.google.com/?q=Monkey+King+Gading+Serpong"
  },
  {
    id: "cal-nov-19",
    day: 19,
    dateStr: "Thursday, 19 November 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA MID-MONTH MADNESS // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Jakarta Crew"],
    description: "Mid-month electric club experience with NOKA AXL driving Jakarta ravers wild at Sparta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-nov-20",
    day: 20,
    dateStr: "Friday, 20 November 2026",
    clubName: "KOWLOON SURABAYA",
    eventTitle: "KOWLOON EAST JAVA TAKEOVER // SURABAYA",
    city: "Surabaya",
    country: "Indonesia",
    venueAddress: "Kowloon Palace Club & Resto, Surabaya, East Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Kowloon Resident DJs", "Surabaya Bass Squad"],
    description: "Friday night fever in Surabaya at the legendary Kowloon Club with heavy breakbeat resonance.",
    googleMapsUrl: "https://maps.google.com/?q=Kowloon+Surabaya"
  },
  {
    id: "cal-nov-21",
    day: 21,
    dateStr: "Saturday, 21 November 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA HIGH OCTANE // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Bandung Sound System"],
    description: "Bandung weekend party reaches its peak with NOKA AXL delivering high-octane soundscapes.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-nov-26",
    day: 26,
    dateStr: "Thursday, 26 November 2026",
    clubName: "SPARTA CLUB JAKARTA",
    eventTitle: "SPARTA NIGHT PROTOCOL // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Sparta Club, Jakarta",
    time: "22:00 - Late (Set: 00:30)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Jakarta Residents"],
    description: "Intense raw underground bass and signature drops at Sparta Club Jakarta.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Jakarta"
  },
  {
    id: "cal-nov-27",
    day: 27,
    dateStr: "Friday, 27 November 2026",
    clubName: "HEXAGON BANJARMASIN",
    eventTitle: "HEXAGON BORNEO RAVE // BANJARMASIN",
    city: "Banjarmasin",
    country: "Indonesia",
    venueAddress: "Hexagon Lounge & KTV, Banjarmasin, South Kalimantan",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Hard Bounce",
    ticketStatus: "FEW TICKETS",
    ticketPrice: "IDR 250,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Hexagon Resident Lineup", "MC Venom"],
    description: "Borneo leg of the tour — NOKA AXL sets Hexagon Banjarmasin on fire with massive energy.",
    googleMapsUrl: "https://maps.google.com/?q=Hexagon+Banjarmasin"
  },
  {
    id: "cal-nov-28",
    day: 28,
    dateStr: "Saturday, 28 November 2026",
    clubName: "SPARTA CLUB BANDUNG",
    eventTitle: "SPARTA WEEKEND CARNIVAL // BANDUNG",
    city: "Bandung",
    country: "Indonesia",
    venueAddress: "Sparta Club, Bandung, West Java",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Jungle Dutch",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Sparta Bandung All-Stars"],
    description: "Saturday night rave in Paris van Java with thunderous low-end and festival vibes.",
    googleMapsUrl: "https://maps.google.com/?q=Sparta+Bandung"
  },
  {
    id: "cal-nov-29",
    day: 29,
    dateStr: "Sunday, 29 November 2026",
    clubName: "TEMBAK LANGIT JAKARTA",
    eventTitle: "TEMBAK LANGIT BASS REVOLUTION // JAKARTA",
    city: "Jakarta",
    country: "Indonesia",
    venueAddress: "Tembak Langit, Jakarta",
    time: "22:00 - Late (Set: 01:00)",
    genre: "Breakbeat Full Bass / Hybrid EDM",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 200,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Tembak Langit Resident Crew"],
    description: "Jakarta gets ready for an explosive night of heavy breakbeat and festival anthems.",
    googleMapsUrl: "https://maps.google.com/?q=Tembak+Langit+Jakarta"
  },
  {
    id: "cal-nov-30",
    day: 30,
    dateStr: "Monday, 30 November 2026",
    clubName: "ESKALA YOGYAKARTA",
    eventTitle: "ESKALA JOGJA NOVEMBER CLOSING // YOGYAKARTA",
    city: "Yogyakarta",
    country: "Indonesia",
    venueAddress: "Eskala Eatery Bar & Tent, Sleman, Yogyakarta",
    time: "21:00 - Late (Set: 23:30)",
    genre: "Breakbeat Full Bass / Viral Anthems",
    ticketStatus: "AVAILABLE",
    ticketPrice: "IDR 150,000",
    flyerImage: "/assets/tour-november-2026.jpg",
    supportingDJs: ["Eskala Resident DJs", "Jogja Bass Syndicate"],
    description: "Grand November closing showcase in Yogyakarta with an unforgettable atmosphere at Eskala.",
    googleMapsUrl: "https://maps.google.com/?q=Eskala+Yogyakarta"
  }
];

export async function onRequestGet(context: any) {
  const { env, request } = context;

  // 1. Query D1 SQL Database
  if (env?.DB) {
    try {
      const url = new URL(request.url);
      const forceSync = url.searchParams.get('sync') === 'nov' || url.searchParams.get('seed') === 'true';

      // Check if November events exist in D1
      const checkNov = await env.DB.prepare("SELECT COUNT(*) as count FROM events WHERE id LIKE 'cal-nov-%'").first();
      const hasNov = (checkNov?.count || 0) > 0;

      if (!hasNov || forceSync) {
        // Auto-seed November events directly into D1
        const batchStmts: any[] = [
          env.DB.prepare("DELETE FROM events WHERE id LIKE 'cal-oct-%' OR id LIKE 'cal-nov-%'")
        ];
        for (const ev of DEFAULT_NOVEMBER_EVENTS) {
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

      const { results } = await env.DB.prepare("SELECT * FROM events WHERE id LIKE 'cal-nov-%' ORDER BY day ASC").all();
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

  // 2. Default November Tour Events State (fallback if D1 not attached)
  return new Response(
    JSON.stringify({
      success: true,
      count: DEFAULT_NOVEMBER_EVENTS.length,
      data: DEFAULT_NOVEMBER_EVENTS,
      source: 'november_default',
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
