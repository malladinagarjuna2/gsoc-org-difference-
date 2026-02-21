document.getElementById("check").addEventListener("click", async () => {
  const resultList = document.getElementById("result");
  const status = document.getElementById("status");

  resultList.innerHTML = "";
  status.textContent = "Fetching 2025 organizations...";

  try {
    const orgs2025 = await fetchOrgs(2025);
    status.textContent = `Got ${orgs2025.length} orgs from 2025. Fetching 2026...`;

    const orgs2026 = await fetchOrgs(2026);
    status.textContent = `Got ${orgs2026.length} orgs from 2026. Comparing...`;

    const set2025 = new Set(orgs2025.map(name => name.toLowerCase().trim()));
    const newOrgs = orgs2026
      .filter(name => !set2025.has(name.toLowerCase().trim()))
      .sort();

    if (newOrgs.length === 0) {
      status.textContent = "No new organizations found in 2026.";
      return;
    }

    status.textContent = `${newOrgs.length} new org(s) in 2026 (out of ${orgs2026.length} total):`;

    newOrgs.forEach(name => {
      const li = document.createElement("li");
      li.textContent = name;
      resultList.appendChild(li);
    });

  } catch (err) {
    status.textContent = `Error: ${err.message}`;
    console.error(err);
  }
});

async function fetchOrgs(year) {
  const url = `https://summerofcode.withgoogle.com/api/program/${year}/organizations/`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${year} organizations`);
  }

  const data = await res.json();

  if (!Array.isArray(data) || data.length === 0) {
    throw new Error(`No organizations found for ${year}`);
  }

  return data.map(org => org.name.trim());
}
