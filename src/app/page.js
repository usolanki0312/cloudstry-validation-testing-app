"use client";

import { useState } from "react";
import {
  isValidEmail,
  isValidIndianMobile,
  validateCSV,
} from "@cloudstrytech/validations";

/* =========================
   CSV RESULT TABLE
========================= */
function CsvResultTable({ rows }) {
  if (!rows || rows.length === 0) return null;

  const headers = Object.keys(rows[0]).filter((key) => !key.startsWith("__"));

  return (
    <div className="overflow-x-auto mt-8 border rounded-lg">
      <table className="min-w-full text-sm border-collapse">
        <thead className="bg-sky-500 text-white">
          <tr>
            <th className="px-4 py-2 border">Incorrect Details</th>
            {headers.map((h) => (
              <th key={h} className="px-4 py-2 border whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="border">
              {/* STATUS COLUMN */}
              <td
                className={`px-4 w-25 py-2 font-normal text-white ${
                  row.__status === "ERROR" ? "bg-red-600" : "bg-green-600"
                }`}
              >
                <ol className="list-decimal list-inside space-y-1">
                  {row.__messages.map((msg, i) => (
                    <li key={i} className=" mb-4">
                      {msg}
                    </li>
                  ))}
                </ol>
              </td>

              {/* DATA COLUMNS */}
              {headers.map((h) => (
                <td
                  key={h}
                  className="px-4 py-2 border text-black bg-gray-50 whitespace-nowrap"
                >
                  {row[h] || ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* =========================
   MAIN PAGE
========================= */
export default function Home() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [csvFile, setCsvFile] = useState(null);
  const [csvRows, setCsvRows] = useState([]);

  /* ---------- Contact Form ---------- */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValidEmail(email)) {
      alert("Invalid email");
      return; 
    }

    if (!isValidIndianMobile(phone)) {
      alert("Invalid phone number");
      return;
    }

    alert(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}`);
  };

  /* ---------- CSV Validation ---------- */
  const handleCSVValidation = async (e) => {
    e.preventDefault();

    if (!csvFile) {
      alert("Please select a CSV file");
      return;
    }

    try {
      const result = await validateCSV(csvFile);
      setCsvRows(result.rows);
    } catch (err) {
      console.error(err);
      alert("Failed to validate CSV file");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center px-6 py-10">
      <main className="w-full max-w-6xl space-y-12">
        {/* ================= CONTACT FORM ================= */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Us</h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-slate-400 px-4 py-2 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-black"
            />

            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-slate-400 px-4 py-2 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-black"
            />

            <input
              type="tel"
              placeholder="Phone"
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-slate-400 px-4 py-2 text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-black"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-2.5 rounded-md font-medium hover:bg-slate-800 transition"
            >
              Send message
            </button>
          </form>
        </section>

        {/* ================= CSV VALIDATION ================= */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            CSV Validation
          </h2>

          <form className="space-y-5" onSubmit={handleCSVValidation}>
            <input
              type="file"
              accept=".csv"
              onChange={(e) => setCsvFile(e.target.files[0] || null)}
              className="w-full rounded-md border border-slate-400 px-4 py-2 text-slate-700"
            />

            {csvFile && (
              <p className="text-sm text-slate-600">
                Selected file:{" "}
                <span className="font-semibold text-slate-900">
                  {csvFile.name}
                </span>
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-black text-white py-2.5 rounded-md font-medium hover:bg-slate-800 transition"
            >
              Validate CSV
            </button>
          </form>

          {/* CSV RESULT TABLE */}
          <CsvResultTable rows={csvRows} />
        </section>
      </main>
    </div>
  );
}
