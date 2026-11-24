/** DEMO REVIEWS — written for this student project. Not real student opinions. */
export interface Review {
  id: string;
  institutionSlug: string;
  author: string;
  program: string;
  year: string;
  rating: number;
  title: string;
  body: string;
  aspects: { academics: number; campus: number; placements: number; hostel: number };
}

export const REVIEWS: Review[] = [
  { id: "r1", institutionSlug: "iit-jodhpur", author: "Demo Student A", program: "B.Tech CSE", year: "3rd year", rating: 5, title: "Great research exposure", body: "Labs are open late and professors encourage side projects. Campus is far from the city, so plan travel.", aspects: { academics: 5, campus: 5, placements: 4, hostel: 4 } },
  { id: "r2", institutionSlug: "mnit-jaipur", author: "Demo Student B", program: "B.Tech ECE", year: "Final year", rating: 4, title: "Solid NIT with city advantage", body: "Being inside Jaipur helps with internships. Some buildings are old but the faculty are experienced.", aspects: { academics: 4, campus: 4, placements: 4, hostel: 3 } },
  { id: "r3", institutionSlug: "bits-pilani", author: "Demo Student C", program: "B.E. Mechanical", year: "2nd year", rating: 5, title: "Freedom to explore", body: "No attendance pressure and Practice School are the highlights. Pilani is a small town, so campus life is everything.", aspects: { academics: 5, campus: 5, placements: 5, hostel: 4 } },
  { id: "r4", institutionSlug: "jecrc-university", author: "Demo Student D", program: "B.Tech CSE", year: "3rd year", rating: 4, title: "Lots of clubs and events", body: "Good for students who want to be active in tech clubs and fests. Placement prep starts early in 3rd year.", aspects: { academics: 4, campus: 4, placements: 3, hostel: 4 } },
  { id: "r5", institutionSlug: "jecrc-university", author: "Demo Student E", program: "BCA", year: "2nd year", rating: 4, title: "Friendly faculty", body: "Teachers are approachable and labs are well maintained. Canteen could be better.", aspects: { academics: 4, campus: 4, placements: 3, hostel: 3 } },
  { id: "r6", institutionSlug: "manipal-university-jaipur", author: "Demo Student F", program: "B.Des", year: "Final year", rating: 4, title: "Beautiful campus", body: "Studios are spacious and the campus is modern. Fees are on the higher side.", aspects: { academics: 4, campus: 5, placements: 4, hostel: 4 } },
  { id: "r7", institutionSlug: "university-of-rajasthan", author: "Demo Student G", program: "MA History", year: "1st year", rating: 4, title: "Huge library, low fees", body: "The central library is a treasure. Administration can be slow, so start paperwork early.", aspects: { academics: 4, campus: 4, placements: 2, hostel: 3 } },
  { id: "r8", institutionSlug: "rtu-kota", author: "Demo Student H", program: "B.Tech Electrical", year: "3rd year", rating: 3, title: "Affordable but self-driven", body: "You need to push yourself for placements. Kota's study culture helps stay focused.", aspects: { academics: 3, campus: 3, placements: 3, hostel: 3 } },
  { id: "r9", institutionSlug: "banasthali-vidyapith", author: "Demo Student I", program: "B.Tech IT", year: "Final year", rating: 4, title: "Safe and disciplined", body: "A very safe residential environment with strict rules. Great sense of community among students.", aspects: { academics: 4, campus: 5, placements: 4, hostel: 4 } },
  { id: "r10", institutionSlug: "lnmiit-jaipur", author: "Demo Student J", program: "B.Tech CCE", year: "2nd year", rating: 4, title: "Strong coding culture", body: "Competitive programming clubs are very active. Campus is small but green and calm.", aspects: { academics: 4, campus: 4, placements: 4, hostel: 4 } },
  { id: "r11", institutionSlug: "iim-udaipur", author: "Demo Student K", program: "MBA", year: "1st year", rating: 5, title: "Intense and rewarding", body: "Rigorous coursework and a stunning hill campus. Expect very little free time in term one.", aspects: { academics: 5, campus: 5, placements: 5, hostel: 4 } },
  { id: "r12", institutionSlug: "mlsu-udaipur", author: "Demo Student L", program: "B.Sc", year: "3rd year", rating: 3, title: "Good for academics", body: "Departments are decent and fees are low. Placement support is limited, so plan for higher studies.", aspects: { academics: 4, campus: 3, placements: 2, hostel: 3 } },
];
