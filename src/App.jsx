import React, { useState, useEffect, useMemo } from "react";
import {
  LayoutDashboard, Users, Stethoscope, Building2, Search, Bell,
  ChevronRight, Plus, X, Phone, MapPin, Clock, Activity,
  UserCircle2, ShieldCheck, ClipboardList, BedDouble,
  CalendarDays, LayoutGrid, List, FlaskConical, HeartPulse,
  Pill, ChevronLeft, Syringe, PackageSearch, Siren, Scissors,
  AlertTriangle, Receipt, UserCog, BarChart3, CheckCircle2, XCircle,
  TrendingUp, FileText, Settings, Menu, ImagePlus, LogOut
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, CartesianGrid, LineChart, Line
} from "recharts";

/* ---------------------------------------------------------
   TOKENS
--------------------------------------------------------- */
const INK = "#101828";
const SUB = "#5B6472";
const LINE = "#E6E8EC";
const ACCENT = "#2563EB";
const ACCENT_SOFT = "#EFF4FF";
const BG = "#F6F7F9";
const CARD = "#FFFFFF";
const GOOD = "#16A34A";
const WARN = "#D97706";
const BAD = "#DC2626";
const TODAY_ISO = "2026-07-01";

const DEPARTMENTS = [
  { id: "d1", name: "Cardiology", beds: 20, occupied: 14 },
  { id: "d2", name: "Orthopedics", beds: 16, occupied: 9 },
  { id: "d3", name: "Pediatrics", beds: 18, occupied: 11 },
  { id: "d4", name: "General Medicine", beds: 24, occupied: 17 },
  { id: "d5", name: "Emergency", beds: 12, occupied: 8 },
  { id: "d6", name: "Neurology", beds: 14, occupied: 6 },
];

const DOCTORS = [
  { id: "dr1", name: "Dr. Ayesha Raza", spec: "Cardiologist", dept: "Cardiology", status: "Available", phone: "+92 300 1234567", hours: "9:00 AM – 5:00 PM" },
  { id: "dr2", name: "Dr. Omar Farooq", spec: "Orthopedic Surgeon", dept: "Orthopedics", status: "In Surgery", phone: "+92 300 2345678", hours: "10:00 AM – 6:00 PM" },
  { id: "dr3", name: "Dr. Sana Malik", spec: "Pediatrician", dept: "Pediatrics", status: "Available", phone: "+92 300 3456789", hours: "8:00 AM – 4:00 PM" },
  { id: "dr4", name: "Dr. Bilal Ahmed", spec: "Internist", dept: "General Medicine", spec2: true, status: "Off Duty", phone: "+92 300 4567890", hours: "12:00 PM – 8:00 PM" },
  { id: "dr5", name: "Dr. Hina Siddiqui", spec: "Emergency Physician", dept: "Emergency", status: "Available", phone: "+92 300 5678901", hours: "24/7 Rotation" },
  { id: "dr6", name: "Dr. Fahad Qureshi", spec: "Neurologist", dept: "Neurology", status: "Available", phone: "+92 300 6789012", hours: "9:00 AM – 3:00 PM" },
  { id: "dr7", name: "Dr. Maryam Iqbal", spec: "Cardiologist", dept: "Cardiology", status: "In Surgery", phone: "+92 300 7890123", hours: "9:00 AM – 5:00 PM" },
  { id: "dr8", name: "Dr. Usman Tariq", spec: "General Physician", dept: "General Medicine", status: "Available", phone: "+92 300 8901234", hours: "10:00 AM – 7:00 PM" },
];

const FIRST = ["Ahmed","Sara","Ali","Zainab","Hassan","Fatima","Bilal","Ayesha","Umar","Mahnoor","Hamza","Areeba","Zeeshan","Sana","Danish","Iqra","Kamran","Nida","Faisal","Rabia","Waqas","Amina","Tariq","Sadia","Adeel","Noor","Salman","Hira","Junaid","Mehreen","Rizwan","Anum","Shahzad","Laiba","Imran","Sidra","Naveed","Farah","Asad","Komal"];
const LAST = ["Khan","Malik","Ahmed","Raza","Sheikh","Farooq","Siddiqui","Iqbal","Qureshi","Tariq","Baig","Hussain","Chaudhry","Abbasi","Javed"];

function makePatients() {
  const statuses = ["Outpatient", "Admitted", "Discharged"];
  const allergyOptions = ["No known allergies", "Penicillin", "Sulfa drugs", "Peanuts", "Latex", "Aspirin"];
  const chronicOptions = ["None", "Hypertension", "Type 2 Diabetes", "Asthma", "Hypothyroidism", "Chronic back pain"];
  const surgeryOptions = ["None", "Appendectomy (2019)", "C-section (2021)", "Knee arthroscopy (2017)", "Gallbladder removal (2020)"];
  const familyHistOptions = ["No significant family history", "Family history of heart disease", "Family history of diabetes", "Family history of cancer"];
  const referrers = ["Self-referred", "Dr. Kamran Ali (Family Physician)", "City Clinic", "Referred by another hospital"];
  const out = [];
  for (let i = 0; i < 40; i++) {
    const dept = DEPARTMENTS[i % DEPARTMENTS.length];
    const doc = DOCTORS.filter(d => d.dept === dept.name)[0] || DOCTORS[i % DOCTORS.length];
    const status = statuses[(i * 3 + 1) % statuses.length];
    out.push({
      id: "P" + String(1000 + i),
      name: `${FIRST[i % FIRST.length]} ${LAST[(i * 2) % LAST.length]}`,
      age: 4 + ((i * 7) % 76),
      gender: i % 2 === 0 ? "Male" : "Female",
      contact: `+92 3${(10 + i) % 90}${1000000 + i * 137}`,
      dept: dept.name,
      doctor: doc.name,
      admissionType: status === "Discharged" ? (i % 2 === 0 ? "Inpatient" : "Outpatient") : (status === "Admitted" ? "Inpatient" : "Outpatient"),
      status,
      address: `House ${12 + i}, Block ${1 + (i % 9)}, Karachi`,
      emergencyContact: `${FIRST[(i + 5) % FIRST.length]} ${LAST[(i + 3) % LAST.length]} — +92 3${(20 + i) % 90}${2000000 + i * 91}`,
      notes: i % 4 === 0
        ? "History of hypertension. Regular follow-up advised."
        : i % 4 === 1
        ? "Post-operative recovery, no complications reported."
        : i % 4 === 2
        ? "Routine check-up. No significant findings."
        : "Under observation, responding well to treatment.",
      allergies: allergyOptions[i % allergyOptions.length],
      chronicConditions: chronicOptions[(i * 2) % chronicOptions.length],
      currentMedications: chronicOptions[(i * 2) % chronicOptions.length] !== "None" ? "As prescribed for ongoing condition" : "None",
      pastSurgeries: surgeryOptions[(i * 3) % surgeryOptions.length],
      familyHistory: familyHistOptions[i % familyHistOptions.length],
      referringPhysician: referrers[i % referrers.length],
      insurer: INSURERS[i % INSURERS.length],
      policyNumber: INSURERS[i % INSURERS.length] === "Self-Pay (No Insurance)" ? "" : `POL-${100000 + i * 37}`,
    });
  }
  return out;
}
const INSURERS = ["State Life Health", "EFU Health", "Jubilee Insurance", "Self-Pay (No Insurance)"];
const PATIENTS = makePatients();

/* ---------- Vitals & prescriptions, keyed by patient id ---------- */
function makeVitals(p, i) {
  const rows = [];
  const visits = 1 + (i % 3);
  for (let v = 0; v < visits; v++) {
    rows.push({
      date: `Jun ${28 - v * 6 - (i % 5)}, 2026`,
      bp: `${110 + ((i + v * 7) % 30)}/${70 + ((i + v * 5) % 15)}`,
      temp: (36.4 + ((i + v) % 8) * 0.15).toFixed(1) + " °C",
      pulse: 62 + ((i + v * 3) % 30) + " bpm",
      weight: (48 + ((i * 2 + v) % 45)) + " kg",
    });
  }
  return rows;
}
function makePrescriptions(p, i) {
  const meds = ["Amoxicillin 500mg", "Paracetamol 500mg", "Atorvastatin 10mg", "Metformin 500mg", "Omeprazole 20mg", "Losartan 50mg"];
  const count = 1 + (i % 3);
  const out = [];
  for (let m = 0; m < count; m++) {
    out.push({
      med: meds[(i + m * 3) % meds.length],
      dosage: ["Once daily", "Twice daily", "Every 8 hours", "Before meals"][(i + m) % 4],
      duration: [`${5 + (i % 3) * 2} days`, "2 weeks", "1 month", "Ongoing"][(i + m) % 4],
      prescribedBy: p.doctor,
    });
  }
  return out;
}
PATIENTS.forEach((p, i) => {
  p.vitals = makeVitals(p, i);
  p.prescriptions = makePrescriptions(p, i);
});

/* ---------- Appointments ---------- */
const APPT_STATUSES = ["Scheduled", "In Progress", "Completed", "Cancelled"];
function makeAppointments() {
  const reasons = ["Follow-up consultation", "Routine check-up", "Post-op review", "New symptom evaluation", "Lab results discussion", "Medication review", "Annual physical", "Specialist referral"];
  const times = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM"];
  const dayOffsets = [-2, -1, 0, 0, 0, 1, 1, 2, 3];
  const out = [];
  for (let i = 0; i < 30; i++) {
    const p = PATIENTS[(i * 3) % PATIENTS.length];
    const dOff = dayOffsets[i % dayOffsets.length];
    const d = new Date(2026, 6, 1 + dOff);
    let status;
    if (dOff < 0) status = i % 6 === 0 ? "Cancelled" : "Completed";
    else if (dOff === 0) status = APPT_STATUSES[i % 4];
    else status = "Scheduled";
    out.push({
      id: "A" + (2000 + i),
      patient: p.name,
      patientId: p.id,
      doctor: p.doctor,
      dept: p.dept,
      date: d.toISOString().slice(0, 10),
      dateLabel: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      time: times[i % times.length],
      reason: reasons[i % reasons.length],
      status,
    });
  }
  return out;
}
const APPOINTMENTS = makeAppointments();

/* ---------- Lab & Diagnostics ---------- */
const LAB_STATUSES = ["Pending", "In Progress", "Completed"];
function makeLabOrders() {
  const tests = ["Complete Blood Count (CBC)", "Lipid Profile", "Blood Glucose (Fasting)", "Liver Function Test", "Kidney Function Test", "Chest X-Ray", "ECG", "Thyroid Panel (TSH)", "Urinalysis", "MRI — Lumbar Spine"];
  const out = [];
  for (let i = 0; i < 18; i++) {
    const p = PATIENTS[(i * 5 + 2) % PATIENTS.length];
    const status = LAB_STATUSES[i % 3];
    out.push({
      id: "L" + (3000 + i),
      patient: p.name,
      patientId: p.id,
      doctor: p.doctor,
      test: tests[i % tests.length],
      orderedDate: `Jun ${20 + (i % 10)}, 2026`,
      status,
      result: status === "Completed" ? "Within normal range" : "—",
    });
  }
  return out;
}
const LAB_ORDERS = makeLabOrders();

/* ---------- Wards & Beds ---------- */
// Real, explicit bed assignments (which specific bed number a patient occupies),
// not just a re-derived count. This is what makes manual bed picking meaningful —
// it has to persist as actual data, not be recalculated fresh every render.
function makeBedAssignments() {
  const assignments = [];
  DEPARTMENTS.forEach(d => {
    const admitted = PATIENTS.filter(p => p.dept === d.name && p.status === "Admitted");
    for (let b = 0; b < d.occupied && b < admitted.length; b++) {
      assignments.push({ dept: d.name, bedNumber: b + 1, patientId: admitted[b].id, patientName: admitted[b].name });
    }
  });
  return assignments;
}
const BED_ASSIGNMENTS_SEED = makeBedAssignments();

/* ---------- OT Scheduling ---------- */
const OT_STATUSES = ["Scheduled", "In Progress", "Completed"];
function makeOTSchedule() {
  const procedures = ["Appendectomy", "Knee Replacement", "Cataract Surgery", "Gallbladder Removal", "Spinal Fusion", "Cesarean Section", "Hernia Repair", "Angioplasty"];
  const rooms = ["OT-1", "OT-2", "OT-3"];
  const surgeons = DOCTORS.filter(d => ["Orthopedic Surgeon", "Cardiologist", "Emergency Physician", "General Physician"].includes(d.spec));
  const out = [];
  for (let i = 0; i < 10; i++) {
    const p = PATIENTS[(i * 6 + 3) % PATIENTS.length];
    const surgeon = surgeons[i % surgeons.length] || DOCTORS[i % DOCTORS.length];
    out.push({
      id: "OT" + (4000 + i),
      patient: p.name,
      procedure: procedures[i % procedures.length],
      surgeon: surgeon.name,
      room: rooms[i % rooms.length],
      date: `Jul ${1 + (i % 6)}, 2026`,
      time: ["08:00 AM", "10:30 AM", "01:00 PM", "03:30 PM"][i % 4],
      status: i < 3 ? "Completed" : i < 5 ? "In Progress" : "Scheduled",
    });
  }
  return out;
}
const OT_SCHEDULE = makeOTSchedule();

/* ---------- Pharmacy ---------- */
function makePharmacy() {
  const items = [
    ["Paracetamol 500mg", "Analgesic", 320, 2.5, "Dec 2026"],
    ["Amoxicillin 500mg", "Antibiotic", 45, 6.0, "Mar 2027"],
    ["Atorvastatin 10mg", "Statin", 180, 8.2, "Aug 2026"],
    ["Metformin 500mg", "Antidiabetic", 12, 4.1, "Oct 2026"],
    ["Omeprazole 20mg", "Antacid", 200, 5.5, "Jan 2027"],
    ["Losartan 50mg", "Antihypertensive", 0, 7.0, "Jun 2026"],
    ["Insulin Glargine", "Antidiabetic", 60, 22.0, "Sep 2026"],
    ["Ibuprofen 400mg", "Analgesic", 8, 3.0, "Nov 2026"],
    ["Azithromycin 250mg", "Antibiotic", 95, 9.5, "Feb 2027"],
    ["Salbutamol Inhaler", "Bronchodilator", 40, 15.0, "Apr 2027"],
    ["Cetirizine 10mg", "Antihistamine", 150, 2.0, "Jul 2027"],
    ["Ceftriaxone Injection", "Antibiotic", 5, 18.0, "May 2026"],
    ["Aspirin 75mg", "Antiplatelet", 210, 1.8, "Dec 2026"],
    ["Diazepam 5mg", "Sedative", 30, 4.5, "Aug 2027"],
    ["Normal Saline IV", "IV Fluid", 75, 3.2, "Jan 2028"],
  ];
  return items.map(([name, category, qty, price, exp], i) => ({
    id: "M" + (5000 + i), name, category, qty, price, expiry: exp,
    status: qty === 0 ? "Out of Stock" : qty < 20 ? "Low Stock" : "In Stock",
  }));
}
const PHARMACY = makePharmacy();

/* ---------- Ambulance ---------- */
function makeAmbulances() {
  return [
    { id: "AMB-01", driver: "Nasir Baloch", status: "Available", location: "Hospital Bay 1", contact: "+92 300 1112233" },
    { id: "AMB-02", driver: "Yasir Mehmood", status: "On Call", location: "En route — Gulshan Block 5", contact: "+92 300 2223344" },
    { id: "AMB-03", driver: "Kashif Nawaz", status: "Available", location: "Hospital Bay 2", contact: "+92 300 3334455" },
    { id: "AMB-04", driver: "Rashid Latif", status: "Maintenance", location: "Service Garage", contact: "+92 300 4445566" },
  ];
}
const AMBULANCES = makeAmbulances();

/* ---------- Billing & Invoicing ---------- */
const PAY_STATUSES = ["Paid", "Pending", "Overdue", "Open"];
const SERVICE_CATALOG = [
  { name: "Consultation Fee", price: 30 },
  { name: "Room Charges (per day)", price: 80 },
  { name: "Lab Tests", price: 45 },
  { name: "Medication", price: 25 },
  { name: "Surgery Fee", price: 600 },
  { name: "Nursing Care", price: 40 },
];
function makeInvoices() {
  const out = [];
  for (let i = 0; i < 22; i++) {
    const p = PATIENTS[(i * 4 + 1) % PATIENTS.length];
    const lineCount = 1 + (i % 3);
    const items = [];
    for (let l = 0; l < lineCount; l++) items.push(SERVICE_CATALOG[(i + l) % SERVICE_CATALOG.length]);
    const total = items.reduce((s, it) => s + it.price, 0);
    const insurer = INSURERS[i % INSURERS.length];
    const status = PAY_STATUSES[i % 3];
    out.push({
      id: "INV" + (6000 + i),
      patient: p.name,
      patientId: p.id,
      date: `Jun ${1 + (i % 28)}, 2026`,
      items,
      total,
      status,
      insurer,
      claimStatus: insurer === "Self-Pay (No Insurance)" ? "N/A" : (i % 4 === 0 ? "Approved" : i % 4 === 1 ? "Submitted" : i % 4 === 2 ? "Under Review" : "Rejected"),
    });
  }
  return out;
}
const INVOICES = makeInvoices();
const REVENUE_TREND = [
  { month: "Jan", revenue: 18400 }, { month: "Feb", revenue: 21200 }, { month: "Mar", revenue: 19800 },
  { month: "Apr", revenue: 24500 }, { month: "May", revenue: 27100 }, { month: "Jun", revenue: 25900 },
];

/* ---------- Staff & HR ---------- */
function makeStaff() {
  const roles = ["Nurse", "Receptionist", "Technician", "Admin Assistant", "Pharmacist"];
  const shifts = ["Morning", "Evening", "Night"];
  const out = [];
  for (let i = 0; i < 10; i++) {
    const dept = DEPARTMENTS[i % DEPARTMENTS.length];
    out.push({
      id: "S" + (7000 + i),
      name: `${FIRST[(i + 12) % FIRST.length]} ${LAST[(i + 6) % LAST.length]}`,
      role: roles[i % roles.length],
      dept: dept.name,
      contact: `+92 3${(40 + i) % 90}${3000000 + i * 173}`,
      shift: shifts[i % shifts.length],
    });
  }
  return out;
}
const STAFF = makeStaff();

/* ---------- Staff Accounts (for PIN login) ---------- */
function makeStaffAccounts() {
  return [
    { id: "acc-admin", name: "Hospital Admin", role: "Admin", pin: "1234", doctorName: null },
    { id: "acc-reception", name: "Front Desk", role: "Receptionist", pin: "1234", doctorName: null },
    ...DOCTORS.map(d => ({ id: "acc-" + d.id, name: d.name, role: "Doctor", pin: "1234", doctorName: d.name })),
  ];
}
const STAFF_ACCOUNTS = makeStaffAccounts();

const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function makeAttendance() {
  const map = {};
  STAFF.forEach((s, i) => {
    map[s.id] = WEEK_DAYS.map((_, d) => (i + d) % 9 !== 0);
  });
  return map;
}
const ATTENDANCE = makeAttendance();

function makeLeaveRequests() {
  const reasons = ["Sick Leave", "Annual Leave", "Emergency Leave", "Maternity/Paternity Leave"];
  return STAFF.slice(0, 5).map((s, i) => ({
    id: "LV" + (8000 + i),
    staff: s.name,
    role: s.role,
    reason: reasons[i % reasons.length],
    from: `Jul ${3 + i}, 2026`,
    to: `Jul ${4 + i}, 2026`,
    status: i < 2 ? "Pending" : i === 2 ? "Approved" : "Rejected",
  }));
}
const LEAVE_REQUESTS = makeLeaveRequests();

/* ---------- Reports ---------- */
const ADMISSION_TREND = [
  { month: "Jan", admissions: 62 }, { month: "Feb", admissions: 71 }, { month: "Mar", admissions: 65 },
  { month: "Apr", admissions: 80 }, { month: "May", admissions: 88 }, { month: "Jun", admissions: 84 },
];
function makeDoctorPerformance() {
  return DOCTORS.map(d => ({
    name: d.name.replace("Dr. ", ""),
    completed: appointments => appointments.filter(a => a.doctor === d.name && a.status === "Completed").length,
  }));
}

const STATUS_COLOR = {
  Available: GOOD, "In Surgery": WARN, "Off Duty": SUB,
  Outpatient: ACCENT, Admitted: WARN, Discharged: GOOD,
  Scheduled: ACCENT, "In Progress": WARN, Completed: GOOD, Cancelled: BAD,
  Pending: WARN, "In Stock": GOOD, "Low Stock": WARN, "Out of Stock": BAD,
  "On Call": WARN, Maintenance: SUB,
  Paid: GOOD, Overdue: BAD, Open: ACCENT,
  Approved: GOOD, Submitted: ACCENT, "Under Review": WARN, Rejected: BAD, "N/A": SUB,
};

function Tag({ label }) {
  const c = STATUS_COLOR[label] || SUB;
  return (
    <span style={{
      fontSize: 12, fontWeight: 600, color: c, background: c + "1A",
      padding: "3px 9px", borderRadius: 20, whiteSpace: "nowrap",
    }}>{label}</span>
  );
}

function StatusSelect({ value, options, onChange, compact }) {
  const c = STATUS_COLOR[value] || SUB;
  return (
    <select value={value} onChange={e => onChange(e.target.value)} style={{
      fontSize: compact ? 12 : 12.5, fontWeight: 700, color: c, background: c + "16",
      border: `1px solid ${c}40`, borderRadius: 8, padding: compact ? "4px 8px" : "6px 10px",
      cursor: "pointer", outline: "none", appearance: "none", WebkitAppearance: "none",
    }}>
      {options.map(o => <option key={o} value={o} style={{ color: INK, background: "white" }}>{o}</option>)}
    </select>
  );
}

function KPI({ icon, label, value, sub }) {
  return (
    <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: "18px 20px", flex: 1, minWidth: 180 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: ACCENT_SOFT, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {icon}
        </div>
        <span style={{ fontSize: 13, color: SUB, fontWeight: 500 }}>{label}</span>
      </div>
      <div style={{ fontSize: 26, fontWeight: 700, color: INK, letterSpacing: -0.5 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: SUB, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Crumb({ items }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: SUB, marginBottom: 18 }}>
      {items.map((it, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight size={13} />}
          <span style={{ color: i === items.length - 1 ? INK : SUB, fontWeight: i === items.length - 1 ? 600 : 400 }}>{it}</span>
        </React.Fragment>
      ))}
    </div>
  );
}

function FieldRow({ label, value }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${LINE}` }}>
      <span style={{ color: SUB, fontSize: 13 }}>{label}</span>
      <span style={{ color: INK, fontSize: 13, fontWeight: 600, textAlign: "right" }}>{value}</span>
    </div>
  );
}

/* ---------------------------------------------------------
   MODAL — Add record
--------------------------------------------------------- */
function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(16,24,40,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: 20 }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{ background: CARD, borderRadius: 16, width: 480, maxWidth: "100%", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(16,24,40,0.25)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 22px", borderBottom: `1px solid ${LINE}` }}>
          <span style={{ fontWeight: 700, fontSize: 16, color: INK }}>{title}</span>
          <button onClick={onClose} style={{ border: "none", background: "none", cursor: "pointer", color: SUB }}><X size={20} /></button>
        </div>
        <div style={{ padding: 22 }}>{children}</div>
      </div>
    </div>
  );
}

function TextField({ label, ...props }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <span style={{ fontSize: 12.5, color: SUB, fontWeight: 600, display: "block", marginBottom: 6 }}>{label}</span>
      <input {...props} style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 14, outline: "none", boxSizing: "border-box" }} />
    </label>
  );
}
function SelectField({ label, options, ...props }) {
  return (
    <label style={{ display: "block", marginBottom: 14 }}>
      <span style={{ fontSize: 12.5, color: SUB, fontWeight: 600, display: "block", marginBottom: 6 }}>{label}</span>
      <select {...props} style={{ width: "100%", padding: "9px 12px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 14, outline: "none", background: "white", boxSizing: "border-box" }}>
        {options.map(o => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

/* ---------------------------------------------------------
   MAIN APP
--------------------------------------------------------- */
export default function HospitalERP() {
  const [role, setRole] = useState(null);
  const [currentDoctorName, setCurrentDoctorName] = useState(null);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [staffAccounts, setStaffAccounts] = useState(STAFF_ACCOUNTS);
  const [loginAccount, setLoginAccount] = useState(null);
  const [pinInput, setPinInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [showAddAccount, setShowAddAccount] = useState(false);
  const [nav, setNav] = useState("dashboard");
  const [patients, setPatients] = useState(PATIENTS);
  const [selPatient, setSelPatient] = useState(null);
  const [selDoctor, setSelDoctor] = useState(null);
  const [selDept, setSelDept] = useState(null);
  const [patientTab, setPatientTab] = useState("Overview");
  const [noteDraft, setNoteDraft] = useState("");
  const [vitalsDraft, setVitalsDraft] = useState(null);
  const [showAddRx, setShowAddRx] = useState(false);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const [editingPatient, setEditingPatient] = useState(null);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [editingDept, setEditingDept] = useState(null);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [appointments, setAppointments] = useState(APPOINTMENTS);
  const [apptView, setApptView] = useState("today");
  const [showBookAppt, setShowBookAppt] = useState(false);
  const [calDate, setCalDate] = useState(new Date(2026, 5, 29));

  const [labOrders, setLabOrders] = useState(LAB_ORDERS);
  const [showAddLab, setShowAddLab] = useState(false);

  const [selWard, setSelWard] = useState(null);
  const [selBed, setSelBed] = useState(null);

  const [otSchedule, setOtSchedule] = useState(OT_SCHEDULE);
  const [showBookOT, setShowBookOT] = useState(false);

  const [pharmacy, setPharmacy] = useState(PHARMACY);
  const [showAddMed, setShowAddMed] = useState(false);
  const [dispensingMed, setDispensingMed] = useState(null);

  const [ambulances, setAmbulances] = useState(AMBULANCES);
  const [bedAssignments, setBedAssignments] = useState(BED_ASSIGNMENTS_SEED);
  const [admittingBed, setAdmittingBed] = useState(null); // { dept, bedNumber } when picking a patient to admit

  const [invoices, setInvoices] = useState(INVOICES);
  const [selInvoice, setSelInvoice] = useState(null);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);

  const [staff, setStaff] = useState(STAFF);
  const [attendance] = useState(ATTENDANCE);
  const [leaveRequests, setLeaveRequests] = useState(LEAVE_REQUESTS);
  const [staffTab, setStaffTab] = useState("Directory");
  const [showAddStaff, setShowAddStaff] = useState(false);

  const [hospitalInfo, setHospitalInfo] = useState({
    name: "TechCiko Hospital", address: "123 Medical Lane, Karachi",
    phone: "+92 21 111 222 333", email: "info@techcikohospital.com",
  });
  const [notifOpen, setNotifOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [doctorsList, setDoctorsList] = useState(DOCTORS);
  const [departmentsList, setDepartmentsList] = useState(DEPARTMENTS);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [showAddDept, setShowAddDept] = useState(false);

  /* ---------- PERSISTENCE: load once on mount ---------- */
  useEffect(() => {
    (async () => {
      try {
        const result = await window.storage.get("hospital-data", true);
        if (result && result.value) {
          const d = JSON.parse(result.value);
          if (d.patients) setPatients(d.patients);
          if (d.appointments) setAppointments(d.appointments);
          if (d.labOrders) setLabOrders(d.labOrders);
          if (d.otSchedule) setOtSchedule(d.otSchedule);
          if (d.pharmacy) setPharmacy(d.pharmacy);
          if (d.ambulances) setAmbulances(d.ambulances);
          if (d.invoices) setInvoices(d.invoices);
          if (d.staff) setStaff(d.staff);
          if (d.leaveRequests) setLeaveRequests(d.leaveRequests);
          if (d.hospitalInfo) setHospitalInfo(d.hospitalInfo);
          if (d.doctorsList) setDoctorsList(d.doctorsList);
          if (d.departmentsList) setDepartmentsList(d.departmentsList);
          if (d.staffAccounts) setStaffAccounts(d.staffAccounts);
          if (d.bedAssignments) setBedAssignments(d.bedAssignments);
        }
      } catch (e) {
        // No saved data yet — first run. We'll write the seed data on the first save below.
      }
      setDataLoaded(true);
    })();
  }, []);

  /* ---------- PERSISTENCE: save on any change (after initial load) ---------- */
  useEffect(() => {
    if (!dataLoaded) return;
    const payload = {
      patients, appointments, labOrders, otSchedule, pharmacy, ambulances,
      invoices, staff, leaveRequests, hospitalInfo, doctorsList, departmentsList, staffAccounts, bedAssignments,
    };
    const t = setTimeout(() => {
      window.storage.set("hospital-data", JSON.stringify(payload), true)
        .then(() => setSaveError(false))
        .catch(() => setSaveError(true));
    }, 400); // small debounce so rapid edits don't fire a save per keystroke
    return () => clearTimeout(t);
  }, [dataLoaded, patients, appointments, labOrders, otSchedule, pharmacy, ambulances, invoices, staff, leaveRequests, hospitalInfo, doctorsList, departmentsList, staffAccounts, bedAssignments]);

  const menu = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["Admin", "Doctor", "Receptionist"], section: "Overview" },
    { key: "patients", label: "Patients", icon: Users, roles: ["Admin", "Doctor", "Receptionist"], section: "Patient Care" },
    { key: "appointments", label: "Appointments", icon: CalendarDays, roles: ["Admin", "Doctor", "Receptionist"], section: "Patient Care" },
    { key: "doctors", label: "Doctors", icon: Stethoscope, roles: ["Admin", "Doctor", "Receptionist"], section: "Patient Care" },
    { key: "lab", label: "Lab & Diagnostics", icon: FlaskConical, roles: ["Admin", "Doctor"], section: "Patient Care" },
    { key: "wards", label: "Wards & Beds", icon: BedDouble, roles: ["Admin", "Doctor", "Receptionist"], section: "Patient Care" },
    { key: "ot", label: "OT Scheduling", icon: Scissors, roles: ["Admin", "Doctor"], section: "Patient Care" },
    { key: "pharmacy", label: "Pharmacy", icon: Pill, roles: ["Admin", "Doctor"], section: "Operations" },
    { key: "ambulance", label: "Ambulance", icon: Siren, roles: ["Admin", "Receptionist"], section: "Operations" },
    { key: "billing", label: "Billing", icon: Receipt, roles: ["Admin", "Receptionist"], section: "Business" },
    { key: "staff", label: "Staff & HR", icon: UserCog, roles: ["Admin"], section: "Business" },
    { key: "reports", label: "Reports", icon: BarChart3, roles: ["Admin"], section: "Business" },
    { key: "departments", label: "Departments", icon: Building2, roles: ["Admin"], section: "Administration" },
    { key: "settings", label: "Settings", icon: Settings, roles: ["Admin"], section: "Administration" },
  ];

  /* ---- LOADING GATE — wait for real saved data before rendering anything ---- */
  if (!dataLoaded) {
    return (
      <div style={{ minHeight: 640, background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Activity size={20} color="white" />
          </div>
          <span style={{ color: SUB, fontSize: 13 }}>Loading hospital data…</span>
        </div>
      </div>
    );
  }

  /* ---- LOGIN: pick your account ---- */
  if (!role && !loginAccount) {
    return (
      <div style={{ minHeight: 640, background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ background: CARD, borderRadius: 20, padding: 36, width: 400, boxShadow: "0 20px 50px rgba(16,24,40,0.10)", border: `1px solid ${LINE}` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <div style={{ width: 38, height: 38, borderRadius: 10, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Activity size={20} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 18, color: INK }}>TechCiko Hospital ERP</span>
          </div>
          <p style={{ color: SUB, fontSize: 13, margin: "6px 0 20px" }}>Select your account to sign in.</p>
          <div style={{ maxHeight: 320, overflowY: "auto", marginBottom: 4 }}>
            {["Admin", "Receptionist", "Doctor"].map(sectionRole => {
              const accts = staffAccounts.filter(a => a.role === sectionRole);
              if (accts.length === 0) return null;
              return (
                <div key={sectionRole} style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.4, margin: "8px 2px 6px" }}>{sectionRole}</div>
                  {accts.map(a => (
                    <button key={a.id} onClick={() => { setLoginAccount(a); setPinInput(""); setLoginError(""); }} style={{
                      width: "100%", padding: "10px 14px", marginBottom: 6, borderRadius: 10,
                      border: `1px solid ${LINE}`, background: "white", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, fontWeight: 600, color: INK, textAlign: "left",
                    }}
                      onMouseEnter={e => { e.currentTarget.style.borderColor = ACCENT; e.currentTarget.style.background = ACCENT_SOFT; }}
                      onMouseLeave={e => { e.currentTarget.style.borderColor = LINE; e.currentTarget.style.background = "white"; }}
                    >
                      <div style={{ width: 28, height: 28, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11, flexShrink: 0 }}>
                        {a.name.split(" ").slice(-1)[0][0]}
                      </div>
                      <span>{a.name}</span>
                      <ChevronRight size={15} color={SUB} style={{ marginLeft: "auto" }} />
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
          <p style={{ color: SUB, fontSize: 11, marginTop: 6, textAlign: "center" }}>Every account uses PIN <b>1234</b> in this demo. Admin can manage accounts and PINs from Settings.</p>
        </div>
      </div>
    );
  }

  /* ---- LOGIN: enter PIN for the selected account ---- */
  if (loginAccount) {
    const tryLogin = () => {
      if (pinInput === loginAccount.pin) {
        setRole(loginAccount.role);
        setCurrentDoctorName(loginAccount.doctorName || null);
        setLoginAccount(null);
        setPinInput("");
      } else {
        setLoginError("Incorrect PIN. Try again.");
        setPinInput("");
      }
    };
    return (
      <div style={{ minHeight: 640, background: BG, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Inter, system-ui, sans-serif" }}>
        <div style={{ background: CARD, borderRadius: 20, padding: 36, width: 360, boxShadow: "0 20px 50px rgba(16,24,40,0.10)", border: `1px solid ${LINE}`, textAlign: "center" }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, margin: "0 auto 14px" }}>
            {loginAccount.name.split(" ").slice(-1)[0][0]}
          </div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 2 }}>{loginAccount.name}</div>
          <div style={{ fontSize: 12.5, color: SUB, marginBottom: 20 }}>{loginAccount.role}</div>
          <input
            type="password" inputMode="numeric" maxLength={4} autoFocus
            value={pinInput}
            onChange={e => setPinInput(e.target.value.replace(/[^0-9]/g, ""))}
            onKeyDown={e => { if (e.key === "Enter" && pinInput.length === 4) tryLogin(); }}
            placeholder="Enter 4-digit PIN"
            style={{ width: "100%", textAlign: "center", fontSize: 20, letterSpacing: 8, padding: "12px 0", borderRadius: 10, border: `1px solid ${loginError ? BAD : LINE}`, outline: "none", marginBottom: 10, boxSizing: "border-box" }}
          />
          {loginError && <div style={{ color: BAD, fontSize: 12, marginBottom: 10 }}>{loginError}</div>}
          <button onClick={tryLogin} disabled={pinInput.length !== 4} style={{
            width: "100%", padding: "11px 0", borderRadius: 10, border: "none",
            background: pinInput.length === 4 ? ACCENT : LINE, color: pinInput.length === 4 ? "white" : SUB,
            fontWeight: 700, fontSize: 13.5, cursor: pinInput.length === 4 ? "pointer" : "default", marginBottom: 10,
          }}>Sign In</button>
          <button onClick={() => { setLoginAccount(null); setPinInput(""); setLoginError(""); }} style={{ background: "none", border: "none", color: SUB, fontSize: 12.5, cursor: "pointer", padding: 0 }}>← Back to accounts</button>
        </div>
      </div>
    );
  }

  const filteredPatients = patients.filter(p => {
    if (role === "Doctor" && currentDoctorName && p.doctor !== currentDoctorName) return false;
    if (deptFilter !== "All" && p.dept !== deptFilter) return false;
    if (statusFilter !== "All" && p.status !== statusFilter) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const visibleMenu = menu.filter(m => m.roles.includes(role));
  const deptChartData = departmentsList.map(d => ({ name: d.name.split(" ")[0], value: patients.filter(p => p.dept === d.name).length }));
  const genderData = [
    { name: "Male", value: patients.filter(p => p.gender === "Male").length, color: ACCENT },
    { name: "Female", value: patients.filter(p => p.gender === "Female").length, color: "#F472B6" },
  ];
  const doctorPerfData = doctorsList.map(d => ({
    name: d.name.replace("Dr. ", "").split(" ")[0],
    completed: appointments.filter(a => a.doctor === d.name && a.status === "Completed").length,
  }));
  const revenueByDept = departmentsList.map(d => {
    const deptPatientIds = new Set(patients.filter(p => p.dept === d.name).map(p => p.id));
    const rev = invoices.filter(inv => deptPatientIds.has(inv.patientId)).reduce((s, inv) => s + inv.total, 0);
    return { name: d.name.split(" ")[0], revenue: rev };
  });

  /* ---------- LIVE occupancy — derived from real bed assignments, not a frozen seed snapshot ---------- */
  const departmentsWithOccupancy = departmentsList.map(d => ({
    ...d,
    occupied: bedAssignments.filter(b => b.dept === d.name).length,
  }));
  const liveWards = departmentsWithOccupancy.map(d => {
    const bedsList = [];
    for (let i = 1; i <= d.beds; i++) {
      const a = bedAssignments.find(x => x.dept === d.name && x.bedNumber === i);
      bedsList.push({ number: i, occupied: !!a, patient: a ? a.patientName : null, patientId: a ? a.patientId : null });
    }
    return { ...d, bedsList };
  });

  /* ---------- Auto-invoicing — every billable action appends to the patient's open visit invoice ---------- */
  const findOpenInvoice = (patientId, preferType) => {
    const open = invoices.filter(i => i.patientId === patientId && i.status === "Open");
    if (preferType) {
      const match = open.find(i => i.visitType === preferType);
      if (match) return match;
    }
    return open.find(i => i.visitType === "Admission") || open.find(i => i.visitType === "OPD") || open[0] || null;
  };
  const addChargeToInvoice = (patientId, patientName, item, opts = {}) => {
    if (!patientId) return;
    const existing = findOpenInvoice(patientId, opts.preferType);
    if (existing) {
      setInvoices(invoices.map(i => i.id === existing.id ? { ...i, items: [...i.items, item], total: i.total + item.price } : i));
      return existing.id;
    }
    const newInv = {
      id: "INV" + (6000 + invoices.length) + "-" + Math.floor(Math.random() * 900 + 100),
      patient: patientName, patientId,
      date: "Jul 1, 2026",
      items: [item], total: item.price,
      status: "Open", visitType: opts.visitType || "OPD",
      insurer: null, claimStatus: "N/A",
      apptId: opts.apptId || null,
    };
    setInvoices([newInv, ...invoices]);
    return newInv.id;
  };

  const myTodayAppts = role === "Doctor" && currentDoctorName
    ? appointments.filter(a => a.doctor === currentDoctorName && a.date === TODAY_ISO && a.status !== "Cancelled")
    : appointments.filter(a => a.date === TODAY_ISO && a.status !== "Cancelled");
  const canSeePharmacy = role === "Admin" || role === "Doctor";
  const notifications = [
    ...(canSeePharmacy ? pharmacy.filter(m => m.status === "Low Stock").map(m => ({ text: `Low stock: ${m.name} (${m.qty} left)`, tone: WARN })) : []),
    ...(canSeePharmacy ? pharmacy.filter(m => m.status === "Out of Stock").map(m => ({ text: `Out of stock: ${m.name}`, tone: BAD })) : []),
    { text: role === "Doctor" ? `${myTodayAppts.length} of your appointments today` : `${myTodayAppts.length} appointments scheduled today`, tone: ACCENT },
    ...(role === "Admin" ? [{ text: `${leaveRequests.filter(l => l.status === "Pending").length} leave requests awaiting approval`, tone: SUB }] : []),
  ];

  const searchablePatients = role === "Doctor" && currentDoctorName
    ? patients.filter(p => p.doctor === currentDoctorName)
    : patients;
  const searchResults = globalQuery.trim().length > 0 ? [
    ...searchablePatients.filter(p => p.name.toLowerCase().includes(globalQuery.toLowerCase())).slice(0, 4).map(p => ({ type: "Patient", label: p.name, sub: p.dept, action: () => { setNav("patients"); setSelPatient(p); setPatientTab("Overview"); } })),
    ...doctorsList.filter(d => d.name.toLowerCase().includes(globalQuery.toLowerCase())).slice(0, 4).map(d => ({ type: "Doctor", label: d.name, sub: d.spec, action: () => { setNav("doctors"); setSelDoctor(d); } })),
  ] : [];

  const crumb = (...items) => <Crumb items={items} />;

  return (
    <div style={{ display: "flex", minHeight: 640, background: BG, fontFamily: "Inter, system-ui, sans-serif", fontSize: 14, color: INK, position: "relative", overflow: "hidden" }}>
      <style>{`
        @media (max-width: 820px) {
          .tc-sidebar { position: fixed; top: 0; left: 0; height: 100%; z-index: 40; transform: translateX(-100%); transition: transform .2s ease; box-shadow: 8px 0 24px rgba(0,0,0,0.25); }
          .tc-sidebar.open { transform: translateX(0); }
          .tc-hamburger { display: flex !important; }
          .tc-search-box { width: 160px !important; }
          .tc-role-label { display: none; }
        }
        .tc-hamburger { display: none; }
        .tc-overlay { display: none; }
        @media (max-width: 820px) {
          .tc-overlay.show { display: block; position: fixed; inset: 0; background: rgba(16,24,40,0.4); z-index: 35; }
        }
        @media print {
          body * { visibility: hidden; }
          #printable-invoice, #printable-invoice * { visibility: visible; }
          #printable-invoice { position: absolute; top: 0; left: 0; width: 100%; border: none !important; box-shadow: none !important; }
          .no-print { display: none !important; }
        }
      `}</style>

      {sidebarOpen && <div className="tc-overlay show" onClick={() => setSidebarOpen(false)} />}

      {/* SIDEBAR */}
      <div className={"tc-sidebar" + (sidebarOpen ? " open" : "")} style={{ width: 220, background: "#0F1729", color: "white", display: "flex", flexDirection: "column", padding: "20px 14px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "0 8px 22px" }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Activity size={16} color="white" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 14, lineHeight: 1.2 }}>{hospitalInfo.name.split(" ")[0]}<br />Hospital ERP</span>
        </div>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {visibleMenu.map((m, i) => {
            const Icon = m.icon; const active = nav === m.key;
            const showHeader = i === 0 || visibleMenu[i - 1].section !== m.section;
            return (
              <React.Fragment key={m.key}>
                {showHeader && (
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#5C687F", textTransform: "uppercase", letterSpacing: 0.6, padding: "14px 12px 6px" }}>
                    {m.section}
                  </div>
                )}
                <button onClick={() => { setNav(m.key); setSelPatient(null); setSelDoctor(null); setSelDept(null); setPatientTab("Overview"); setSelWard(null); setSelBed(null); setSelInvoice(null); setStaffTab("Directory"); setSidebarOpen(false); }}
                  style={{
                    display: "flex", alignItems: "center", gap: 11, padding: "9px 12px", borderRadius: 9, marginBottom: 2,
                    border: "none", cursor: "pointer", width: "100%", textAlign: "left",
                    background: active ? ACCENT : "transparent", color: active ? "white" : "#AEB6C4",
                    fontSize: 13.5, fontWeight: active ? 600 : 500,
                  }}>
                  <Icon size={16} /> {m.label}
                </button>
              </React.Fragment>
            );
          })}
        </div>
        <div style={{ marginTop: "auto", padding: "14px 12px", borderTop: "1px solid #1F2A3D", display: "flex", alignItems: "center", gap: 9 }}>
          <ShieldCheck size={16} color="#6EE7B7" />
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 600 }}>{role === "Doctor" && currentDoctorName ? currentDoctorName : role}</div>
            <button onClick={() => { setRole(null); setNav("dashboard"); setCurrentDoctorName(null); }} style={{ background: "none", border: "none", color: "#8B96A8", fontSize: 11, padding: 0, cursor: "pointer" }}>Switch role</button>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* TOP BAR */}
        <div style={{ height: 56, background: CARD, borderBottom: `1px solid ${LINE}`, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 22px", flexShrink: 0, position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button className="tc-hamburger" onClick={() => setSidebarOpen(true)} style={{ border: "none", background: "none", cursor: "pointer", padding: 4, color: INK }}>
              <Menu size={20} />
            </button>
            <div className="tc-search-box" style={{ display: "flex", alignItems: "center", gap: 10, background: BG, borderRadius: 9, padding: "7px 12px", width: 280, position: "relative" }}>
              <Search size={15} color={SUB} />
              <input
                placeholder="Search patients, doctors..."
                value={globalQuery}
                onChange={e => setGlobalQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 150)}
                style={{ border: "none", outline: "none", background: "transparent", fontSize: 13, width: "100%" }}
              />
              {searchOpen && searchResults.length > 0 && (
                <div style={{ position: "absolute", top: "calc(100% + 6px)", left: 0, width: 280, background: "white", border: `1px solid ${LINE}`, borderRadius: 10, boxShadow: "0 12px 30px rgba(16,24,40,0.15)", zIndex: 30, overflow: "hidden" }}>
                  {searchResults.map((r, i) => (
                    <div key={i} onMouseDown={() => { r.action(); setGlobalQuery(""); setSearchOpen(false); }} style={{ padding: "10px 14px", cursor: "pointer", borderBottom: i < searchResults.length - 1 ? `1px solid ${LINE}` : "none" }}
                      onMouseEnter={e => e.currentTarget.style.background = BG} onMouseLeave={e => e.currentTarget.style.background = "white"}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: INK }}>{r.label}</div>
                      <div style={{ fontSize: 11, color: SUB }}>{r.type} · {r.sub}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ position: "relative" }}>
              <button onClick={() => setNotifOpen(!notifOpen)} style={{ border: "none", background: "none", cursor: "pointer", position: "relative", display: "flex" }}>
                <Bell size={18} color={SUB} />
                {notifications.length > 0 && <div style={{ position: "absolute", top: -2, right: -2, width: 8, height: 8, borderRadius: "50%", background: BAD }} />}
              </button>
              {notifOpen && (
                <div style={{ position: "absolute", top: "calc(100% + 10px)", right: 0, width: 290, background: "white", border: `1px solid ${LINE}`, borderRadius: 12, boxShadow: "0 12px 30px rgba(16,24,40,0.15)", zIndex: 30, overflow: "hidden" }}>
                  <div style={{ padding: "12px 16px", borderBottom: `1px solid ${LINE}`, fontWeight: 700, fontSize: 13 }}>Notifications</div>
                  {notifications.map((n, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, padding: "10px 16px", borderBottom: i < notifications.length - 1 ? `1px solid ${LINE}` : "none", fontSize: 12.5 }}>
                      <div style={{ width: 6, height: 6, borderRadius: "50%", background: n.tone, marginTop: 5, flexShrink: 0 }} />
                      <span style={{ color: INK }}>{n.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                {role[0]}
              </div>
              <span className="tc-role-label" style={{ fontSize: 13, fontWeight: 600 }}>{role === "Doctor" && currentDoctorName ? currentDoctorName : role}</span>
            </div>
            <button
              onClick={() => { setRole(null); setCurrentDoctorName(null); setLoginAccount(null); setPinInput(""); setLoginError(""); setNav("dashboard"); }}
              title="Log out"
              style={{
                display: "flex", alignItems: "center", gap: 6, border: `1px solid ${LINE}`, background: "white",
                borderRadius: 8, padding: "7px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: SUB,
              }}
            >
              <LogOut size={14} /> <span className="tc-role-label">Log Out</span>
            </button>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ padding: 26, overflowY: "auto", flex: 1 }}>

          {/* DASHBOARD */}
          {nav === "dashboard" && (
            <>
              {crumb("Dashboard")}
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 20 }}>
                <KPI icon={<Users size={17} color={ACCENT} />} label="Total Patients" value={patients.length} sub={`${patients.filter(p => p.status === "Admitted").length} currently admitted`} />
                <KPI icon={<Stethoscope size={17} color={ACCENT} />} label="Total Doctors" value={doctorsList.length} sub={`${doctorsList.filter(d => d.status === "Available").length} available now`} />
                <KPI icon={<Building2 size={17} color={ACCENT} />} label="Departments" value={departmentsList.length} sub={`${departmentsList.length} specialties active`} />
                <KPI icon={<ClipboardList size={17} color={ACCENT} />} label="New Registrations" value={4} sub="Today" />
              </div>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 2, minWidth: 320 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Patients per Department</div>
                  <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>Current distribution across all departments</div>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={deptChartData}>
                      <CartesianGrid vertical={false} stroke={LINE} />
                      <XAxis dataKey="name" tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                      <Bar dataKey="value" fill={ACCENT} radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 1, minWidth: 240 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Patients by Gender</div>
                  <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>All registered patients</div>
                  <ResponsiveContainer width="100%" height={190}>
                    <PieChart>
                      <Pie data={genderData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={72} paddingAngle={3}>
                        {genderData.map((g, i) => <Cell key={i} fill={g.color} />)}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 4 }}>
                    {genderData.map((g, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: SUB }}>
                        <div style={{ width: 8, height: 8, borderRadius: "50%", background: g.color }} /> {g.name}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, marginTop: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 12 }}>Recent Activity</div>
                {(() => {
                  const activityPool = role === "Doctor" && currentDoctorName
                    ? patients.filter(p => p.doctor === currentDoctorName)
                    : patients;
                  if (activityPool.length === 0) {
                    return <div style={{ fontSize: 13, color: SUB, padding: "8px 0" }}>No recent activity to show yet.</div>;
                  }
                  const p0 = activityPool[0];
                  const p1 = activityPool[Math.min(3, activityPool.length - 1)];
                  const rows = role === "Doctor"
                    ? [
                        ["Patient record updated", p0.name, "2 min ago"],
                        ["Appointment completed", p1.name, "48 min ago"],
                      ]
                    : [
                        ["New patient registered", p0.name, "2 min ago"],
                        ["Patient discharged", activityPool[Math.min(7, activityPool.length - 1)].name, "48 min ago"],
                        ["New doctor added", "Dr. Fahad Qureshi — Neurology", "3 hrs ago"],
                        ["Patient admitted", activityPool[Math.min(12, activityPool.length - 1)].name, "5 hrs ago"],
                        ["Department updated", "Emergency — bed capacity revised", "Yesterday"],
                      ];
                  return rows.map((row, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: i < rows.length - 1 ? `1px solid ${LINE}` : "none" }}>
                      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                        <div style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
                        <span style={{ fontSize: 13 }}>{row[0]} — <b>{row[1]}</b></span>
                      </div>
                      <span style={{ fontSize: 12, color: SUB }}>{row[2]}</span>
                    </div>
                  ));
                })()}
              </div>
            </>
          )}

          {/* PATIENTS LIST */}
          {nav === "patients" && !selPatient && (
            <>
              {crumb("Patients")}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  <input placeholder="Search by name or ID..." value={search} onChange={e => setSearch(e.target.value)}
                    style={{ padding: "9px 14px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 13, width: 220, outline: "none" }} />
                  <select value={deptFilter} onChange={e => setDeptFilter(e.target.value)} style={{ padding: "9px 12px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 13, background: "white" }}>
                    <option>All</option>{departmentsList.map(d => <option key={d.id}>{d.name}</option>)}
                  </select>
                  <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ padding: "9px 12px", borderRadius: 9, border: `1px solid ${LINE}`, fontSize: 13, background: "white" }}>
                    <option>All</option><option>Outpatient</option><option>Admitted</option><option>Discharged</option>
                  </select>
                </div>
                {role !== "Doctor" && (
                  <button onClick={() => setShowAddPatient(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    <Plus size={15} /> Add Patient
                  </button>
                )}
              </div>
              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "90px 1.4fr 60px 90px 1.1fr 1.3fr 110px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.4 }}>
                  <span>ID</span><span>Name</span><span>Age</span><span>Gender</span><span>Department</span><span>Doctor</span><span>Status</span>
                </div>
                {filteredPatients.map(p => (
                  <div key={p.id} onClick={() => { setSelPatient(p); setPatientTab("Overview"); setNoteDraft(""); }} style={{ display: "grid", gridTemplateColumns: "90px 1.4fr 60px 90px 1.1fr 1.3fr 110px", padding: "13px 18px", borderTop: `1px solid ${LINE}`, cursor: "pointer", alignItems: "center", fontSize: 13 }}
                    onMouseEnter={e => e.currentTarget.style.background = BG} onMouseLeave={e => e.currentTarget.style.background = "white"}>
                    <span style={{ color: SUB }}>{p.id}</span>
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span>{p.age}</span>
                    <span>{p.gender}</span>
                    <span>{p.dept}</span>
                    <span style={{ color: SUB }}>{p.doctor}</span>
                    <span><Tag label={p.status} /></span>
                  </div>
                ))}
                {filteredPatients.length === 0 && <div style={{ padding: 30, textAlign: "center", color: SUB, fontSize: 13 }}>No patients match this search.</div>}
              </div>
            </>
          )}

          {/* PATIENT DETAIL */}
          {nav === "patients" && selPatient && (
            <>
              {crumb("Patients", selPatient.name)}
              <button onClick={() => setSelPatient(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 14, padding: 0 }}>← Back to Patients</button>

              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, marginBottom: 16 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
                  <div style={{ width: 52, height: 52, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, flexShrink: 0 }}>
                    {selPatient.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 17 }}>{selPatient.name}</div>
                    <div style={{ color: SUB, fontSize: 12.5 }}>{selPatient.id} · {selPatient.age} yrs · {selPatient.gender} · {selPatient.admissionType}</div>
                  </div>
                  <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
                    <Tag label={selPatient.status} />
                    {role !== "Doctor" && (
                      <>
                        <button onClick={() => setEditingPatient({ ...selPatient })} style={{ border: `1px solid ${LINE}`, background: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: INK }}>Edit</button>
                        <button onClick={() => {
                          if (window.confirm(`Delete ${selPatient.name}'s record? This can't be undone.`)) {
                            setPatients(patients.filter(p => p.id !== selPatient.id));
                            setSelPatient(null);
                          }
                        }} style={{ border: `1px solid ${BAD}40`, background: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: BAD }}>Delete</button>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 4, marginBottom: 16, borderBottom: `1px solid ${LINE}` }}>
                {["Overview", "Medical History", "Vitals", "Prescriptions", "Contact Info"].map(t => (
                  <button key={t} onClick={() => setPatientTab(t)} style={{
                    background: "none", border: "none", cursor: "pointer", padding: "10px 16px",
                    fontSize: 13.5, fontWeight: 600, color: patientTab === t ? ACCENT : SUB,
                    borderBottom: patientTab === t ? `2px solid ${ACCENT}` : "2px solid transparent",
                  }}>{t}</button>
                ))}
              </div>

              {patientTab === "Overview" && (() => {
                const myAppts = appointments.filter(a => a.patient === selPatient.name && a.status !== "Cancelled").sort((a, b) => a.date.localeCompare(b.date));
                const nextAppt = myAppts.find(a => a.date >= TODAY_ISO) || myAppts[myAppts.length - 1] || null;
                const canAnnotate = (role === "Doctor" || role === "Admin");
                return (
                  <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, minWidth: 300 }}>
                      <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24 }}>
                        <FieldRow label="Department" value={selPatient.dept} />
                        <FieldRow label="Assigned Doctor" value={selPatient.doctor} />
                        <FieldRow label="Admission Type" value={selPatient.admissionType} />
                        <FieldRow label="Status" value={selPatient.status} />
                        <FieldRow label="Insurance Provider" value={selPatient.insurer || "Not on file"} />
                        {selPatient.policyNumber && <FieldRow label="Policy Number" value={selPatient.policyNumber} />}
                      </div>
                      <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                          <CalendarDays size={16} color={ACCENT} />
                          <div style={{ fontWeight: 700, fontSize: 14 }}>{nextAppt && nextAppt.date >= TODAY_ISO ? "Upcoming Appointment" : "Most Recent Appointment"}</div>
                        </div>
                        {nextAppt ? (
                          <>
                            <FieldRow label="Date" value={nextAppt.dateLabel || nextAppt.date} />
                            <FieldRow label="Time" value={nextAppt.time} />
                            <FieldRow label="Reason" value={nextAppt.reason} />
                            <FieldRow label="Status" value={nextAppt.status} />
                          </>
                        ) : (
                          <div style={{ fontSize: 13, color: SUB }}>No appointments on file for this patient yet.</div>
                        )}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1, minWidth: 280 }}>
                      <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Registration Notes</div>
                        <p style={{ fontSize: 13, color: SUB, lineHeight: 1.6 }}>{selPatient.notes}</p>
                      </div>
                      <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Doctor's Notes &amp; Comments</div>
                        {(selPatient.notesLog || []).length === 0 && (
                          <div style={{ fontSize: 13, color: SUB, marginBottom: canAnnotate ? 14 : 0 }}>No notes added yet.</div>
                        )}
                        {(selPatient.notesLog || []).map((n, i) => (
                          <div key={i} style={{ padding: "10px 0", borderBottom: `1px solid ${LINE}` }}>
                            <div style={{ fontSize: 11.5, color: SUB, marginBottom: 3 }}>{n.date} · {n.author}</div>
                            <div style={{ fontSize: 13, color: INK, lineHeight: 1.5 }}>{n.text}</div>
                          </div>
                        ))}
                        {canAnnotate && (
                          <div style={{ marginTop: 14 }}>
                            <textarea
                              value={noteDraft}
                              onChange={e => setNoteDraft(e.target.value)}
                              placeholder="Write a clinical note, observation, or comment..."
                              rows={3}
                              style={{ width: "100%", borderRadius: 9, border: `1px solid ${LINE}`, padding: "9px 12px", fontSize: 13, fontFamily: "inherit", resize: "vertical", boxSizing: "border-box", marginBottom: 8 }}
                            />
                            <button
                              onClick={() => {
                                if (!noteDraft.trim()) return;
                                const entry = { date: "Jul 1, 2026", author: role === "Doctor" ? currentDoctorName : "Admin", text: noteDraft.trim() };
                                const updated = { ...selPatient, notesLog: [entry, ...(selPatient.notesLog || [])] };
                                setPatients(patients.map(p => p.id === selPatient.id ? updated : p));
                                setSelPatient(updated);
                                setNoteDraft("");
                              }}
                              style={{ padding: "8px 16px", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}
                            >
                              Add Note
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()}

              {patientTab === "Medical History" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, maxWidth: 560 }}>
                  <FieldRow label="Known Allergies" value={selPatient.allergies || "Not on file"} />
                  <FieldRow label="Chronic Conditions" value={selPatient.chronicConditions || "Not on file"} />
                  <FieldRow label="Current Medications" value={selPatient.currentMedications || "Not on file"} />
                  <FieldRow label="Past Surgeries" value={selPatient.pastSurgeries || "Not on file"} />
                  <FieldRow label="Family History" value={selPatient.familyHistory || "Not on file"} />
                  <FieldRow label="Referring Physician" value={selPatient.referringPhysician || "Not on file"} />
                </div>
              )}

              {patientTab === "Vitals" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${LINE}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <HeartPulse size={16} color={ACCENT} />
                      <span style={{ fontWeight: 700, fontSize: 14 }}>Vitals History</span>
                    </div>
                    {(role === "Doctor" || role === "Admin") && (
                      <button onClick={() => setVitalsDraft({ bp: "", temp: "", pulse: "", weight: "" })} style={{ display: "flex", alignItems: "center", gap: 5, background: ACCENT, color: "white", border: "none", borderRadius: 7, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                        <Plus size={13} /> Add Vitals
                      </button>
                    )}
                  </div>
                  {vitalsDraft && (
                    <div style={{ padding: "16px 20px", borderBottom: `1px solid ${LINE}`, background: BG }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginBottom: 10 }}>
                        <TextField label="Blood Pressure" placeholder="e.g. 120/80" value={vitalsDraft.bp} onChange={e => setVitalsDraft({ ...vitalsDraft, bp: e.target.value })} />
                        <TextField label="Temperature" placeholder="e.g. 37.0 °C" value={vitalsDraft.temp} onChange={e => setVitalsDraft({ ...vitalsDraft, temp: e.target.value })} />
                        <TextField label="Pulse" placeholder="e.g. 78 bpm" value={vitalsDraft.pulse} onChange={e => setVitalsDraft({ ...vitalsDraft, pulse: e.target.value })} />
                        <TextField label="Weight" placeholder="e.g. 68 kg" value={vitalsDraft.weight} onChange={e => setVitalsDraft({ ...vitalsDraft, weight: e.target.value })} />
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => setVitalsDraft(null)} style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>Cancel</button>
                        <button onClick={() => {
                          if (!vitalsDraft.bp.trim() || !vitalsDraft.temp.trim() || !vitalsDraft.pulse.trim() || !vitalsDraft.weight.trim()) return;
                          const entry = { date: "Jul 1, 2026", ...vitalsDraft };
                          const updated = { ...selPatient, vitals: [entry, ...selPatient.vitals] };
                          setPatients(patients.map(p => p.id === selPatient.id ? updated : p));
                          setSelPatient(updated);
                          setVitalsDraft(null);
                        }} style={{ padding: "7px 14px", borderRadius: 8, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>Save Vitals</button>
                      </div>
                    </div>
                  )}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", padding: "10px 20px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                    <span>Date</span><span>Blood Pressure</span><span>Temperature</span><span>Pulse</span><span>Weight</span>
                  </div>
                  {selPatient.vitals.length === 0 && <div style={{ padding: "20px", textAlign: "center", color: SUB, fontSize: 13 }}>No vitals recorded yet.</div>}
                  {selPatient.vitals.map((v, i) => (
                    <div key={i} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr", padding: "12px 20px", borderTop: `1px solid ${LINE}`, fontSize: 13 }}>
                      <span style={{ color: SUB }}>{v.date}</span><span>{v.bp}{String(v.bp).includes("/") ? " mmHg" : ""}</span><span>{v.temp}</span><span>{v.pulse}</span><span>{v.weight}</span>
                    </div>
                  ))}
                </div>
              )}

              {patientTab === "Prescriptions" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: `1px solid ${LINE}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Pill size={16} color={ACCENT} />
                      <span style={{ fontWeight: 700, fontSize: 14 }}>Current Prescriptions</span>
                    </div>
                    {(role === "Doctor" || role === "Admin") && (
                      <button onClick={() => setShowAddRx(true)} style={{ display: "flex", alignItems: "center", gap: 5, background: ACCENT, color: "white", border: "none", borderRadius: 7, padding: "6px 12px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                        <Plus size={13} /> Add Prescription
                      </button>
                    )}
                  </div>
                  {selPatient.prescriptions.length === 0 && <div style={{ padding: "20px", textAlign: "center", color: SUB, fontSize: 13 }}>No prescriptions on file yet.</div>}
                  {selPatient.prescriptions.map((rx, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderTop: `1px solid ${LINE}` }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13.5 }}>{rx.med}</div>
                        <div style={{ fontSize: 12, color: SUB }}>{rx.dosage} · {rx.duration}</div>
                      </div>
                      <div style={{ fontSize: 12, color: SUB, textAlign: "right" }}>Prescribed by<br /><span style={{ color: INK, fontWeight: 600 }}>{rx.prescribedBy}</span></div>
                    </div>
                  ))}
                </div>
              )}

              {patientTab === "Contact Info" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, maxWidth: 480 }}>
                  <FieldRow label="Contact Number" value={selPatient.contact} />
                  <FieldRow label="Address" value={selPatient.address} />
                  <FieldRow label="Emergency Contact" value={selPatient.emergencyContact} />
                </div>
              )}
            </>
          )}

          {/* APPOINTMENTS */}
          {nav === "appointments" && (() => {
            const myAppointments = role === "Doctor" && currentDoctorName
              ? appointments.filter(a => a.doctor === currentDoctorName)
              : appointments;
            const sortedToday = [...myAppointments].filter(a => a.date === TODAY_ISO).sort((a, b) => a.time.localeCompare(b.time));
            const upcoming = [...myAppointments].filter(a => a.date > TODAY_ISO && a.status !== "Cancelled").sort((a, b) => a.date.localeCompare(b.date));
            const upcomingByDate = {};
            upcoming.forEach(a => { (upcomingByDate[a.date] = upcomingByDate[a.date] || []).push(a); });
            const setStatus = (id, status) => {
              setAppointments(appointments.map(a => a.id === id ? { ...a, status } : a));
              if (status === "In Progress") {
                const alreadyBilled = invoices.some(inv => inv.apptId === id);
                if (!alreadyBilled) {
                  const appt = appointments.find(a => a.id === id);
                  const pt = appt && patients.find(p => p.name === appt.patient);
                  if (pt) addChargeToInvoice(pt.id, pt.name, { name: "Consultation Fee", price: 30 }, { visitType: "OPD", apptId: id });
                }
              }
            };

            return (
              <>
                {crumb("Appointments")}

                {/* Summary strip — tells you the state of the day at a glance */}
                <div style={{ display: "flex", gap: 14, marginBottom: 20, flexWrap: "wrap" }}>
                  <KPI icon={<CalendarDays size={17} color={ACCENT} />} label="Today" value={sortedToday.length} sub="appointments scheduled" />
                  <KPI icon={<Clock size={17} color={WARN} />} label="Awaiting" value={sortedToday.filter(a => a.status === "Scheduled").length} sub="not yet seen today" />
                  <KPI icon={<CheckCircle2 size={17} color={GOOD} />} label="Completed Today" value={sortedToday.filter(a => a.status === "Completed").length} sub={`of ${sortedToday.length} today`} />
                  <KPI icon={<TrendingUp size={17} color={ACCENT} />} label="Upcoming" value={upcoming.length} sub="scheduled ahead" />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                  <div style={{ display: "flex", gap: 4, background: BG, borderRadius: 9, padding: 4 }}>
                    {[["today", "Today"], ["upcoming", "Upcoming"], ["calendar", "Calendar"]].map(([key, label]) => (
                      <button key={key} onClick={() => setApptView(key)} style={{
                        border: "none", cursor: "pointer", padding: "7px 15px", borderRadius: 7, fontSize: 12.5, fontWeight: 600,
                        background: apptView === key ? "white" : "transparent", color: apptView === key ? INK : SUB,
                        boxShadow: apptView === key ? "0 1px 3px rgba(16,24,40,0.12)" : "none",
                      }}>{label}</button>
                    ))}
                  </div>
                  {role !== "Doctor" && (
                    <button onClick={() => setShowBookAppt(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <Plus size={15} /> Book Appointment
                    </button>
                  )}
                </div>

                {/* TODAY */}
                {apptView === "today" && (
                  sortedToday.length === 0 ? (
                    <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 50, textAlign: "center" }}>
                      <CalendarDays size={28} color={SUB} style={{ marginBottom: 10 }} />
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Nothing scheduled for today</div>
                      <div style={{ fontSize: 13, color: SUB }}>New bookings for today will appear here as soon as they're made.</div>
                    </div>
                  ) : (
                    <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "80px 1.4fr 1.2fr 1.4fr 150px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                        <span>Time</span><span>Patient</span><span>Doctor</span><span>Reason</span><span>Status</span>
                      </div>
                      {sortedToday.map(a => (
                        <div key={a.id} style={{ display: "grid", gridTemplateColumns: "80px 1.4fr 1.2fr 1.4fr 150px", padding: "13px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                          <span style={{ fontWeight: 700, color: INK }}>{a.time}</span>
                          <span style={{ fontWeight: 600 }}>{a.patient}</span>
                          <span style={{ color: SUB }}>{a.doctor}</span>
                          <span style={{ color: SUB }}>{a.reason}</span>
                          <StatusSelect value={a.status} options={APPT_STATUSES} onChange={(v) => setStatus(a.id, v)} compact />
                        </div>
                      ))}
                    </div>
                  )
                )}

                {/* UPCOMING */}
                {apptView === "upcoming" && (
                  Object.keys(upcomingByDate).length === 0 ? (
                    <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 50, textAlign: "center" }}>
                      <CalendarDays size={28} color={SUB} style={{ marginBottom: 10 }} />
                      <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>No upcoming appointments</div>
                      <div style={{ fontSize: 13, color: SUB }}>Anything booked for a future date will be grouped here by day.</div>
                    </div>
                  ) : (
                    Object.keys(upcomingByDate).sort().map(dateKey => (
                      <div key={dateKey} style={{ marginBottom: 18 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: SUB, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.3 }}>
                          {new Date(dateKey + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
                        </div>
                        <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                          {upcomingByDate[dateKey].sort((a, b) => a.time.localeCompare(b.time)).map((a, i, arr) => (
                            <div key={a.id} style={{ display: "grid", gridTemplateColumns: "80px 1.4fr 1.2fr 1.4fr 150px", padding: "13px 18px", borderTop: i > 0 ? `1px solid ${LINE}` : "none", alignItems: "center", fontSize: 13 }}>
                              <span style={{ fontWeight: 700, color: INK }}>{a.time}</span>
                              <span style={{ fontWeight: 600 }}>{a.patient}</span>
                              <span style={{ color: SUB }}>{a.doctor}</span>
                              <span style={{ color: SUB }}>{a.reason}</span>
                              <StatusSelect value={a.status} options={APPT_STATUSES} onChange={(v) => setStatus(a.id, v)} compact />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )
                )}

                {/* CALENDAR */}
                {apptView === "calendar" && (
                  <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                      <button onClick={() => setCalDate(new Date(calDate.getTime() - 7 * 86400000))} style={{ border: `1px solid ${LINE}`, background: "white", borderRadius: 8, padding: 6, cursor: "pointer" }}><ChevronLeft size={16} /></button>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontWeight: 700, fontSize: 14 }}>Week of {calDate.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                        <button onClick={() => setCalDate(new Date(2026, 5, 29))} style={{ fontSize: 11.5, fontWeight: 600, color: ACCENT, border: `1px solid ${ACCENT}`, background: "white", borderRadius: 7, padding: "4px 10px", cursor: "pointer" }}>Today</button>
                      </div>
                      <button onClick={() => setCalDate(new Date(calDate.getTime() + 7 * 86400000))} style={{ border: `1px solid ${LINE}`, background: "white", borderRadius: 8, padding: 6, cursor: "pointer" }}><ChevronRight size={16} /></button>
                    </div>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8 }}>
                      {Array.from({ length: 7 }).map((_, i) => {
                        const d = new Date(calDate.getTime() + i * 86400000);
                        const iso = d.toISOString().slice(0, 10);
                        const isToday = iso === TODAY_ISO;
                        const dayAppts = myAppointments.filter(a => a.date === iso).sort((a, b) => a.time.localeCompare(b.time));
                        return (
                          <div key={i} style={{ border: `1.5px solid ${isToday ? ACCENT : LINE}`, borderRadius: 10, minHeight: 140, padding: 8, background: isToday ? ACCENT_SOFT : "white" }}>
                            <div style={{ fontSize: 11, color: isToday ? ACCENT : SUB, fontWeight: 700, marginBottom: 6 }}>{d.toLocaleDateString("en-US", { weekday: "short", day: "numeric" })}</div>
                            {dayAppts.slice(0, 4).map(a => (
                              <div key={a.id} style={{ fontSize: 10.5, background: "white", color: INK, borderRadius: 6, padding: "3px 6px", marginBottom: 4, border: `1px solid ${LINE}` }}>
                                <span style={{ fontWeight: 700 }}>{a.time.slice(0, 5)}</span> {a.patient.split(" ")[0]}
                              </div>
                            ))}
                            {dayAppts.length > 4 && <div style={{ fontSize: 10, color: SUB }}>+{dayAppts.length - 4} more</div>}
                            {dayAppts.length === 0 && <div style={{ fontSize: 10.5, color: SUB, opacity: 0.6 }}>No appointments</div>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            );
          })()}


          {/* LAB & DIAGNOSTICS */}
          {nav === "lab" && (() => {
            const myLabOrders = role === "Doctor" && currentDoctorName
              ? labOrders.filter(l => l.doctor === currentDoctorName)
              : labOrders;
            return (
              <>
                {crumb("Lab & Diagnostics")}
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                  {role === "Admin" && (
                    <button onClick={() => setShowAddLab(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <Plus size={15} /> New Test Order
                    </button>
                  )}
                </div>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "90px 1.3fr 1.4fr 1.2fr 110px 130px 1.2fr", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                    <span>ID</span><span>Patient</span><span>Test</span><span>Ordered By</span><span>Date</span><span>Status</span><span>Result</span>
                  </div>
                  {myLabOrders.length === 0 ? (
                    <div style={{ padding: 40, textAlign: "center", color: SUB, fontSize: 13 }}>No test orders {role === "Doctor" ? "for your patients" : ""} yet.</div>
                  ) : myLabOrders.map(l => (
                    <div key={l.id} style={{ display: "grid", gridTemplateColumns: "90px 1.3fr 1.4fr 1.2fr 110px 130px 1.2fr", padding: "12px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                      <span style={{ color: SUB }}>{l.id}</span>
                      <span style={{ fontWeight: 600 }}>{l.patient}</span>
                      <span>{l.test}</span>
                      <span style={{ color: SUB }}>{l.doctor}</span>
                      <span style={{ color: SUB }}>{l.orderedDate}</span>
                      <StatusSelect value={l.status} options={LAB_STATUSES} compact onChange={(v) => setLabOrders(labOrders.map(x => x.id === l.id ? { ...x, status: v, result: v === "Completed" && x.result === "—" ? "Within normal range" : x.result } : x))} />
                      <span style={{ color: SUB }}>{l.result}</span>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}

          {/* WARDS & BEDS */}
          {nav === "wards" && !selWard && (
            <>
              {crumb("Wards & Beds")}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
                {liveWards.map(w => {
                  const pct = Math.round((w.occupied / w.beds) * 100);
                  return (
                    <div key={w.id} onClick={() => setSelWard(w)} style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 18, cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <span style={{ fontWeight: 700, fontSize: 14.5 }}>{w.name} Ward</span>
                        <BedDouble size={16} color={SUB} />
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 4, marginBottom: 10 }}>
                        {w.bedsList.slice(0, 16).map(b => (
                          <div key={b.number} style={{ height: 16, borderRadius: 4, background: b.occupied ? BAD : GOOD, opacity: b.occupied ? 0.85 : 0.7 }} />
                        ))}
                      </div>
                      <div style={{ fontSize: 12, color: SUB }}>{w.occupied}/{w.beds} beds occupied ({pct}%)</div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 16, fontSize: 12, color: SUB }}>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 3, background: GOOD }} /> Available</span>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 10, height: 10, borderRadius: 3, background: BAD }} /> Occupied</span>
              </div>
            </>
          )}

          {nav === "wards" && selWard && !selBed && (() => {
            const wardLive = liveWards.find(w => w.name === selWard.name) || selWard;
            return (
              <>
                {crumb("Wards & Beds", wardLive.name)}
                <button onClick={() => setSelWard(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 14, padding: 0 }}>← Back to Wards</button>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 22 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>{wardLive.name} Ward — {wardLive.beds} beds</div>
                  <div style={{ fontSize: 12.5, color: SUB, marginBottom: 18 }}>Click an available bed to admit a patient, or an occupied bed to view or discharge</div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(64px, 1fr))", gap: 10 }}>
                    {wardLive.bedsList.map(b => (
                      <div key={b.number} onClick={() => setSelBed(b)} style={{
                        aspectRatio: "1", borderRadius: 10, cursor: "pointer",
                        background: b.occupied ? "#FEE2E2" : "#DCFCE7",
                        border: `1.5px solid ${b.occupied ? BAD : GOOD}`,
                        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2,
                      }}>
                        <BedDouble size={16} color={b.occupied ? BAD : GOOD} />
                        <span style={{ fontSize: 10.5, fontWeight: 700, color: b.occupied ? BAD : GOOD }}>Bed {b.number}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            );
          })()}

          {nav === "wards" && selWard && selBed && (() => {
            const wardLive = liveWards.find(w => w.name === selWard.name) || selWard;
            const bedLive = wardLive.bedsList.find(b => b.number === selBed.number) || selBed;
            return (
              <>
                {crumb("Wards & Beds", wardLive.name, "Bed " + bedLive.number)}
                <button onClick={() => setSelBed(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 14, padding: 0 }}>← Back to {wardLive.name} Ward</button>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, maxWidth: 420 }}>
                  <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 14 }}>Bed {bedLive.number} — {wardLive.name}</div>
                  {bedLive.occupied ? (
                    <>
                      <FieldRow label="Status" value="Occupied" />
                      <FieldRow label="Assigned Patient" value={bedLive.patient} />
                      <FieldRow label="Patient ID" value={bedLive.patientId} />
                      {role !== "Doctor" && (
                        <button onClick={() => {
                          if (!window.confirm(`Discharge ${bedLive.patient} from Bed ${bedLive.number}?`)) return;
                          setBedAssignments(bedAssignments.filter(x => !(x.dept === wardLive.name && x.bedNumber === bedLive.number)));
                          setPatients(patients.map(p => p.id === bedLive.patientId ? { ...p, status: "Discharged" } : p));
                          const openAdm = invoices.find(i => i.patientId === bedLive.patientId && i.status === "Open" && i.visitType === "Admission");
                          if (openAdm) setInvoices(invoices.map(i => i.id === openAdm.id ? { ...i, status: "Pending" } : i));
                          setSelBed(null);
                        }} style={{ marginTop: 16, width: "100%", padding: "10px 0", borderRadius: 9, border: `1px solid ${BAD}40`, background: "white", color: BAD, fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
                          Discharge Patient
                        </button>
                      )}
                    </>
                  ) : (
                    <>
                      <div style={{ textAlign: "center", padding: "24px 0", color: SUB }}>
                        <BedDouble size={28} color={GOOD} style={{ marginBottom: 8 }} />
                        <div style={{ fontWeight: 600, color: INK, marginBottom: 4 }}>This bed is available</div>
                        <div style={{ fontSize: 12.5 }}>Ready to be assigned to a new admission.</div>
                      </div>
                      {role !== "Doctor" && (
                        <button onClick={() => setAdmittingBed({ dept: wardLive.name, bedNumber: bedLive.number })} style={{ width: "100%", padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
                          Admit a Patient Here
                        </button>
                      )}
                    </>
                  )}
                </div>
              </>
            );
          })()}


          {/* OT SCHEDULING */}
          {nav === "ot" && (() => {
            const myOtSchedule = role === "Doctor" && currentDoctorName
              ? otSchedule.filter(o => o.surgeon === currentDoctorName)
              : otSchedule;
            return (
              <>
                {crumb("OT Scheduling")}
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                  {role === "Admin" && (
                    <button onClick={() => setShowBookOT(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <Plus size={15} /> Schedule Operation
                    </button>
                  )}
                </div>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1.4fr 1.2fr 80px 90px 100px 140px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                    <span>Patient</span><span>Procedure</span><span>Surgeon</span><span>Room</span><span>Date</span><span>Time</span><span>Status</span>
                  </div>
                  {myOtSchedule.length === 0 ? (
                    <div style={{ padding: 40, textAlign: "center", color: SUB, fontSize: 13 }}>No operations scheduled {role === "Doctor" ? "for you" : ""} yet.</div>
                  ) : myOtSchedule.map(o => (
                    <div key={o.id} style={{ display: "grid", gridTemplateColumns: "1.3fr 1.4fr 1.2fr 80px 90px 100px 140px", padding: "12px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                      <span style={{ fontWeight: 600 }}>{o.patient}</span><span>{o.procedure}</span><span style={{ color: SUB }}>{o.surgeon}</span><span>{o.room}</span><span style={{ color: SUB }}>{o.date}</span><span style={{ color: SUB }}>{o.time}</span>
                      <StatusSelect value={o.status} options={OT_STATUSES} compact onChange={(v) => setOtSchedule(otSchedule.map(x => x.id === o.id ? { ...x, status: v } : x))} />
                    </div>
                  ))}
                </div>
              </>
            );
          })()}

          {/* PHARMACY */}
          {nav === "pharmacy" && (
            <>
              {crumb("Pharmacy")}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16, alignItems: "center" }}>
                <div style={{ display: "flex", gap: 10, fontSize: 12.5, color: SUB }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><AlertTriangle size={14} color={WARN} /> {pharmacy.filter(m => m.status === "Low Stock").length} low stock</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><AlertTriangle size={14} color={BAD} /> {pharmacy.filter(m => m.status === "Out of Stock").length} out of stock</span>
                </div>
                {role === "Admin" && (
                  <button onClick={() => setShowAddMed(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    <Plus size={15} /> Add Medicine
                  </button>
                )}
              </div>
              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 80px 80px 90px 110px 90px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                  <span>Medicine</span><span>Category</span><span>Stock</span><span>Price</span><span>Expiry</span><span>Status</span><span></span>
                </div>
                {pharmacy.map(m => (
                  <div key={m.id} style={{
                    display: "grid", gridTemplateColumns: "1.3fr 1fr 80px 80px 90px 110px 90px", padding: "12px 18px",
                    borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13,
                    background: m.status === "Out of Stock" ? "#FEF2F2" : m.status === "Low Stock" ? "#FFFBEB" : "white",
                  }}>
                    <span style={{ fontWeight: 600 }}>{m.name}</span>
                    <span style={{ color: SUB }}>{m.category}</span>
                    <span>{m.qty}</span>
                    <span>${m.price.toFixed(2)}</span>
                    <span style={{ color: SUB }}>{m.expiry}</span>
                    <span><Tag label={m.status} /></span>
                    <span>
                      {m.status !== "Out of Stock" && (role === "Admin" || role === "Doctor") && (
                        <button onClick={() => setDispensingMed(m)} style={{ fontSize: 11.5, fontWeight: 600, border: `1px solid ${ACCENT}`, color: ACCENT, background: "white", borderRadius: 7, padding: "5px 10px", cursor: "pointer" }}>
                          Dispense
                        </button>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* AMBULANCE */}
          {nav === "ambulance" && (
            <>
              {crumb("Ambulance")}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
                {ambulances.map(a => (
                  <div key={a.id} style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 18 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                      <span style={{ fontWeight: 700, fontSize: 14.5 }}>{a.id}</span>
                      <Siren size={16} color={STATUS_COLOR[a.status]} />
                    </div>
                    <div style={{ fontSize: 13, marginBottom: 4 }}>{a.driver}</div>
                    <div style={{ fontSize: 12, color: SUB, marginBottom: 4, display: "flex", alignItems: "center", gap: 5 }}><MapPin size={12} /> {a.location}</div>
                    <div style={{ fontSize: 12, color: SUB, marginBottom: 12, display: "flex", alignItems: "center", gap: 5 }}><Phone size={12} /> {a.contact}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <Tag label={a.status} />
                      {role !== "Doctor" && a.status === "Available" && (
                        <button onClick={() => setAmbulances(ambulances.map(x => x.id === a.id ? { ...x, status: "On Call", location: "Dispatched — awaiting update" } : x))}
                          style={{ fontSize: 11.5, fontWeight: 600, border: `1px solid ${ACCENT}`, color: ACCENT, background: "white", borderRadius: 7, padding: "5px 10px", cursor: "pointer" }}>
                          Dispatch
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* BILLING */}
          {nav === "billing" && !selInvoice && (
            <>
              {crumb("Billing")}
              {role === "Admin" && (
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10, background: "#FFFBEB", border: `1px solid #FDE68A`, borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 12.5, color: "#92400E" }}>
                  <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                  <span><b>Invoices are auto-generated from real activity</b> — a consultation, lab order, dispensed medicine, or admission each add themselves to the patient's bill. Marking one "Paid" doesn't move real money — a real gateway (Stripe, JazzCash, etc.) needs your own merchant account as a separate integration step.</span>
                </div>
              )}
              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, marginBottom: 16 }}>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Monthly Revenue Trend</div>
                <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>Jan – Jun 2026</div>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={REVENUE_TREND}>
                    <CartesianGrid vertical={false} stroke={LINE} />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                    <Line type="monotone" dataKey="revenue" stroke={ACCENT} strokeWidth={2.5} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div style={{ display: "flex", gap: 10, fontSize: 12.5, color: SUB }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Clock size={14} color={ACCENT} /> {invoices.filter(i => i.status === "Open").length} visit(s) in progress</span>
                </div>
                {role === "Admin" && (
                  <button onClick={() => setShowCreateInvoice(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    <Plus size={15} /> Add Miscellaneous Charge
                  </button>
                )}
              </div>
              <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                <div style={{ display: "grid", gridTemplateColumns: "100px 1.3fr 100px 90px 1.3fr 110px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                  <span>Invoice</span><span>Patient</span><span>Date</span><span>Amount</span><span>Insurer</span><span>Status</span>
                </div>
                {invoices.map(inv => (
                  <div key={inv.id} onClick={() => setSelInvoice(inv)} style={{ display: "grid", gridTemplateColumns: "100px 1.3fr 100px 90px 1.3fr 110px", padding: "12px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13, cursor: "pointer" }}>
                    <span style={{ color: SUB }}>{inv.id}</span>
                    <span style={{ fontWeight: 600 }}>{inv.patient}</span>
                    <span style={{ color: SUB }}>{inv.date}</span>
                    <span style={{ fontWeight: 600 }}>${inv.total}</span>
                    <span style={{ color: SUB }}>{inv.insurer || "Not set yet"}</span>
                    <span><Tag label={inv.status} /></span>
                  </div>
                ))}
                {invoices.length === 0 && <div style={{ padding: 40, textAlign: "center", color: SUB, fontSize: 13 }}>No invoices yet — they'll appear here automatically as visits happen.</div>}
              </div>
            </>
          )}

          {nav === "billing" && selInvoice && (() => {
            const invLive = invoices.find(i => i.id === selInvoice.id) || selInvoice;
            return (
              <>
                {crumb("Billing", invLive.id)}
                <button onClick={() => setSelInvoice(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 14, padding: 0 }}>← Back to Billing</button>

                {invLive.status === "Open" && (
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 10, background: ACCENT_SOFT, border: `1px solid ${ACCENT}40`, borderRadius: 12, padding: "12px 16px", marginBottom: 16, fontSize: 12.5, color: ACCENT, maxWidth: 560 }}>
                    <Clock size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                    <span><b>This visit is still in progress.</b> Charges are being added automatically as things happen. Finalize below once the visit is complete.</span>
                  </div>
                )}

                <div id="printable-invoice" style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 26, maxWidth: 560 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, paddingBottom: 18, borderBottom: `1px solid ${LINE}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 34, height: 34, borderRadius: 9, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Activity size={18} color="white" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: 15 }}>{hospitalInfo.name}</div>
                        <div style={{ fontSize: 11.5, color: SUB }}>{hospitalInfo.address}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontWeight: 700, fontSize: 15 }}>{invLive.id}</div>
                      <div style={{ fontSize: 11.5, color: SUB }}>{invLive.date}</div>
                    </div>
                  </div>
                  <FieldRow label="Patient" value={invLive.patient} />
                  <FieldRow label="Visit Type" value={invLive.visitType || "OPD"} />
                  <FieldRow label="Insurance Provider" value={invLive.insurer || "Not set yet"} />
                  <FieldRow label="Claim Status" value={invLive.claimStatus} />
                  <div style={{ marginTop: 16, marginBottom: 10, fontWeight: 700, fontSize: 13 }}>Charges</div>
                  {invLive.items.map((it, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${LINE}`, fontSize: 13 }}>
                      <span style={{ color: SUB }}>{it.name}</span><span style={{ fontWeight: 600 }}>${it.price}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 0", fontSize: 15, fontWeight: 800 }}>
                    <span>Total</span><span>${invLive.total}</span>
                  </div>
                  <div className="no-print" style={{ marginTop: 18, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Tag label={invLive.status} />
                    <button onClick={() => window.print()} style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${LINE}`, background: "white", borderRadius: 9, padding: "8px 14px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: INK }}>
                      <FileText size={14} /> Print Invoice
                    </button>
                  </div>
                </div>
                <p className="no-print" style={{ fontSize: 11.5, color: SUB, marginTop: 10, maxWidth: 560 }}>Opens your browser's print dialog — choose "Save as PDF" there to download a real PDF copy.</p>

                {invLive.status === "Open" && (role === "Admin" || role === "Receptionist") && (
                  <div className="no-print" style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 22, marginTop: 16, maxWidth: 560 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 14 }}>Finalize &amp; Checkout</div>
                    <FinalizeInvoiceForm
                      invoice={invLive}
                      onFinalize={(insurer, status) => {
                        setInvoices(invoices.map(i => i.id === invLive.id ? {
                          ...i, insurer, status,
                          claimStatus: insurer === "Self-Pay (No Insurance)" ? "N/A" : "Submitted",
                        } : i));
                      }}
                    />
                  </div>
                )}
              </>
            );
          })()}

          {/* STAFF & HR */}
          {nav === "staff" && (
            <>
              {crumb("Staff & HR")}
              <div style={{ display: "flex", gap: 4, marginBottom: 18, borderBottom: `1px solid ${LINE}` }}>
                {["Directory", "Attendance", "Leave Requests"].map(t => (
                  <button key={t} onClick={() => setStaffTab(t)} style={{
                    background: "none", border: "none", cursor: "pointer", padding: "10px 16px",
                    fontSize: 13.5, fontWeight: 600, color: staffTab === t ? ACCENT : SUB,
                    borderBottom: staffTab === t ? `2px solid ${ACCENT}` : "2px solid transparent",
                  }}>{t}</button>
                ))}
              </div>

              {staffTab === "Directory" && (
                <>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 14 }}>
                    <button onClick={() => setShowAddStaff(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                      <Plus size={15} /> Add Staff
                    </button>
                  </div>
                  <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "90px 1.3fr 1fr 1.2fr 1.3fr 100px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                      <span>ID</span><span>Name</span><span>Role</span><span>Department</span><span>Contact</span><span>Shift</span>
                    </div>
                    {staff.map(s => (
                      <div key={s.id} style={{ display: "grid", gridTemplateColumns: "90px 1.3fr 1fr 1.2fr 1.3fr 100px", padding: "12px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                        <span style={{ color: SUB }}>{s.id}</span><span style={{ fontWeight: 600 }}>{s.name}</span><span>{s.role}</span><span>{s.dept}</span><span style={{ color: SUB }}>{s.contact}</span><span>{s.shift}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {staffTab === "Attendance" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(7, 1fr)", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                    <span>Staff</span>{WEEK_DAYS.map(d => <span key={d} style={{ textAlign: "center" }}>{d}</span>)}
                  </div>
                  {staff.map(s => (
                    <div key={s.id} style={{ display: "grid", gridTemplateColumns: "1.4fr repeat(7, 1fr)", padding: "10px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                      <span style={{ fontWeight: 600 }}>{s.name}</span>
                      {attendance[s.id].map((present, i) => (
                        <span key={i} style={{ display: "flex", justifyContent: "center" }}>
                          {present ? <CheckCircle2 size={16} color={GOOD} /> : <XCircle size={16} color={BAD} />}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              )}

              {staffTab === "Leave Requests" && (
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1.2fr 1fr 1fr 130px", padding: "12px 18px", background: BG, fontSize: 11.5, fontWeight: 700, color: SUB, textTransform: "uppercase" }}>
                    <span>Staff</span><span>Role</span><span>Reason</span><span>From</span><span>To</span><span>Status</span>
                  </div>
                  {leaveRequests.map(lv => (
                    <div key={lv.id} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1.2fr 1fr 1fr 130px", padding: "12px 18px", borderTop: `1px solid ${LINE}`, alignItems: "center", fontSize: 13 }}>
                      <span style={{ fontWeight: 600 }}>{lv.staff}</span><span style={{ color: SUB }}>{lv.role}</span><span>{lv.reason}</span><span style={{ color: SUB }}>{lv.from}</span><span style={{ color: SUB }}>{lv.to}</span>
                      {lv.status === "Pending" ? (
                        <div style={{ display: "flex", gap: 6 }}>
                          <button onClick={() => setLeaveRequests(leaveRequests.map(x => x.id === lv.id ? { ...x, status: "Approved" } : x))} style={{ fontSize: 11, border: `1px solid ${GOOD}`, color: GOOD, background: "white", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}>Approve</button>
                          <button onClick={() => setLeaveRequests(leaveRequests.map(x => x.id === lv.id ? { ...x, status: "Rejected" } : x))} style={{ fontSize: 11, border: `1px solid ${BAD}`, color: BAD, background: "white", borderRadius: 6, padding: "4px 8px", cursor: "pointer" }}>Reject</button>
                        </div>
                      ) : <span><Tag label={lv.status} /></span>}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {/* REPORTS */}
          {nav === "reports" && (
            <>
              {crumb("Reports")}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                    <TrendingUp size={16} color={ACCENT} />
                    <span style={{ fontWeight: 700, fontSize: 14 }}>Patient Admission Trends</span>
                  </div>
                  <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>Monthly admissions, Jan – Jun 2026</div>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={ADMISSION_TREND}>
                      <CartesianGrid vertical={false} stroke={LINE} />
                      <XAxis dataKey="month" tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                      <Line type="monotone" dataKey="admissions" stroke={GOOD} strokeWidth={2.5} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 1, minWidth: 300 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Revenue by Department</div>
                    <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>Based on all recorded invoices</div>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={revenueByDept}>
                        <CartesianGrid vertical={false} stroke={LINE} />
                        <XAxis dataKey="name" tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                        <Bar dataKey="revenue" fill={ACCENT} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 1, minWidth: 300 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Doctor Performance</div>
                    <div style={{ fontSize: 12, color: SUB, marginBottom: 10 }}>Completed appointments per doctor</div>
                    <ResponsiveContainer width="100%" height={200}>
                      <BarChart data={doctorPerfData}>
                        <CartesianGrid vertical={false} stroke={LINE} />
                        <XAxis dataKey="name" tick={{ fontSize: 10, fill: SUB }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 11, fill: SUB }} axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: 10, border: `1px solid ${LINE}`, fontSize: 12 }} />
                        <Bar dataKey="completed" fill={GOOD} radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* SETTINGS */}
          {nav === "settings" && (
            <>
              {crumb("Settings")}
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "flex-start" }}>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 26, width: 480 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Hospital Profile</div>
                  <div style={{ fontSize: 12.5, color: SUB, marginBottom: 18 }}>Shown in the sidebar and on printed invoices.</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 20 }}>
                    <div style={{ width: 56, height: 56, borderRadius: 14, background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Activity size={26} color="white" />
                    </div>
                    <button style={{ display: "flex", alignItems: "center", gap: 6, border: `1px solid ${LINE}`, background: "white", borderRadius: 9, padding: "8px 14px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: INK }}>
                      <ImagePlus size={14} /> Upload Logo
                    </button>
                  </div>
                  <TextField label="Hospital Name" value={hospitalInfo.name} onChange={e => setHospitalInfo({ ...hospitalInfo, name: e.target.value })} />
                  <TextField label="Address" value={hospitalInfo.address} onChange={e => setHospitalInfo({ ...hospitalInfo, address: e.target.value })} />
                  <TextField label="Phone" value={hospitalInfo.phone} onChange={e => setHospitalInfo({ ...hospitalInfo, phone: e.target.value })} />
                  <TextField label="Email" value={hospitalInfo.email} onChange={e => setHospitalInfo({ ...hospitalInfo, email: e.target.value })} />
                  <div style={{ fontSize: 12, color: GOOD, marginTop: 4 }}>✓ Saved for everyone — changes are shared across all staff using this app</div>
                </div>

                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 26, width: 480 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                    <div style={{ fontWeight: 700, fontSize: 15 }}>Staff Accounts</div>
                    <button onClick={() => setShowAddAccount(true)} style={{ display: "flex", alignItems: "center", gap: 5, background: ACCENT, color: "white", border: "none", borderRadius: 8, padding: "6px 11px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                      <Plus size={13} /> Add
                    </button>
                  </div>
                  <div style={{ fontSize: 12.5, color: SUB, marginBottom: 16 }}>Who can log in, and with which PIN. Every account starts at 1234 — change PINs here.</div>
                  <div style={{ maxHeight: 320, overflowY: "auto" }}>
                    {staffAccounts.map(a => (
                      <div key={a.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: `1px solid ${LINE}` }}>
                        <div style={{ width: 28, height: 28, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11, flexShrink: 0 }}>
                          {a.name.split(" ").slice(-1)[0][0]}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{a.name}</div>
                          <div style={{ fontSize: 11, color: SUB }}>{a.role} · PIN {a.pin}</div>
                        </div>
                        <button onClick={() => setStaffAccounts(staffAccounts.map(x => x.id === a.id ? { ...x, pin: "1234" } : x))} style={{ fontSize: 11, border: `1px solid ${LINE}`, background: "white", borderRadius: 6, padding: "4px 8px", cursor: "pointer", color: SUB, flexShrink: 0 }}>Reset PIN</button>
                        {staffAccounts.length > 1 && (
                          <button onClick={() => { if (window.confirm(`Remove login access for ${a.name}?`)) setStaffAccounts(staffAccounts.filter(x => x.id !== a.id)); }} style={{ fontSize: 11, border: `1px solid ${BAD}40`, background: "white", borderRadius: 6, padding: "4px 8px", cursor: "pointer", color: BAD, flexShrink: 0 }}>Remove</button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 26, width: 480 }}>
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 4 }}>Integrations</div>
                  <div style={{ fontSize: 12.5, color: SUB, marginBottom: 16 }}>These need your own third-party accounts to go live — shown here so it's clear what's real and what isn't yet.</div>
                  {[
                    { name: "Payment Gateway", desc: "Stripe, JazzCash, or EasyPaisa — for actually charging patients.", icon: Receipt },
                    { name: "SMS / Email Reminders", desc: "Twilio or SendGrid — for real appointment reminders.", icon: Bell },
                    { name: "Document Storage", desc: "For attaching real X-rays, scans, and signed forms to a record.", icon: FileText },
                  ].map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: i < 2 ? `1px solid ${LINE}` : "none" }}>
                        <div style={{ width: 34, height: 34, borderRadius: 9, background: BG, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <Icon size={16} color={SUB} />
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: 11.5, color: SUB }}>{item.desc}</div>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 700, color: SUB, background: BG, borderRadius: 20, padding: "3px 10px", flexShrink: 0 }}>Not connected</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {/* DOCTORS LIST */}
          {nav === "doctors" && !selDoctor && (
            <>
              {crumb("Doctors")}
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div />
                {role === "Admin" && (
                  <button onClick={() => setShowAddDoctor(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                    <Plus size={15} /> Add Doctor
                  </button>
                )}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 16 }}>
                {doctorsList.map(d => (
                  <div key={d.id} onClick={() => setSelDoctor(d)} style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 18, cursor: "pointer" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                        {d.name.split(" ").slice(-1)[0][0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: 13.5 }}>{d.name}</div>
                        <div style={{ fontSize: 12, color: SUB }}>{d.spec}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: 12, color: SUB, marginBottom: 8 }}>{d.dept}</div>
                    <Tag label={d.status} />
                  </div>
                ))}
              </div>
            </>
          )}

          {/* DOCTOR DETAIL */}
          {nav === "doctors" && selDoctor && (
            <>
              {crumb("Doctors", selDoctor.name)}
              <button onClick={() => setSelDoctor(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", marginBottom: 14, padding: 0 }}>← Back to Doctors</button>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, flex: 1, minWidth: 280 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                    <div style={{ width: 52, height: 52, borderRadius: "50%", background: ACCENT_SOFT, color: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>
                      {selDoctor.name.split(" ").slice(-1)[0][0]}
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 17 }}>{selDoctor.name}</div>
                      <div style={{ color: SUB, fontSize: 12.5 }}>{selDoctor.spec}</div>
                    </div>
                    <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
                      <Tag label={selDoctor.status} />
                      {role === "Admin" && (
                        <>
                          <button onClick={() => setEditingDoctor({ ...selDoctor })} style={{ border: `1px solid ${LINE}`, background: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: INK }}>Edit</button>
                          <button onClick={() => {
                            const assignedCount = patients.filter(p => p.doctor === selDoctor.name).length;
                            const msg = assignedCount > 0
                              ? `${selDoctor.name} has ${assignedCount} patient(s) assigned. Deleting won't reassign them — their records will still show this name. Delete anyway?`
                              : `Delete ${selDoctor.name}?`;
                            if (window.confirm(msg)) {
                              setDoctorsList(doctorsList.filter(d => d.id !== selDoctor.id));
                              setSelDoctor(null);
                            }
                          }} style={{ border: `1px solid ${BAD}40`, background: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: BAD }}>Delete</button>
                        </>
                      )}
                    </div>
                  </div>
                  <FieldRow label="Department" value={selDoctor.dept} />
                  <FieldRow label="Contact" value={selDoctor.phone} />
                  <FieldRow label="Working Hours" value={selDoctor.hours} />
                </div>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 24, flex: 1, minWidth: 280 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Assigned Patients ({patients.filter(p => p.doctor === selDoctor.name).length})</div>
                  {patients.filter(p => p.doctor === selDoctor.name).slice(0, 6).map(p => (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${LINE}`, fontSize: 13 }}>
                      <span>{p.name}</span><Tag label={p.status} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* DEPARTMENTS */}
          {nav === "departments" && !selDept && (
            <>
              {crumb("Departments")}
              <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
                <button onClick={() => setShowAddDept(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: ACCENT, color: "white", border: "none", borderRadius: 9, padding: "9px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                  <Plus size={15} /> Add Department
                </button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
                {departmentsWithOccupancy.map(d => {
                  const docCount = doctorsList.filter(x => x.dept === d.name).length;
                  const patCount = patients.filter(x => x.dept === d.name).length;
                  const pct = Math.round((d.occupied / d.beds) * 100);
                  return (
                    <div key={d.id} onClick={() => setSelDept(d)} style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 18, cursor: "pointer" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                        <span style={{ fontWeight: 700, fontSize: 14.5 }}>{d.name}</span>
                        <BedDouble size={16} color={SUB} />
                      </div>
                      <div style={{ fontSize: 12.5, color: SUB, marginBottom: 10 }}>{docCount} doctors · {patCount} patients</div>
                      <div style={{ height: 6, background: LINE, borderRadius: 4, overflow: "hidden", marginBottom: 6 }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: pct > 80 ? BAD : pct > 55 ? WARN : GOOD }} />
                      </div>
                      <div style={{ fontSize: 11.5, color: SUB }}>{d.occupied}/{d.beds} beds occupied ({pct}%)</div>
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {nav === "departments" && selDept && (
            <>
              {crumb("Departments", selDept.name)}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <button onClick={() => setSelDept(null)} style={{ background: "none", border: "none", color: ACCENT, fontSize: 13, fontWeight: 600, cursor: "pointer", padding: 0 }}>← Back to Departments</button>
                <button onClick={() => setEditingDept({ name: selDept.name, beds: selDept.beds })} style={{ border: `1px solid ${LINE}`, background: "white", borderRadius: 8, padding: "6px 12px", fontSize: 12.5, fontWeight: 600, cursor: "pointer", color: INK }}>Edit</button>
              </div>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 1, minWidth: 260 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Doctors in {selDept.name}</div>
                  {doctorsList.filter(d => d.dept === selDept.name).map(d => (
                    <div key={d.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${LINE}`, fontSize: 13 }}>
                      <span>{d.name}</span><Tag label={d.status} />
                    </div>
                  ))}
                </div>
                <div style={{ background: CARD, border: `1px solid ${LINE}`, borderRadius: 14, padding: 20, flex: 1, minWidth: 260 }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 10 }}>Patients in {selDept.name}</div>
                  {patients.filter(p => p.dept === selDept.name).slice(0, 8).map(p => (
                    <div key={p.id} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0", borderBottom: `1px solid ${LINE}`, fontSize: 13 }}>
                      <span>{p.name}</span><Tag label={p.status} />
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ADD PRESCRIPTION MODAL */}
      {showAddRx && selPatient && (
        <Modal title={`Add Prescription — ${selPatient.name}`} onClose={() => setShowAddRx(false)}>
          <AddPrescriptionForm
            prescriber={role === "Doctor" && currentDoctorName ? currentDoctorName : selPatient.doctor}
            onCancel={() => setShowAddRx(false)}
            onSave={(rx) => {
              const updated = { ...selPatient, prescriptions: [rx, ...selPatient.prescriptions] };
              setPatients(patients.map(p => p.id === selPatient.id ? updated : p));
              setSelPatient(updated);
              setShowAddRx(false);
            }}
          />
        </Modal>
      )}

      {/* ADD / EDIT PATIENT MODAL */}
      {(showAddPatient || editingPatient) && (
        <Modal title={editingPatient ? "Edit Patient" : "Add New Patient"} onClose={() => { setShowAddPatient(false); setEditingPatient(null); }}>
          <AddPatientForm
            departments={departmentsList}
            doctors={doctorsList}
            initial={editingPatient}
            onCancel={() => { setShowAddPatient(false); setEditingPatient(null); }}
            onSave={(np, apptData) => {
              if (editingPatient) {
                setPatients(patients.map(p => p.id === editingPatient.id ? { ...p, ...np } : p));
                setSelPatient({ ...editingPatient, ...np });
                setEditingPatient(null);
              } else {
                const newId = "P" + (1000 + patients.length);
                setPatients([{ ...np, id: newId, vitals: [], prescriptions: [], notesLog: [] }, ...patients]);
                if (apptData) {
                  const d = new Date(apptData.date);
                  setAppointments([{
                    id: "A" + (2000 + appointments.length), status: "Scheduled",
                    patient: np.name, patientId: newId,
                    doctor: apptData.doctor, dept: apptData.dept,
                    date: apptData.date, time: apptData.time, reason: apptData.reason,
                    dateLabel: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
                  }, ...appointments]);
                }
                setShowAddPatient(false);
              }
            }}
          />
        </Modal>
      )}

      {/* BOOK APPOINTMENT MODAL */}
      {showBookAppt && (
        <Modal title="Book Appointment" onClose={() => setShowBookAppt(false)}>
          <BookApptForm
            patients={patients}
            doctors={doctorsList}
            existingAppointments={appointments}
            onCancel={() => setShowBookAppt(false)}
            onSave={(a) => {
              const d = new Date(a.date);
              setAppointments([{
                ...a, id: "A" + (2000 + appointments.length), status: "Scheduled",
                dateLabel: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
              }, ...appointments]);
              setShowBookAppt(false);
            }}
          />
        </Modal>
      )}

      {/* NEW LAB ORDER MODAL */}
      {showAddLab && (
        <Modal title="New Test Order" onClose={() => setShowAddLab(false)}>
          <LabOrderForm
            patients={patients}
            doctors={doctorsList}
            onCancel={() => setShowAddLab(false)}
            onSave={(l) => {
              setLabOrders([{ ...l, id: "L" + (3000 + labOrders.length), status: "Pending", result: "—" }, ...labOrders]);
              const pt = patients.find(p => p.name === l.patient);
              if (pt) addChargeToInvoice(pt.id, pt.name, { name: `Lab Test: ${l.test}`, price: 45 });
              setShowAddLab(false);
            }}
          />
        </Modal>
      )}

      {/* SCHEDULE OPERATION MODAL */}
      {showBookOT && (
        <Modal title="Schedule Operation" onClose={() => setShowBookOT(false)}>
          <ScheduleOTForm
            patients={patients}
            doctors={doctorsList}
            onCancel={() => setShowBookOT(false)}
            onSave={(o) => {
              setOtSchedule([{ ...o, id: "OT" + (4000 + otSchedule.length), status: "Scheduled" }, ...otSchedule]);
              const pt = patients.find(p => p.name === o.patient);
              if (pt) addChargeToInvoice(pt.id, pt.name, { name: `Surgery Fee: ${o.procedure}`, price: 600 }, { visitType: "Admission", preferType: "Admission" });
              setShowBookOT(false);
            }}
          />
        </Modal>
      )}

      {/* ADMIT PATIENT MODAL */}
      {admittingBed && (
        <Modal title={`Admit Patient — ${admittingBed.dept}, Bed ${admittingBed.bedNumber}`} onClose={() => setAdmittingBed(null)}>
          <AdmitPatientForm
            patients={patients.filter(p => p.status !== "Admitted")}
            onCancel={() => setAdmittingBed(null)}
            onSave={(patientId) => {
              const pt = patients.find(p => p.id === patientId);
              if (!pt) return;
              setBedAssignments([...bedAssignments, { dept: admittingBed.dept, bedNumber: admittingBed.bedNumber, patientId: pt.id, patientName: pt.name }]);
              setPatients(patients.map(p => p.id === pt.id ? { ...p, status: "Admitted", admissionType: "Inpatient", dept: admittingBed.dept } : p));
              addChargeToInvoice(pt.id, pt.name, { name: "Room Charges (per day)", price: 80 }, { visitType: "Admission", preferType: "Admission" });
              setAdmittingBed(null);
            }}
          />
        </Modal>
      )}

      {/* ADD MEDICINE MODAL */}
      {showAddMed && (
        <Modal title="Add Medicine" onClose={() => setShowAddMed(false)}>
          <AddMedicineForm
            onCancel={() => setShowAddMed(false)}
            onSave={(m) => {
              const qty = Number(m.qty) || 0;
              setPharmacy([{ ...m, id: "M" + (5000 + pharmacy.length), qty, price: Number(m.price) || 0, status: qty === 0 ? "Out of Stock" : qty < 20 ? "Low Stock" : "In Stock" }, ...pharmacy]);
              setShowAddMed(false);
            }}
          />
        </Modal>
      )}

      {/* DISPENSE MEDICINE MODAL */}
      {dispensingMed && (
        <Modal title={`Dispense — ${dispensingMed.name}`} onClose={() => setDispensingMed(null)}>
          <DispenseForm
            medicine={dispensingMed}
            patients={patients}
            onCancel={() => setDispensingMed(null)}
            onSave={(patientId, qty) => {
              const pt = patients.find(p => p.id === patientId);
              const newQty = Math.max(0, dispensingMed.qty - qty);
              setPharmacy(pharmacy.map(m => m.id === dispensingMed.id ? { ...m, qty: newQty, status: newQty === 0 ? "Out of Stock" : newQty < 20 ? "Low Stock" : "In Stock" } : m));
              if (pt) addChargeToInvoice(pt.id, pt.name, { name: `Medicine: ${dispensingMed.name} x${qty}`, price: Math.round(dispensingMed.price * qty * 100) / 100 });
              setDispensingMed(null);
            }}
          />
        </Modal>
      )}

      {/* ADD MISCELLANEOUS CHARGE MODAL */}
      {showCreateInvoice && (
        <Modal title="Add Miscellaneous Charge" onClose={() => setShowCreateInvoice(false)}>
          <CreateInvoiceForm
            patients={patients}
            onCancel={() => setShowCreateInvoice(false)}
            onSave={(patientId, patientName, item) => {
              addChargeToInvoice(patientId, patientName, item);
              setShowCreateInvoice(false);
            }}
          />
        </Modal>
      )}

      {/* ADD STAFF MODAL */}
      {showAddStaff && (
        <Modal title="Add Staff Member" onClose={() => setShowAddStaff(false)}>
          <AddStaffForm
            departments={departmentsList}
            onCancel={() => setShowAddStaff(false)}
            onSave={(s) => {
              setStaff([{ ...s, id: "S" + (7000 + staff.length) }, ...staff]);
              setShowAddStaff(false);
            }}
          />
        </Modal>
      )}

      {/* ADD / EDIT DOCTOR MODAL */}
      {(showAddDoctor || editingDoctor) && (
        <Modal title={editingDoctor ? "Edit Doctor" : "Add Doctor"} onClose={() => { setShowAddDoctor(false); setEditingDoctor(null); }}>
          <AddDoctorForm
            departments={departmentsList}
            initial={editingDoctor}
            onCancel={() => { setShowAddDoctor(false); setEditingDoctor(null); }}
            onSave={(d) => {
              if (editingDoctor) {
                setDoctorsList(doctorsList.map(x => x.id === editingDoctor.id ? { ...x, ...d } : x));
                setSelDoctor({ ...editingDoctor, ...d });
                setEditingDoctor(null);
              } else {
                setDoctorsList([{ ...d, id: "dr" + (doctorsList.length + 1) }, ...doctorsList]);
                setShowAddDoctor(false);
              }
            }}
          />
        </Modal>
      )}

      {/* ADD / EDIT DEPARTMENT MODAL */}
      {(showAddDept || editingDept) && (
        <Modal title={editingDept ? "Edit Department" : "Add Department"} onClose={() => { setShowAddDept(false); setEditingDept(null); }}>
          <AddDepartmentForm
            initial={editingDept}
            onCancel={() => { setShowAddDept(false); setEditingDept(null); }}
            onSave={(d) => {
              if (editingDept) {
                setDepartmentsList(departmentsList.map(x => x.id === editingDept.id ? { ...x, name: d.name, beds: Number(d.beds) || 0 } : x));
                setSelDept({ ...editingDept, name: d.name, beds: Number(d.beds) || 0 });
                setEditingDept(null);
              } else {
                setDepartmentsList([{ ...d, id: "d" + (departmentsList.length + 1), beds: Number(d.beds) || 0, occupied: 0 }, ...departmentsList]);
                setShowAddDept(false);
              }
            }}
          />
        </Modal>
      )}
      {/* ADD STAFF ACCOUNT MODAL */}
      {showAddAccount && (
        <Modal title="Add Staff Account" onClose={() => setShowAddAccount(false)}>
          <AddAccountForm
            doctors={doctorsList}
            onCancel={() => setShowAddAccount(false)}
            onSave={(a) => {
              setStaffAccounts([...staffAccounts, { ...a, id: "acc-" + Date.now(), pin: "1234" }]);
              setShowAddAccount(false);
            }}
          />
        </Modal>
      )}
    </div>
  );
}

function AddAccountForm({ onSave, onCancel, doctors }) {
  const [f, setF] = useState({ name: "", role: "Receptionist", doctorName: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handleSave = () => {
    if (f.role === "Doctor") {
      if (!f.doctorName) { setError("Pick which doctor this account belongs to."); return; }
      onSave({ name: f.doctorName, role: "Doctor", doctorName: f.doctorName });
    } else {
      if (!f.name.trim()) { setError("Please enter a name."); return; }
      onSave({ name: f.name, role: f.role, doctorName: null });
    }
  };
  return (
    <div>
      <SelectField label="Account Type" options={["Admin", "Receptionist", "Doctor"]} value={f.role} onChange={set("role")} />
      {f.role === "Doctor" ? (
        <SelectField label="Which Doctor" options={doctors.map(d => d.name)} value={f.doctorName || doctors[0]?.name || ""} onChange={set("doctorName")} />
      ) : (
        <TextField label="Full Name" placeholder="e.g. Night Shift Reception" value={f.name} onChange={set("name")} />
      )}
      <div style={{ fontSize: 12, color: SUB, marginBottom: 8 }}>New accounts start with PIN 1234 — remind them to note it down.</div>
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Add Account</button>
      </div>
    </div>
  );
}

function BookApptForm({ onSave, onCancel, patients, doctors, existingAppointments }) {
  const [f, setF] = useState({
    patient: patients[0]?.name || "", doctor: doctors[0]?.name || "", dept: doctors[0]?.dept || "",
    date: "2026-07-02", time: "10:00 AM", reason: "",
  });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const handleSave = () => {
    if (!f.patient || !f.doctor || !f.date || !f.time || !f.reason.trim()) {
      setError("Please fill in every field before booking.");
      return;
    }
    const conflict = existingAppointments.find(a => a.doctor === f.doctor && a.date === f.date && a.time === f.time && a.status !== "Cancelled");
    if (conflict) {
      setError(`${f.doctor} already has an appointment with ${conflict.patient} at ${f.time} on this date. Pick a different time.`);
      return;
    }
    onSave(f);
  };

  return (
    <div>
      <SelectField label="Patient" options={patients.map(p => p.name)} value={f.patient} onChange={set("patient")} />
      <SelectField label="Doctor" options={doctors.map(d => d.name)} value={f.doctor} onChange={(e) => {
        const doc = doctors.find(d => d.name === e.target.value);
        setF({ ...f, doctor: e.target.value, dept: doc ? doc.dept : f.dept });
      }} />
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}><TextField label="Date" type="date" value={f.date} onChange={set("date")} /></div>
        <div style={{ flex: 1 }}><TextField label="Time" placeholder="e.g. 10:00 AM" value={f.time} onChange={set("time")} /></div>
      </div>
      <TextField label="Reason for Visit" placeholder="e.g. Follow-up consultation" value={f.reason} onChange={set("reason")} />
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Book Appointment</button>
      </div>
    </div>
  );
}

function LabOrderForm({ onSave, onCancel, patients, doctors }) {
  const tests = ["Complete Blood Count (CBC)", "Lipid Profile", "Blood Glucose (Fasting)", "Liver Function Test", "Kidney Function Test", "Chest X-Ray", "ECG", "Thyroid Panel (TSH)", "Urinalysis", "MRI — Lumbar Spine"];
  const [f, setF] = useState({ patient: patients[0]?.name || "", doctor: doctors[0]?.name || "", test: tests[0], orderedDate: "Jul 1, 2026" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div>
      <SelectField label="Patient" options={patients.map(p => p.name)} value={f.patient} onChange={set("patient")} />
      <SelectField label="Ordering Doctor" options={doctors.map(d => d.name)} value={f.doctor} onChange={set("doctor")} />
      <SelectField label="Test / Scan" options={tests} value={f.test} onChange={set("test")} />
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => onSave(f)} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Create Order</button>
      </div>
    </div>
  );
}

function AddDoctorForm({ onSave, onCancel, departments, initial }) {
  const [f, setF] = useState(initial || { name: "", spec: "", dept: departments[0]?.name || "", phone: "", hours: "", status: "Available" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handleSave = () => {
    if (!f.name.trim() || !f.spec.trim() || !f.dept || !f.phone.trim()) {
      setError("Name, specialization, department, and contact are required.");
      return;
    }
    onSave(f);
  };
  return (
    <div>
      <TextField label="Full Name" placeholder="e.g. Dr. Sara Khan" value={f.name} onChange={set("name")} />
      <TextField label="Specialization" placeholder="e.g. Cardiologist" value={f.spec} onChange={set("spec")} />
      <SelectField label="Department" options={departments.map(d => d.name)} value={f.dept} onChange={set("dept")} />
      <TextField label="Contact Number" placeholder="+92 3XX XXXXXXX" value={f.phone} onChange={set("phone")} />
      <TextField label="Working Hours" placeholder="e.g. 9:00 AM – 5:00 PM" value={f.hours} onChange={set("hours")} />
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>{initial ? "Save Changes" : "Add Doctor"}</button>
      </div>
    </div>
  );
}

function AddDepartmentForm({ onSave, onCancel, initial }) {
  const [f, setF] = useState(initial || { name: "", beds: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handleSave = () => {
    if (!f.name.trim() || !f.beds || Number(f.beds) <= 0) {
      setError("Please provide a name and a bed capacity greater than 0.");
      return;
    }
    onSave(f);
  };
  return (
    <div>
      <TextField label="Department Name" placeholder="e.g. Dermatology" value={f.name} onChange={set("name")} />
      <TextField label="Bed Capacity" type="number" placeholder="e.g. 15" value={f.beds} onChange={set("beds")} />
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>{initial ? "Save Changes" : "Add Department"}</button>
      </div>
    </div>
  );
}

function CreateInvoiceForm({ onSave, onCancel, patients }) {
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [serviceIdx, setServiceIdx] = useState(0);
  const [customName, setCustomName] = useState("");
  const [customPrice, setCustomPrice] = useState("");
  const [useCustom, setUseCustom] = useState(false);
  const [error, setError] = useState("");
  const pt = patients.find(p => p.id === patientId);

  const handleSave = () => {
    if (!patientId) { setError("Select a patient."); return; }
    let item;
    if (useCustom) {
      if (!customName.trim() || !customPrice || Number(customPrice) <= 0) { setError("Enter a charge name and a price greater than 0."); return; }
      item = { name: customName, price: Number(customPrice) };
    } else {
      item = { ...SERVICE_CATALOG[serviceIdx] };
    }
    onSave(patientId, pt.name, item);
  };

  return (
    <div>
      <SelectField label="Patient" options={patients.map(p => p.name + " — " + p.id)} value={pt ? pt.name + " — " + pt.id : ""} onChange={e => {
        const match = patients.find(p => (p.name + " — " + p.id) === e.target.value);
        if (match) setPatientId(match.id);
      }} />
      <div style={{ display: "flex", gap: 10, margin: "10px 0" }}>
        <button onClick={() => setUseCustom(false)} style={{ flex: 1, padding: "7px 0", borderRadius: 8, border: `1px solid ${!useCustom ? ACCENT : LINE}`, background: !useCustom ? ACCENT_SOFT : "white", color: !useCustom ? ACCENT : SUB, fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>From catalog</button>
        <button onClick={() => setUseCustom(true)} style={{ flex: 1, padding: "7px 0", borderRadius: 8, border: `1px solid ${useCustom ? ACCENT : LINE}`, background: useCustom ? ACCENT_SOFT : "white", color: useCustom ? ACCENT : SUB, fontWeight: 600, fontSize: 12.5, cursor: "pointer" }}>Custom charge</button>
      </div>
      {!useCustom ? (
        <SelectField label="Service" options={SERVICE_CATALOG.map(s => `${s.name} — $${s.price}`)} value={`${SERVICE_CATALOG[serviceIdx].name} — $${SERVICE_CATALOG[serviceIdx].price}`} onChange={e => {
          const idx = SERVICE_CATALOG.findIndex(s => `${s.name} — $${s.price}` === e.target.value);
          if (idx >= 0) setServiceIdx(idx);
        }} />
      ) : (
        <>
          <TextField label="Charge Name" placeholder="e.g. Wheelchair rental" value={customName} onChange={e => setCustomName(e.target.value)} />
          <TextField label="Price ($)" type="number" placeholder="e.g. 15" value={customPrice} onChange={e => setCustomPrice(e.target.value)} />
        </>
      )}
      <div style={{ fontSize: 12, color: SUB, marginBottom: 8 }}>Added to this patient's current open visit, or starts a new one if they don't have one.</div>
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 6 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Add Charge</button>
      </div>
    </div>
  );
}

function FinalizeInvoiceForm({ invoice, onFinalize }) {
  const [insurer, setInsurer] = useState(invoice.insurer || INSURERS[0]);
  return (
    <div>
      <SelectField label="Insurance Provider" options={INSURERS} value={insurer} onChange={e => setInsurer(e.target.value)} />
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button onClick={() => onFinalize(insurer, "Pending")} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", color: INK, fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
          Mark as Pending
        </button>
        <button onClick={() => onFinalize(insurer, "Paid")} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: GOOD, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>
          Mark as Paid
        </button>
      </div>
      <div style={{ fontSize: 11.5, color: SUB, marginTop: 10 }}>"Pending" means the patient owes but hasn't paid yet. "Paid" closes it out.</div>
    </div>
  );
}

function AddStaffForm({ onSave, onCancel, departments }) {
  const roles = ["Nurse", "Receptionist", "Technician", "Admin Assistant", "Pharmacist"];
  const shifts = ["Morning", "Evening", "Night"];
  const [f, setF] = useState({ name: "", role: roles[0], dept: departments[0]?.name || "", contact: "", shift: shifts[0] });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handleSave = () => {
    if (!f.name.trim() || !f.contact.trim()) { setError("Name and contact number are required."); return; }
    onSave(f);
  };
  return (
    <div>
      <TextField label="Full Name" placeholder="e.g. Sadia Khan" value={f.name} onChange={set("name")} />
      <SelectField label="Role" options={roles} value={f.role} onChange={set("role")} />
      <SelectField label="Department" options={departments.map(d => d.name)} value={f.dept} onChange={set("dept")} />
      <TextField label="Contact Number" placeholder="+92 3XX XXXXXXX" value={f.contact} onChange={set("contact")} />
      <SelectField label="Shift" options={shifts} value={f.shift} onChange={set("shift")} />
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Add Staff</button>
      </div>
    </div>
  );
}

function ScheduleOTForm({ onSave, onCancel, patients, doctors }) {
  const procedures = ["Appendectomy", "Knee Replacement", "Cataract Surgery", "Gallbladder Removal", "Spinal Fusion", "Cesarean Section", "Hernia Repair", "Angioplasty"];
  const rooms = ["OT-1", "OT-2", "OT-3"];
  const [f, setF] = useState({ patient: patients[0]?.name || "", procedure: procedures[0], surgeon: doctors[0]?.name || "", room: rooms[0], date: "Jul 5, 2026", time: "10:00 AM" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div>
      <SelectField label="Patient" options={patients.map(p => p.name)} value={f.patient} onChange={set("patient")} />
      <SelectField label="Procedure" options={procedures} value={f.procedure} onChange={set("procedure")} />
      <SelectField label="Surgeon" options={doctors.map(d => d.name)} value={f.surgeon} onChange={set("surgeon")} />
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}><SelectField label="Room" options={rooms} value={f.room} onChange={set("room")} /></div>
        <div style={{ flex: 1 }}><TextField label="Time" placeholder="e.g. 10:00 AM" value={f.time} onChange={set("time")} /></div>
      </div>
      <TextField label="Date" placeholder="e.g. Jul 5, 2026" value={f.date} onChange={set("date")} />
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => onSave(f)} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Schedule</button>
      </div>
    </div>
  );
}

function AdmitPatientForm({ patients, onSave, onCancel }) {
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [error, setError] = useState("");
  return (
    <div>
      {patients.length === 0 ? (
        <div style={{ fontSize: 13, color: SUB, padding: "12px 0" }}>Every registered patient is already admitted somewhere. Register a new patient first, or discharge someone to free them up.</div>
      ) : (
        <SelectField label="Patient to Admit" options={patients.map(p => p.name + " — " + p.id)} value={patients.find(p => p.id === patientId)?.name + " — " + patientId} onChange={e => {
          const match = patients.find(p => (p.name + " — " + p.id) === e.target.value);
          if (match) setPatientId(match.id);
        }} />
      )}
      <div style={{ fontSize: 12, color: SUB, marginBottom: 8 }}>This will mark the bed occupied and add a room charge to their invoice automatically.</div>
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => { if (!patientId) { setError("Select a patient."); return; } onSave(patientId); }}
          disabled={patients.length === 0}
          style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: patients.length === 0 ? LINE : ACCENT, color: patients.length === 0 ? SUB : "white", fontWeight: 600, fontSize: 13.5, cursor: patients.length === 0 ? "default" : "pointer" }}>Admit Patient</button>
      </div>
    </div>
  );
}

function DispenseForm({ medicine, patients, onSave, onCancel }) {
  const [patientId, setPatientId] = useState(patients[0]?.id || "");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");
  const cost = (Number(qty) || 0) * medicine.price;
  return (
    <div>
      <SelectField label="Patient" options={patients.map(p => p.name + " — " + p.id)} value={patients.find(p => p.id === patientId)?.name + " — " + patientId} onChange={e => {
        const match = patients.find(p => (p.name + " — " + p.id) === e.target.value);
        if (match) setPatientId(match.id);
      }} />
      <TextField label="Quantity" type="number" value={qty} onChange={e => setQty(e.target.value)} />
      <div style={{ fontSize: 12.5, color: SUB, marginBottom: 8 }}>{medicine.qty} in stock · ${medicine.price.toFixed(2)} each · charge will be ${cost.toFixed(2)}</div>
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => {
          const q = Number(qty);
          if (!patientId) { setError("Select a patient."); return; }
          if (!q || q <= 0) { setError("Enter a quantity greater than 0."); return; }
          if (q > medicine.qty) { setError(`Only ${medicine.qty} in stock.`); return; }
          onSave(patientId, q);
        }} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Dispense</button>
      </div>
    </div>
  );
}

function AddMedicineForm({ onSave, onCancel }) {
  const [f, setF] = useState({ name: "", category: "", qty: "", price: "", expiry: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const handleSave = () => {
    if (!f.name.trim() || !f.category.trim() || f.qty === "" || f.price === "" || !f.expiry.trim()) {
      setError("Please fill in every field.");
      return;
    }
    if (Number(f.qty) < 0 || Number(f.price) < 0) {
      setError("Quantity and price can't be negative.");
      return;
    }
    onSave(f);
  };
  return (
    <div>
      <TextField label="Medicine Name" placeholder="e.g. Paracetamol 500mg" value={f.name} onChange={set("name")} />
      <TextField label="Category" placeholder="e.g. Analgesic" value={f.category} onChange={set("category")} />
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}><TextField label="Stock Quantity" type="number" placeholder="e.g. 100" value={f.qty} onChange={set("qty")} /></div>
        <div style={{ flex: 1 }}><TextField label="Unit Price ($)" type="number" placeholder="e.g. 3.50" value={f.price} onChange={set("price")} /></div>
      </div>
      <TextField label="Expiry Date" placeholder="e.g. Dec 2026" value={f.expiry} onChange={set("expiry")} />
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Add Medicine</button>
      </div>
    </div>
  );
}

function AddPrescriptionForm({ prescriber, onSave, onCancel }) {
  const [f, setF] = useState({ med: "", dosage: "Twice daily", duration: "2 weeks" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div>
      <TextField label="Medication" placeholder="e.g. Amoxicillin 500mg" value={f.med} onChange={set("med")} />
      <SelectField label="Dosage" options={["Once daily", "Twice daily", "Three times daily", "Every 8 hours", "Before meals", "As needed"]} value={f.dosage} onChange={set("dosage")} />
      <SelectField label="Duration" options={["5 days", "1 week", "2 weeks", "1 month", "Ongoing"]} value={f.duration} onChange={set("duration")} />
      <div style={{ fontSize: 12, color: SUB, marginBottom: 8 }}>Prescribed by {prescriber}</div>
      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={() => {
          if (!f.med.trim()) { setError("Enter a medication name."); return; }
          onSave({ ...f, prescribedBy: prescriber });
        }} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Add Prescription</button>
      </div>
    </div>
  );
}

function AddPatientForm({ onSave, onCancel, departments, doctors, initial }) {
  const [f, setF] = useState(initial || {
    name: "", age: "", gender: "Male", contact: "", address: "",
    emergencyContact: "", dept: departments[0]?.name || "",
    doctor: doctors[0]?.name || "", admissionType: "Outpatient",
    allergies: "", chronicConditions: "", currentMedications: "",
    pastSurgeries: "", familyHistory: "", referringPhysician: "",
    insurer: INSURERS[0], policyNumber: "",
  });
  const [apptDate, setApptDate] = useState("2026-07-02");
  const [apptTime, setApptTime] = useState("10:00 AM");
  const [apptReason, setApptReason] = useState("Initial consultation");
  const [scheduleNow, setScheduleNow] = useState(true);
  const [error, setError] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const handleSave = () => {
    if (!f.name.trim() || !f.age || !f.contact.trim() || !f.dept || !f.doctor) {
      setError("Name, age, contact, department, and doctor are required.");
      return;
    }
    if (Number(f.age) <= 0 || Number(f.age) > 130) {
      setError("Please enter a realistic age.");
      return;
    }
    if (!initial && scheduleNow && (!apptDate || !apptTime || !apptReason.trim())) {
      setError("Fill in the appointment date, time, and reason, or turn off scheduling for now.");
      return;
    }
    const patientData = {
      ...f, age: Number(f.age) || 0,
      status: f.admissionType === "Inpatient" ? "Admitted" : (f.status || "Outpatient"),
      notes: f.notes || "Newly registered patient.",
    };
    const appointmentData = (!initial && scheduleNow)
      ? { doctor: f.doctor, dept: f.dept, date: apptDate, time: apptTime, reason: apptReason }
      : null;
    onSave(patientData, appointmentData);
  };

  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.3, margin: "0 0 10px" }}>Patient Details</div>
      <TextField label="Full Name" placeholder="e.g. Ahmed Khan" value={f.name} onChange={set("name")} />
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ flex: 1 }}><TextField label="Age" type="number" placeholder="e.g. 34" value={f.age} onChange={set("age")} /></div>
        <div style={{ flex: 1 }}><SelectField label="Gender" options={["Male", "Female"]} value={f.gender} onChange={set("gender")} /></div>
      </div>
      <TextField label="Contact Number" placeholder="+92 3XX XXXXXXX" value={f.contact} onChange={set("contact")} />
      <TextField label="Address" placeholder="Street, city" value={f.address} onChange={set("address")} />
      <TextField label="Emergency Contact" placeholder="Name and number" value={f.emergencyContact} onChange={set("emergencyContact")} />
      <SelectField label="Department" options={departments.map(d => d.name)} value={f.dept} onChange={set("dept")} />
      <SelectField label="Assigned Doctor" options={doctors.map(d => d.name)} value={f.doctor} onChange={set("doctor")} />

      <div style={{ fontSize: 12.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.3, margin: "18px 0 10px" }}>Medical History</div>
      <TextField label="Known Allergies" placeholder="e.g. Penicillin, or 'No known allergies'" value={f.allergies} onChange={set("allergies")} />
      <TextField label="Chronic Conditions" placeholder="e.g. Hypertension, Diabetes, or 'None'" value={f.chronicConditions} onChange={set("chronicConditions")} />
      <TextField label="Current Medications" placeholder="e.g. Metformin 500mg daily, or 'None'" value={f.currentMedications} onChange={set("currentMedications")} />
      <TextField label="Past Surgeries" placeholder="e.g. Appendectomy (2019), or 'None'" value={f.pastSurgeries} onChange={set("pastSurgeries")} />
      <TextField label="Family History" placeholder="e.g. Family history of heart disease" value={f.familyHistory} onChange={set("familyHistory")} />
      <TextField label="Referring Physician" placeholder="e.g. Self-referred, or referring doctor's name" value={f.referringPhysician} onChange={set("referringPhysician")} />

      <div style={{ fontSize: 12.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.3, margin: "18px 0 10px" }}>Insurance</div>
      <SelectField label="Insurance Provider" options={INSURERS} value={f.insurer} onChange={set("insurer")} />
      {f.insurer !== "Self-Pay (No Insurance)" && (
        <TextField label="Policy Number" placeholder="e.g. POL-123456" value={f.policyNumber} onChange={set("policyNumber")} />
      )}

      {!initial && (
        <>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: SUB, textTransform: "uppercase", letterSpacing: 0.3, margin: "18px 0 10px" }}>First Appointment</div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, marginBottom: 12, cursor: "pointer" }}>
            <input type="checkbox" checked={scheduleNow} onChange={e => setScheduleNow(e.target.checked)} />
            Schedule their first appointment now
          </label>
          {scheduleNow ? (
            <>
              <div style={{ display: "flex", gap: 12 }}>
                <div style={{ flex: 1 }}><TextField label="Appointment Date" type="date" value={apptDate} onChange={e => setApptDate(e.target.value)} /></div>
                <div style={{ flex: 1 }}><TextField label="Time" placeholder="e.g. 10:00 AM" value={apptTime} onChange={e => setApptTime(e.target.value)} /></div>
              </div>
              <TextField label="Reason for Visit" placeholder="e.g. Initial consultation" value={apptReason} onChange={e => setApptReason(e.target.value)} />
              <div style={{ fontSize: 11.5, color: SUB, marginBottom: 8 }}>This books them in with {f.doctor || "the assigned doctor"} and shows on the doctor's schedule immediately.</div>
            </>
          ) : (
            <div style={{ fontSize: 12, color: SUB, background: BG, borderRadius: 8, padding: "10px 12px", marginBottom: 8 }}>
              No problem — you can book their appointment later from the Appointments page.
            </div>
          )}
          <div style={{ fontSize: 12, color: SUB, background: BG, borderRadius: 8, padding: "10px 12px", margin: "6px 0 14px" }}>
            New patients register as outpatient by default. If they need to be admitted, do that from <b>Wards & Beds</b> once a bed is confirmed available — that keeps bed occupancy accurate.
          </div>
        </>
      )}
      {initial && (
        <SelectField label="Admission Type" options={["Outpatient", "Inpatient"]} value={f.admissionType} onChange={set("admissionType")} />
      )}

      {error && <div style={{ color: BAD, fontSize: 12.5, marginBottom: 8 }}>{error}</div>}
      <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
        <button onClick={onCancel} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: `1px solid ${LINE}`, background: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>Cancel</button>
        <button onClick={handleSave} style={{ flex: 1, padding: "10px 0", borderRadius: 9, border: "none", background: ACCENT, color: "white", fontWeight: 600, fontSize: 13.5, cursor: "pointer" }}>{initial ? "Save Changes" : "Register Patient"}</button>
      </div>
    </div>
  );
}
