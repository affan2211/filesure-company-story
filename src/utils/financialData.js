
import rawData from "../data/filings.json";

// Convert different date formats into a standard format
export function normalizeDate(date) {
  if (!date) return null;

  if (date.includes("/")) {
    const [day, month, year] = date.split("/");
    return `${year}-${month}-${day}`;
  }

  return date;
}

// Convert financial figures into lakhs
export function convertToLakhs(value, unit) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }

  switch (unit) {
    case "rupees":
      return value / 100000;
    case "lakhs":
      return value;
    case "crores":
      return value * 100;
    default:
      return null;
  }
}

// Remove exact duplicate records using filing ID
export function removeDuplicates(filings) {
  const seen = new Set();

  return filings.filter((filing) => {
    const key = filing.id;

    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}

// Select the appropriate accounts filing for each year
export function getFinancialRecords(filings) {
  const accounts = filings.filter(
    (filing) => filing.form === "Accounts"
  );

  const grouped = {};

  accounts.forEach((filing) => {
    const year = filing.financial_year;

    if (!grouped[year]) {
      grouped[year] = [];
    }

    grouped[year].push(filing);
  });

  return Object.entries(grouped).map(([year, records]) => {
    const selected =
      records.find((record) => record.note === "Revised") ||
      records[records.length - 1];

    return {
      year,
      revenue: convertToLakhs(selected.revenue, selected.unit),
      profit: convertToLakhs(selected.profit, selected.unit),
      filingId: selected.id,
      revised: selected.note === "Revised",
    };
  }).sort((a, b) => a.year.localeCompare(b.year));
}

// Identify potential data quality issues
export function detectIssues(filings, financials) {
  const issues = [];
    filings
    .filter((filing) => filing.form === "Accounts")
    .forEach((filing) => {
      if (
        typeof filing.revenue !== "number" ||
        typeof filing.profit !== "number" ||
        !["rupees", "lakhs", "crores"].includes(filing.unit)
      ) {
        issues.push({
          title: "Incomplete financial information",
          detail: `Filing ${filing.id} has missing or invalid financial values or unit information.`,
          severity: "warning",
        });
      }
    });

  const ids = new Set();

  filings.forEach((filing) => {
    if (ids.has(filing.id)) {
      issues.push({
        title: "Duplicate filing ID",
        detail: `Filing ${filing.id} appears more than once.`,
        severity: "warning",
      });
    }

    ids.add(filing.id);
  });

  const dates = filings.map((filing) => filing.filed);

  if (dates.some((date) => date.includes("/"))) {
    issues.push({
      title: "Inconsistent date formats",
      detail: "Some filing dates use DD/MM/YYYY instead of YYYY-MM-DD.",
      severity: "warning",
    });
  }

  const revised = financials.filter((record) => record.revised);

  revised.forEach((record) => {
    issues.push({
      title: "Revised financial statement",
      detail: `${record.year} uses revised filing ${record.filingId}.`,
      severity: "info",
    });
  });

  const years = financials.map((record) => record.year);

  if (years.includes("2019-20") && !years.includes("2020-21")) {
    issues.push({
      title: "Missing financial year",
      detail: "No accounts filing was supplied for FY 2020-21.",
      severity: "warning",
    });
  }

  for (let i = 1; i < financials.length; i++) {
    const previous = financials[i - 1];
    const current = financials[i];

    const previousYear = Number(previous.year.slice(0, 4));
    const currentYear = Number(current.year.slice(0, 4));

   if (
  currentYear - previousYear === 1 &&
  previous.revenue > 0 &&
  current.revenue < previous.revenue * 0.5
) {
  const decline =
    ((previous.revenue - current.revenue) / previous.revenue) * 100;

  issues.push({
    title: "Significant revenue decline",
    detail: `Revenue fell from ₹${previous.revenue.toFixed(2)} lakh in ${previous.year} to ₹${current.revenue.toFixed(2)} lakh in ${current.year}, a decline of ${decline.toFixed(1)}%. This unusual movement should be verified.`,
    severity: "warning",
  });
  if (
  currentYear - previousYear === 1 &&
  previous.revenue > 0 &&
  current.revenue > previous.revenue * 5
) {
  const increase =
    ((current.revenue - previous.revenue) / previous.revenue) * 100;

  issues.push({
    title: "Unusually large revenue increase",
    detail: `Revenue increased from ₹${previous.revenue.toFixed(2)} lakh in ${previous.year} to ₹${current.revenue.toFixed(2)} lakh in ${current.year}, an increase of ${increase.toFixed(1)}%. This sharp rebound should be verified.`,
    severity: "warning",
  });
}

    }
  }

  const loan = filings.find(
    (filing) => filing.form === "Loan registered"
  );

  const repayment = filings.find(
    (filing) => filing.form === "Loan repaid"
  );

 if (
  loan &&
  repayment &&
  normalizeDate(repayment.filed) < normalizeDate(loan.filed)
) {
  issues.push({
    title: "Potential loan chronology mismatch",
    detail: `The repayment record dated ${normalizeDate(repayment.filed)} appears before the loan registration dated ${normalizeDate(loan.filed)}. Both records mention ${loan.lender} and ₹${(loan.amount_inr / 10000000).toFixed(2)} crore. Verify whether they refer to the same loan.`,
    severity: "warning",
  });
}
  
  return issues;
}

// Prepare all dashboard data
export function getDashboardData() {
  const filings = rawData.filings;

  const uniqueFilings = removeDuplicates(filings);

  const financials = getFinancialRecords(uniqueFilings);

  const issues = detectIssues(filings, financials);

  return {
    company: rawData.company,
    filings,
    uniqueFilings,
    financials,
    issues,
  };
}            