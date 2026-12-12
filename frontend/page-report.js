"use strict";

(() => {
  const { mountShell, showToast, apiGet, apiPost, IS_STATIC_DEMO } = MiniSIEM;

  function render(data) {
    const rep = document.getElementById("report-pre");
    const cli = document.getElementById("cli-pre");
    rep.textContent = (data.report_text && data.report_text.trim())
      ? data.report_text
      : 'Click "Generate Fresh Report" to export and preview incident_report.txt.';
    cli.textContent = data.cli_output || "(No CLI output yet)";
  }

  async function init() {
    mountShell("report");
    if (IS_STATIC_DEMO) {
      document.getElementById("btn-generate").textContent = "Reload Demo Report";
      document.getElementById("report-download").href = "./incident_report.txt";
    }
    try {
      const data = await apiGet("/api/state");
      render(data);
    } catch (err) {
      showToast(`Backend error: ${err.message}`, "error");
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();

    document.getElementById("btn-generate").addEventListener("click", async () => {
      try {
        const data = await apiPost("/api/export");
        render(data);
        showToast(IS_STATIC_DEMO
          ? "Loaded the report from the bundled demo snapshot."
          : "Fresh report exported to incident_report.txt.");
      } catch (err) {
        showToast(err.message, "error");
      }
    });

    document.getElementById("btn-copy").addEventListener("click", async () => {
      const text = document.getElementById("report-pre").textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        showToast("Report copied to clipboard.");
      } catch {
        showToast("Copy unavailable — use Download .txt instead.", "error");
      }
    });
  });
})();
