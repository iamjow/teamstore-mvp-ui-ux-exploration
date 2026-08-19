// Roster CSV import helpers (workspace asset 19).
import { isValidEmail, isValidPhone } from "./roster-org.js";

export function parseRosterCSV(text) {
  const lines = text.split(/\r?\n/);
  const rows = [];
  // Detect a header on the first non-empty line.
  let started = false, headerSkipped = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    if (!started) {
      started = true;
      if (/first|name/i.test(line)) { headerSkipped = true; continue; }
    }
    const cells = line.split(",").map((c) => c.trim());
    if (!cells[0] && !cells[1]) continue;
    rows.push({
      _row: i + 1, // 1-based line number in the uploaded file
      first: cells[0] || "",
      last: cells[1] || "",
      number: cells[2] || "",
      nameOnJersey: cells[3] || "",
      email: cells[4] || "",
      phone: cells[5] || "",
    });
  }
  return rows;
}

// Validate parsed CSV rows. Returns { valid, errors:[{row,msg}] }.
// Required: First + Last name. Optional but, if present, well-formed: email,
// phone (10-digit), jersey number (0–99, unique across the import).
export function validateRosterRows(rows) {
  const errors = [];
  const valid = [];
  const seenNum = {};
  rows.forEach((r) => {
    const where = `Row ${r._row}`;
    let ok = true;
    if (!r.first || !r.last) { errors.push({ row: r._row, msg: `${where}: Missing player name` }); ok = false; }
    if (r.email && !isValidEmail(r.email)) { errors.push({ row: r._row, msg: `${where}: Invalid email format` }); ok = false; }
    if (r.phone && !isValidPhone(r.phone)) { errors.push({ row: r._row, msg: `${where}: Invalid phone number` }); ok = false; }
    const num = String(r.number || "").trim();
    if (num) {
      if (!/^\d{1,2}$/.test(num)) { errors.push({ row: r._row, msg: `${where}: Jersey number must be 0–99` }); ok = false; }
      else if (seenNum[num] != null) { errors.push({ row: r._row, msg: `${where}: Duplicate jersey number ${num} (also Row ${seenNum[num]})` }); ok = false; }
      else seenNum[num] = r._row;
    }
    if (ok) valid.push(r);
  });
  return { valid, errors };
}
