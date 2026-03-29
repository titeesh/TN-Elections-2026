// ============================================================
// TN ELECTIONS 2026 — SHARED MOCK DATA
// ============================================================

const DATA = {
  electionDate: "23 Apr 2026",
  pollingPhase: "Notification Phase",
  totalSeats: 234,
  totalCandidates: 2812,
  totalParties: 87,
  totalElectors: "6.23 Cr",
  womenCandidates: 342,
  womenPct: 12.1,
  estTurnout: 73.4,
  prev2021Turnout: 72.8,

  schedule: [
    { event: "Notification Date",       date: "30 Mar 2026" },
    { event: "Last Date of Nominations","date": "6 Apr 2026" },
    { event: "Scrutiny of Nominations", date: "7 Apr 2026" },
    { event: "Last Date to Withdraw",   date: "9 Apr 2026" },
    { event: "Polling Date",            date: "23 Apr 2026" },
    { event: "Counting of Votes",       date: "4 May 2026" },
    { event: "Election Completion",     date: "6 May 2026" }
  ],

  alliances: [
    { name: "SPA / DMK+",      seats: 179, color: "#e63946", parties: ["DMK","INC","VCK","CPI","CPI(M)","MMK","MDMK","IUML","KMDK","TVK(Ally)"] },
    { name: "NDA / ADMK+",     seats: 185, color: "#457b9d", parties: ["ADMK","BJP","PMK","DMDK","TMC(M)","NR Congress","AISMK","AMMK"] },
    { name: "TVK Alliance",    seats: 232, color: "#2d6a4f", parties: ["TVK","KDMK","IJK","MNM(ally)"] },
    { name: "NTK",             seats: 234, color: "#6a0572", parties: ["NTK"] },
    { name: "PMK(R) Alliance", seats: 60,  color: "#f4a261", parties: ["PMK(R)","AIADMK(J)"] },
    { name: "Others/Ind",      seats: 234, color: "#adb5bd", parties: ["MNM","AMMK(split)","BSP","Independents"] }
  ],

  parties: [
    { name:"DMK",     candidates:134, alliance:"SPA / DMK+",      color:"#e63946" },
    { name:"ADMK",    candidates:188, alliance:"NDA / ADMK+",     color:"#457b9d" },
    { name:"BJP",     candidates:20,  alliance:"NDA / ADMK+",     color:"#f77f00" },
    { name:"INC",     candidates:25,  alliance:"SPA / DMK+",      color:"#0096c7" },
    { name:"TVK",     candidates:232, alliance:"TVK Alliance",    color:"#2d6a4f" },
    { name:"NTK",     candidates:234, alliance:"NTK",             color:"#6a0572" },
    { name:"PMK",     candidates:23,  alliance:"NDA / ADMK+",     color:"#f4a261" },
    { name:"VCK",     candidates:10,  alliance:"SPA / DMK+",      color:"#e9c46a" },
    { name:"CPI(M)",  candidates:6,   alliance:"SPA / DMK+",      color:"#d62828" },
    { name:"Others",  candidates:1740,alliance:"Others/Ind",      color:"#adb5bd" }
  ],

  districts: [
    "Chennai","Coimbatore","Madurai","Tiruchirappalli","Salem","Tirunelveli",
    "Erode","Vellore","Thoothukudi","Dindigul","Thanjavur","Tiruvannamalai",
    "Kancheepuram","Cuddalore","Nagapattinam","Virudhunagar","Sivaganga",
    "Ramanathapuram","Pudukkottai","Karur","Namakkal","Dharmapuri",
    "Krishnagiri","Tirupur","The Nilgiris","Ariyalur","Perambalur",
    "Kallakurichi","Ranipet","Chengalpattu","Tenkasi","Tirupathur"
  ],

  constituencies: [
    { id:1,  name:"Harbour",         district:"Chennai",       elector_m:62430, elector_f:58920, total:121350, candidates:8,  prev_winner:"DMK",   prev_margin:12300 },
    { id:2,  name:"Kolathur",        district:"Chennai",       elector_m:74100, elector_f:71800, total:145900, candidates:10, prev_winner:"DMK",   prev_margin:34000 },
    { id:3,  name:"Villivakkam",     district:"Chennai",       elector_m:68200, elector_f:66400, total:134600, candidates:9,  prev_winner:"DMK",   prev_margin:18200 },
    { id:4,  name:"Perambur",        district:"Chennai",       elector_m:71300, elector_f:69500, total:140800, candidates:11, prev_winner:"DMK",   prev_margin:22100 },
    { id:5,  name:"Royapuram",       district:"Chennai",       elector_m:58700, elector_f:56200, total:114900, candidates:7,  prev_winner:"ADMK",  prev_margin:4200  },
    { id:6,  name:"T.Nagar",         district:"Chennai",       elector_m:80200, elector_f:78900, total:159100, candidates:12, prev_winner:"DMK",   prev_margin:29800 },
    { id:7,  name:"Coimbatore North",district:"Coimbatore",   elector_m:91000, elector_f:88300, total:179300, candidates:14, prev_winner:"ADMK",  prev_margin:6700  },
    { id:8,  name:"Coimbatore South",district:"Coimbatore",   elector_m:87400, elector_f:85100, total:172500, candidates:13, prev_winner:"BJP",   prev_margin:2100  },
    { id:9,  name:"Singanallur",     district:"Coimbatore",   elector_m:94200, elector_f:91500, total:185700, candidates:11, prev_winner:"DMK",   prev_margin:14500 },
    { id:10, name:"Madurai Central", district:"Madurai",       elector_m:76800, elector_f:74200, total:151000, candidates:10, prev_winner:"DMK",   prev_margin:31000 },
    { id:11, name:"Madurai South",   district:"Madurai",       elector_m:70200, elector_f:68100, total:138300, candidates:9,  prev_winner:"DMK",   prev_margin:18700 },
    { id:12, name:"Madurai North",   district:"Madurai",       elector_m:72100, elector_f:70300, total:142400, candidates:8,  prev_winner:"ADMK",  prev_margin:5100  },
    { id:13, name:"Srirangam",       district:"Tiruchirappalli",elector_m:88300,elector_f:85700, total:174000, candidates:12, prev_winner:"DMK",   prev_margin:21300 },
    { id:14, name:"Tiruchirappalli", district:"Tiruchirappalli",elector_m:92000,elector_f:89100, total:181100, candidates:15, prev_winner:"DMK",   prev_margin:27400 },
    { id:15, name:"Salem West",      district:"Salem",         elector_m:83100, elector_f:80400, total:163500, candidates:11, prev_winner:"ADMK",  prev_margin:8900  },
    { id:16, name:"Salem East",      district:"Salem",         elector_m:79600, elector_f:77200, total:156800, candidates:10, prev_winner:"DMK",   prev_margin:14200 },
    { id:17, name:"Palayamkottai",   district:"Tirunelveli",   elector_m:81200, elector_f:79100, total:160300, candidates:9,  prev_winner:"DMK",   prev_margin:19800 },
    { id:18, name:"Tirunelveli",     district:"Tirunelveli",   elector_m:86400, elector_f:83900, total:170300, candidates:11, prev_winner:"DMK",   prev_margin:23400 },
    { id:19, name:"Erode East",      district:"Erode",         elector_m:77300, elector_f:75100, total:152400, candidates:8,  prev_winner:"INC",   prev_margin:11200 },
    { id:20, name:"Erode West",      district:"Erode",         elector_m:74800, elector_f:72600, total:147400, candidates:9,  prev_winner:"DMK",   prev_margin:16700 }
  ],

  candidates: [
    { id:1,  name:"A. Rajendran",    party:"DMK",   alliance:"SPA / DMK+",   constituency:"Kolathur",         gender:"M", incumbent:true,  age:58, education:"PG" },
    { id:2,  name:"K. Selvi",        party:"ADMK",  alliance:"NDA / ADMK+",  constituency:"Kolathur",         gender:"F", incumbent:false, age:44, education:"UG" },
    { id:3,  name:"P. Murugan",      party:"TVK",   alliance:"TVK Alliance", constituency:"Kolathur",         gender:"M", incumbent:false, age:36, education:"PG" },
    { id:4,  name:"S. Balamurugan",  party:"BJP",   alliance:"NDA / ADMK+",  constituency:"Coimbatore South", gender:"M", incumbent:false, age:51, education:"Graduate" },
    { id:5,  name:"R. Kalpana",      party:"INC",   alliance:"SPA / DMK+",   constituency:"Erode East",       gender:"F", incumbent:false, age:47, education:"PG" },
    { id:6,  name:"V. Annadurai",    party:"DMK",   alliance:"SPA / DMK+",   constituency:"Madurai Central",  gender:"M", incumbent:true,  age:63, education:"Law" },
    { id:7,  name:"T. Senthil",      party:"NTK",   alliance:"NTK",          constituency:"Harbour",          gender:"M", incumbent:false, age:39, education:"Diploma" },
    { id:8,  name:"M. Lakshmi",      party:"TVK",   alliance:"TVK Alliance", constituency:"T.Nagar",          gender:"F", incumbent:false, age:33, education:"PG" },
    { id:9,  name:"G. Krishnan",     party:"ADMK",  alliance:"NDA / ADMK+",  constituency:"Salem West",       gender:"M", incumbent:true,  age:55, education:"UG" },
    { id:10, name:"B. Meenakshi",    party:"DMK",   alliance:"SPA / DMK+",   constituency:"Palayamkottai",    gender:"F", incumbent:false, age:41, education:"PG" },
    { id:11, name:"C. Rajaram",      party:"PMK",   alliance:"NDA / ADMK+",  constituency:"Erode West",       gender:"M", incumbent:false, age:48, education:"Graduate" },
    { id:12, name:"D. Vijayalakshmi",party:"VCK",   alliance:"SPA / DMK+",   constituency:"Royapuram",        gender:"F", incumbent:false, age:38, education:"PG" },
    { id:13, name:"E. Sathiyamurthy",party:"CPI(M)",alliance:"SPA / DMK+",   constituency:"Villivakkam",      gender:"M", incumbent:true,  age:61, education:"Graduate" },
    { id:14, name:"F. Kavitha",      party:"TVK",   alliance:"TVK Alliance", constituency:"Singanallur",      gender:"F", incumbent:false, age:29, education:"PG" },
    { id:15, name:"H. Suresh",       party:"BJP",   alliance:"NDA / ADMK+",  constituency:"Coimbatore North", gender:"M", incumbent:false, age:45, education:"MBA" },
    { id:16, name:"I. Nalini",       party:"INC",   alliance:"SPA / DMK+",   constituency:"Srirangam",        gender:"F", incumbent:false, age:52, education:"Law" },
    { id:17, name:"J. Periyasamy",   party:"DMK",   alliance:"SPA / DMK+",   constituency:"Tiruchirappalli",  gender:"M", incumbent:true,  age:59, education:"PG" },
    { id:18, name:"K. Manimaran",    party:"ADMK",  alliance:"NDA / ADMK+",  constituency:"Madurai North",    gender:"M", incumbent:false, age:43, education:"Graduate" },
    { id:19, name:"L. Padmavathi",   party:"TVK",   alliance:"TVK Alliance", constituency:"Tirunelveli",      gender:"F", incumbent:false, age:35, education:"PG" },
    { id:20, name:"M. Bharathi",     party:"NTK",   alliance:"NTK",          constituency:"Salem East",       gender:"M", incumbent:false, age:31, education:"Diploma" }
  ],

  electorStats: {
    total: 62347000,
    male:  31485000,
    female:30862000,
    newVoters: 2100000,
    youth: 8700000,
    ageGroups: [
      { group:"18–25", count:8700000 },
      { group:"26–35", count:14200000 },
      { group:"36–45", count:13800000 },
      { group:"46–55", count:11600000 },
      { group:"56–65", count:8200000 },
      { group:"65+",   count:5847000 }
    ],
    districtData: [
      { district:"Chennai",        male:1842000, female:1798000, total:3640000, turnout2021:73.2 },
      { district:"Coimbatore",     male:1621000, female:1584000, total:3205000, turnout2021:74.8 },
      { district:"Madurai",        male:1420000, female:1389000, total:2809000, turnout2021:71.9 },
      { district:"Tiruchirappalli",male:1318000, female:1284000, total:2602000, turnout2021:72.1 },
      { district:"Salem",          male:1289000, female:1254000, total:2543000, turnout2021:70.4 },
      { district:"Tirunelveli",    male:1198000, female:1171000, total:2369000, turnout2021:76.3 },
      { district:"Erode",          male:1104000, female:1079000, total:2183000, turnout2021:73.8 },
      { district:"Vellore",        male:1089000, female:1064000, total:2153000, turnout2021:71.2 },
      { district:"Thanjavur",      male:1022000, female:1002000, total:2024000, turnout2021:75.1 },
      { district:"Kancheepuram",   male: 984000, female: 961000, total:1945000, turnout2021:72.6 }
    ]
  },

  manifestos: [
    {
      party:"DMK", alliance:"SPA / DMK+", color:"#e63946",
      highlights:[
        "₹1,000/month increase in welfare payments",
        "2 lakh government jobs in 5 years",
        "Free higher education for all",
        "Universal health insurance ₹10L coverage",
        "Solar power for every household"
      ]
    },
    {
      party:"ADMK", alliance:"NDA / ADMK+", color:"#457b9d",
      highlights:[
        "Amma Canteen revival across all districts",
        "₹5,000 monthly stipend for homemakers",
        "10,000 km road upgrade programme",
        "Water for all — Cauvery project completion",
        "Industrial corridor across 8 districts"
      ]
    },
    {
      party:"TVK", alliance:"TVK Alliance", color:"#2d6a4f",
      highlights:[
        "Tamil identity & culture protection bill",
        "₹2,000 monthly to all BPL families",
        "Zero fees — college education",
        "TN Startup Fund ₹5,000 Cr",
        "Dravidian model welfare expansion"
      ]
    },
    {
      party:"BJP", alliance:"NDA / ADMK+", color:"#f77f00",
      highlights:[
        "Smart cities for Tier-2 Tamil Nadu",
        "Defence manufacturing corridor",
        "Digital literacy for 1 Cr households",
        "₹3,000 Cr agricultural modernisation",
        "National highway expansion linkage"
      ]
    }
  ],

  keyConstituencies: [
    { name:"Kolathur",         note:"CM's constituency — high stakes",            district:"Chennai",          margin2021:34000 },
    { name:"Coimbatore South", note:"BJP stronghold — Modi factor",               district:"Coimbatore",       margin2021:2100  },
    { name:"Madurai Central",  note:"DMK anchor — south TN hub",                  district:"Madurai",          margin2021:31000 },
    { name:"Erode East",       note:"By-poll momentum test for INC",              district:"Erode",            margin2021:11200 },
    { name:"Srirangam",        note:"Swing seat — close contest expected",        district:"Tiruchirappalli",  margin2021:21300 },
    { name:"Royapuram",        note:"ADMK held — urban ward battleground",        district:"Chennai",          margin2021:4200  }
  ]
};
