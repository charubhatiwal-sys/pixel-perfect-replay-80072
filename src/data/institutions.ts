import heroCampus from "@/assets/hero-campus.jpg";
import campusModern from "@/assets/campus-modern.jpg";
import campusHeritage from "@/assets/campus-heritage.jpg";
import campusLibrary from "@/assets/campus-library.jpg";
import campusLab from "@/assets/campus-lab.jpg";
import campusAerial from "@/assets/campus-aerial.jpg";

/**
 * DEMO DATA — CampusCompare AI
 * Names, cities, districts, founding years, institution types and official websites
 * refer to real Rajasthan institutions. Everything inside `sample` (fees, packages,
 * placement rates, ratings) is ILLUSTRATIVE ONLY and is NOT official. Accreditation is
 * never stated here — students must verify it on NAAC / NIRF / the institution's site.
 * Shape mirrors a future `institutions` database table.
 */

export type Ownership = "Government" | "Private";
export type InstitutionKind = "University" | "College";
export type CourseType =
  | "Engineering"
  | "Management"
  | "Medical"
  | "Science"
  | "Arts"
  | "Commerce"
  | "Law"
  | "Design"
  | "Agriculture";

export interface InstitutionSample {
  /** Indicative annual fee range in lakh INR — sample only. */
  feesLakhMin: number;
  feesLakhMax: number;
  /** Sample average package (LPA). */
  avgPackageLpa: number;
  /** Sample highest package (LPA). */
  highestPackageLpa: number;
  /** Sample % of eligible students placed. */
  placementRate: number;
  /** Sample student rating out of 5. */
  rating: number;
  /** Sample number of students (approx). */
  students: number;
  /** Sample library volumes (approx). */
  libraryBooks: number;
  /** Sample student–faculty ratio. */
  studentFacultyRatio: number;
  hostel: boolean;
}

export interface Institution {
  slug: string;
  name: string;
  shortName: string;
  city: string;
  district: string;
  ownership: Ownership;
  kind: InstitutionKind;
  /** Publicly known institution type / status. */
  category: string;
  established: number;
  website: string;
  courseTypes: CourseType[];
  programs: string[];
  intro: string;
  highlights: string[];
  image: string;
  sample: InstitutionSample;
}

export const INSTITUTIONS: Institution[] = [
  {
    slug: "iit-jodhpur",
    name: "Indian Institute of Technology Jodhpur",
    shortName: "IIT Jodhpur",
    city: "Jodhpur",
    district: "Jodhpur",
    ownership: "Government",
    kind: "University",
    category: "Institute of National Importance",
    established: 2008,
    website: "https://www.iitj.ac.in",
    courseTypes: ["Engineering", "Science", "Design", "Management"],
    programs: ["B.Tech", "M.Tech", "M.Sc", "MBA", "Ph.D"],
    intro:
      "One of the newer IITs, set on a large campus on the outskirts of Jodhpur with a focus on technology, AI and interdisciplinary research.",
    highlights: ["Research-led curriculum", "Large residential campus", "Interdisciplinary programs"],
    image: campusAerial,
    sample: { feesLakhMin: 2.2, feesLakhMax: 2.6, avgPackageLpa: 18, highestPackageLpa: 52, placementRate: 88, rating: 4.5, students: 4500, libraryBooks: 60000, studentFacultyRatio: 14, hostel: true },
  },
  {
    slug: "mnit-jaipur",
    name: "Malaviya National Institute of Technology Jaipur",
    shortName: "MNIT Jaipur",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Government",
    kind: "University",
    category: "Institute of National Importance (NIT)",
    established: 1963,
    website: "https://www.mnit.ac.in",
    courseTypes: ["Engineering", "Science", "Management", "Design"],
    programs: ["B.Tech", "B.Arch", "M.Tech", "MBA", "M.Sc", "Ph.D"],
    intro:
      "A National Institute of Technology on JLN Marg in Jaipur, with a long history in engineering and architecture education.",
    highlights: ["Central city location", "Architecture school", "Strong alumni network"],
    image: campusModern,
    sample: { feesLakhMin: 1.6, feesLakhMax: 1.9, avgPackageLpa: 14, highestPackageLpa: 45, placementRate: 85, rating: 4.4, students: 6000, libraryBooks: 140000, studentFacultyRatio: 16, hostel: true },
  },
  {
    slug: "bits-pilani",
    name: "Birla Institute of Technology and Science, Pilani",
    shortName: "BITS Pilani",
    city: "Pilani",
    district: "Jhunjhunu",
    ownership: "Private",
    kind: "University",
    category: "Deemed University",
    established: 1964,
    website: "https://www.bits-pilani.ac.in",
    courseTypes: ["Engineering", "Science", "Management"],
    programs: ["B.E.", "M.Sc (Integrated)", "B.Pharm", "M.E.", "MBA", "Ph.D"],
    intro:
      "A historic private deemed university in the town of Pilani, known for its flexible academic system, practice school and no-attendance culture.",
    highlights: ["Practice School internships", "Dual-degree flexibility", "Heritage campus"],
    image: campusHeritage,
    sample: { feesLakhMin: 5.5, feesLakhMax: 6.5, avgPackageLpa: 20, highestPackageLpa: 60, placementRate: 90, rating: 4.6, students: 5000, libraryBooks: 250000, studentFacultyRatio: 17, hostel: true },
  },
  {
    slug: "lnmiit-jaipur",
    name: "The LNM Institute of Information Technology",
    shortName: "LNMIIT Jaipur",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Private",
    kind: "University",
    category: "Deemed University",
    established: 2002,
    website: "https://www.lnmiit.ac.in",
    courseTypes: ["Engineering", "Science"],
    programs: ["B.Tech CSE", "B.Tech ECE", "B.Tech CCE", "M.Tech", "Ph.D"],
    intro:
      "A deemed university near Jamdoli, Jaipur, focused on computer science, communication and electronics engineering.",
    highlights: ["IT-focused programs", "Compact green campus", "Active coding culture"],
    image: campusLab,
    sample: { feesLakhMin: 4.0, feesLakhMax: 4.8, avgPackageLpa: 12, highestPackageLpa: 40, placementRate: 84, rating: 4.2, students: 2500, libraryBooks: 40000, studentFacultyRatio: 18, hostel: true },
  },
  {
    slug: "jecrc-university",
    name: "JECRC University",
    shortName: "JECRC University",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Private",
    kind: "University",
    category: "Private University",
    established: 2012,
    website: "https://www.jecrcuniversity.edu.in",
    courseTypes: ["Engineering", "Management", "Science", "Commerce", "Law", "Design", "Arts"],
    programs: ["B.Tech", "BCA", "BBA", "MBA", "B.Com", "BA LLB", "B.Des", "M.Tech", "Ph.D"],
    intro:
      "A multidisciplinary private university in Jaipur offering engineering, computer applications, management, law, design and more.",
    highlights: ["Wide range of programs", "Industry-linked electives", "Student clubs & fests"],
    image: campusModern,
    sample: { feesLakhMin: 1.5, feesLakhMax: 2.4, avgPackageLpa: 5.5, highestPackageLpa: 30, placementRate: 75, rating: 4.0, students: 9000, libraryBooks: 70000, studentFacultyRatio: 20, hostel: true },
  },
  {
    slug: "manipal-university-jaipur",
    name: "Manipal University Jaipur",
    shortName: "MUJ",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Private",
    kind: "University",
    category: "Private University",
    established: 2011,
    website: "https://jaipur.manipal.edu",
    courseTypes: ["Engineering", "Management", "Science", "Commerce", "Law", "Design", "Arts"],
    programs: ["B.Tech", "BBA", "MBA", "B.Des", "BA LLB", "B.Sc", "M.Tech", "Ph.D"],
    intro:
      "Part of the Manipal group, this university on the Jaipur–Ajmer Expressway offers programs across engineering, management, law and design.",
    highlights: ["Large modern campus", "Multidisciplinary schools", "International collaborations"],
    image: campusAerial,
    sample: { feesLakhMin: 3.5, feesLakhMax: 4.5, avgPackageLpa: 7.5, highestPackageLpa: 35, placementRate: 80, rating: 4.1, students: 15000, libraryBooks: 100000, studentFacultyRatio: 19, hostel: true },
  },
  {
    slug: "university-of-rajasthan",
    name: "University of Rajasthan",
    shortName: "Rajasthan University",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Government",
    kind: "University",
    category: "State University",
    established: 1947,
    website: "https://www.uniraj.ac.in",
    courseTypes: ["Arts", "Science", "Commerce", "Law", "Management"],
    programs: ["BA", "B.Sc", "B.Com", "LLB", "MA", "M.Sc", "MBA", "Ph.D"],
    intro:
      "The oldest university in Rajasthan, located on JLN Marg in Jaipur, with a large network of affiliated colleges across the region.",
    highlights: ["Oldest university in the state", "Affordable state fees", "Wide humanities offering"],
    image: campusHeritage,
    sample: { feesLakhMin: 0.1, feesLakhMax: 0.6, avgPackageLpa: 4, highestPackageLpa: 12, placementRate: 55, rating: 3.9, students: 30000, libraryBooks: 400000, studentFacultyRatio: 30, hostel: true },
  },
  {
    slug: "rtu-kota",
    name: "Rajasthan Technical University",
    shortName: "RTU Kota",
    city: "Kota",
    district: "Kota",
    ownership: "Government",
    kind: "University",
    category: "State Technical University",
    established: 2006,
    website: "https://www.rtu.ac.in",
    courseTypes: ["Engineering", "Management"],
    programs: ["B.Tech", "M.Tech", "MBA", "MCA", "Ph.D"],
    intro:
      "The state technical university in Kota that runs its own teaching departments and affiliates many engineering colleges across Rajasthan.",
    highlights: ["Affiliating technical university", "Located in coaching hub Kota", "State-level fees"],
    image: campusModern,
    sample: { feesLakhMin: 0.6, feesLakhMax: 1.2, avgPackageLpa: 5, highestPackageLpa: 18, placementRate: 65, rating: 3.8, students: 3000, libraryBooks: 50000, studentFacultyRatio: 22, hostel: true },
  },
  {
    slug: "mbm-university-jodhpur",
    name: "MBM University, Jodhpur",
    shortName: "MBM University",
    city: "Jodhpur",
    district: "Jodhpur",
    ownership: "Government",
    kind: "University",
    category: "State University",
    established: 1951,
    website: "https://www.mbm.ac.in",
    courseTypes: ["Engineering", "Management"],
    programs: ["B.E.", "B.Arch", "M.E.", "MBA", "Ph.D"],
    intro:
      "Originally the MBM Engineering College, one of the oldest engineering institutions in the state, now an independent state university.",
    highlights: ["Historic engineering college", "Mining & civil heritage", "Affordable fees"],
    image: campusHeritage,
    sample: { feesLakhMin: 0.7, feesLakhMax: 1.0, avgPackageLpa: 6, highestPackageLpa: 20, placementRate: 70, rating: 3.9, students: 4000, libraryBooks: 90000, studentFacultyRatio: 21, hostel: true },
  },
  {
    slug: "banasthali-vidyapith",
    name: "Banasthali Vidyapith",
    shortName: "Banasthali",
    city: "Banasthali",
    district: "Tonk",
    ownership: "Private",
    kind: "University",
    category: "Deemed University (Women)",
    established: 1935,
    website: "https://www.banasthali.org",
    courseTypes: ["Engineering", "Science", "Arts", "Commerce", "Management", "Law", "Design"],
    programs: ["B.Tech", "B.Sc", "BA", "B.Com", "BBA", "MBA", "LLB", "B.Des", "Ph.D"],
    intro:
      "A fully residential women's university with an integrated 'five-fold' education model, set in a quiet rural campus in Tonk district.",
    highlights: ["Women-only residential campus", "Flying club & aviation", "School-to-PhD under one roof"],
    image: campusAerial,
    sample: { feesLakhMin: 1.2, feesLakhMax: 2.4, avgPackageLpa: 5, highestPackageLpa: 22, placementRate: 70, rating: 4.1, students: 15000, libraryBooks: 300000, studentFacultyRatio: 20, hostel: true },
  },
  {
    slug: "mlsu-udaipur",
    name: "Mohanlal Sukhadia University",
    shortName: "MLSU Udaipur",
    city: "Udaipur",
    district: "Udaipur",
    ownership: "Government",
    kind: "University",
    category: "State University",
    established: 1962,
    website: "https://www.mlsu.ac.in",
    courseTypes: ["Arts", "Science", "Commerce", "Law", "Management"],
    programs: ["BA", "B.Sc", "B.Com", "LLB", "MA", "M.Sc", "M.Com", "Ph.D"],
    intro:
      "A major state university in the lake city of Udaipur serving southern Rajasthan with programs in arts, science, commerce and law.",
    highlights: ["Scenic Udaipur location", "Tribal studies research", "Low state fees"],
    image: campusLibrary,
    sample: { feesLakhMin: 0.1, feesLakhMax: 0.5, avgPackageLpa: 3.5, highestPackageLpa: 10, placementRate: 50, rating: 3.8, students: 20000, libraryBooks: 250000, studentFacultyRatio: 28, hostel: true },
  },
  {
    slug: "central-university-of-rajasthan",
    name: "Central University of Rajasthan",
    shortName: "CURAJ",
    city: "Kishangarh",
    district: "Ajmer",
    ownership: "Government",
    kind: "University",
    category: "Central University",
    established: 2009,
    website: "https://www.curaj.ac.in",
    courseTypes: ["Science", "Arts", "Management", "Commerce"],
    programs: ["Integrated M.Sc", "M.Sc", "MA", "MBA", "B.Voc", "Ph.D"],
    intro:
      "A central university at Bandarsindri near Kishangarh, offering integrated and postgraduate programs on a large, open campus.",
    highlights: ["Central government university", "Integrated programs", "Large open campus"],
    image: campusAerial,
    sample: { feesLakhMin: 0.2, feesLakhMax: 0.6, avgPackageLpa: 5, highestPackageLpa: 14, placementRate: 60, rating: 4.0, students: 3000, libraryBooks: 70000, studentFacultyRatio: 15, hostel: true },
  },
  {
    slug: "amity-university-rajasthan",
    name: "Amity University Rajasthan",
    shortName: "Amity Jaipur",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Private",
    kind: "University",
    category: "Private University",
    established: 2008,
    website: "https://www.amity.edu/jaipur",
    courseTypes: ["Engineering", "Management", "Science", "Law", "Design", "Arts", "Commerce"],
    programs: ["B.Tech", "BBA", "MBA", "BA LLB", "B.Des", "B.Sc", "BJMC", "Ph.D"],
    intro:
      "The Rajasthan campus of the Amity group, located on the Jaipur–Delhi highway with a broad range of undergraduate and postgraduate programs.",
    highlights: ["Broad program portfolio", "Corporate-style campus", "Global campus network"],
    image: campusModern,
    sample: { feesLakhMin: 2.0, feesLakhMax: 3.5, avgPackageLpa: 5, highestPackageLpa: 20, placementRate: 72, rating: 3.9, students: 6000, libraryBooks: 60000, studentFacultyRatio: 18, hostel: true },
  },
  {
    slug: "poornima-university",
    name: "Poornima University",
    shortName: "Poornima University",
    city: "Jaipur",
    district: "Jaipur",
    ownership: "Private",
    kind: "University",
    category: "Private University",
    established: 2012,
    website: "https://www.poornima.edu.in",
    courseTypes: ["Engineering", "Management", "Design", "Science", "Commerce"],
    programs: ["B.Tech", "BCA", "BBA", "B.Des", "B.Arch", "MBA", "M.Tech"],
    intro:
      "A private university at Sitapura, Jaipur, part of the Poornima group of institutions, focused on engineering, design and management.",
    highlights: ["Sitapura industrial area", "Design & architecture", "Startup incubation"],
    image: campusLab,
    sample: { feesLakhMin: 1.3, feesLakhMax: 2.0, avgPackageLpa: 4.5, highestPackageLpa: 18, placementRate: 70, rating: 3.9, students: 5000, libraryBooks: 45000, studentFacultyRatio: 20, hostel: true },
  },
  {
    slug: "gec-ajmer",
    name: "Government Engineering College Ajmer",
    shortName: "GEC Ajmer",
    city: "Ajmer",
    district: "Ajmer",
    ownership: "Government",
    kind: "College",
    category: "Government Engineering College",
    established: 1997,
    website: "https://www.ecajmer.ac.in",
    courseTypes: ["Engineering"],
    programs: ["B.Tech", "M.Tech", "MCA"],
    intro:
      "A government engineering college in Ajmer offering undergraduate and postgraduate engineering programs at state-regulated fees.",
    highlights: ["Government college", "State-level fees", "Core engineering branches"],
    image: campusModern,
    sample: { feesLakhMin: 0.6, feesLakhMax: 0.9, avgPackageLpa: 4.5, highestPackageLpa: 15, placementRate: 62, rating: 3.7, students: 2500, libraryBooks: 35000, studentFacultyRatio: 22, hostel: true },
  },
  {
    slug: "ctae-udaipur",
    name: "College of Technology and Engineering, Udaipur",
    shortName: "CTAE Udaipur",
    city: "Udaipur",
    district: "Udaipur",
    ownership: "Government",
    kind: "College",
    category: "Government Constituent College (MPUAT)",
    established: 1964,
    website: "https://www.ctae.ac.in",
    courseTypes: ["Engineering", "Agriculture"],
    programs: ["B.Tech", "B.Tech Agricultural Engg.", "M.Tech", "Ph.D"],
    intro:
      "A constituent college of Maharana Pratap University of Agriculture and Technology, known for engineering and agricultural engineering.",
    highlights: ["Agri-engineering strength", "University constituent", "Udaipur campus"],
    image: campusLibrary,
    sample: { feesLakhMin: 0.5, feesLakhMax: 0.9, avgPackageLpa: 4.5, highestPackageLpa: 14, placementRate: 60, rating: 3.8, students: 2000, libraryBooks: 50000, studentFacultyRatio: 20, hostel: true },
  },
  {
    slug: "ec-bikaner",
    name: "Government Engineering College Bikaner",
    shortName: "GEC Bikaner",
    city: "Bikaner",
    district: "Bikaner",
    ownership: "Government",
    kind: "College",
    category: "Government Engineering College",
    established: 1999,
    website: "https://www.ecb.ac.in",
    courseTypes: ["Engineering"],
    programs: ["B.Tech", "M.Tech", "MBA", "MCA"],
    intro:
      "A government-run engineering college in Bikaner serving students from the northern desert districts of Rajasthan.",
    highlights: ["Government college", "Desert-region access", "Affordable fees"],
    image: campusLab,
    sample: { feesLakhMin: 0.6, feesLakhMax: 0.9, avgPackageLpa: 4, highestPackageLpa: 12, placementRate: 58, rating: 3.6, students: 2500, libraryBooks: 30000, studentFacultyRatio: 23, hostel: true },
  },
  {
    slug: "iim-udaipur",
    name: "Indian Institute of Management Udaipur",
    shortName: "IIM Udaipur",
    city: "Udaipur",
    district: "Udaipur",
    ownership: "Government",
    kind: "College",
    category: "Institute of National Importance",
    established: 2011,
    website: "https://www.iimu.ac.in",
    courseTypes: ["Management"],
    programs: ["MBA", "MBA (Global Supply Chain)", "Executive MBA", "Ph.D"],
    intro:
      "One of the newer IIMs, located on a hill campus in Balicha, Udaipur, offering flagship MBA and doctoral programs.",
    highlights: ["Flagship MBA", "Hill-side campus", "Research in management"],
    image: heroCampus,
    sample: { feesLakhMin: 9.5, feesLakhMax: 11.5, avgPackageLpa: 22, highestPackageLpa: 60, placementRate: 95, rating: 4.4, students: 900, libraryBooks: 25000, studentFacultyRatio: 12, hostel: true },
  },
  {
    slug: "aiims-jodhpur",
    name: "All India Institute of Medical Sciences, Jodhpur",
    shortName: "AIIMS Jodhpur",
    city: "Jodhpur",
    district: "Jodhpur",
    ownership: "Government",
    kind: "College",
    category: "Institute of National Importance",
    established: 2012,
    website: "https://www.aiimsjodhpur.edu.in",
    courseTypes: ["Medical"],
    programs: ["MBBS", "B.Sc Nursing", "MD/MS", "DM/MCh", "Ph.D"],
    intro:
      "One of the newer AIIMS, combining a medical college and a large teaching hospital in Jodhpur.",
    highlights: ["Teaching hospital", "Very low fees", "Medical research"],
    image: campusLibrary,
    sample: { feesLakhMin: 0.02, feesLakhMax: 0.1, avgPackageLpa: 0, highestPackageLpa: 0, placementRate: 0, rating: 4.5, students: 1500, libraryBooks: 30000, studentFacultyRatio: 8, hostel: true },
  },
];

export const DISTRICTS = Array.from(new Set(INSTITUTIONS.map((i) => i.district))).sort();
export const COURSE_TYPES: CourseType[] = [
  "Engineering",
  "Management",
  "Medical",
  "Science",
  "Arts",
  "Commerce",
  "Law",
  "Design",
  "Agriculture",
];

export const HERO_IMAGE = heroCampus;
export const CAMPUS_IMAGES = { heroCampus, campusModern, campusHeritage, campusLibrary, campusLab, campusAerial };
