import os
from reportlab.pdfgen import canvas
from openpyxl import Workbook
from reportlab.lib.pagesizes import letter

def generate_excel():
    wb = Workbook()
    ws = wb.active
    ws.title = "Maintenance Log"
    ws.append(["Date", "Equipment", "Technician", "Task", "Status"])
    ws.append(["2026-06-01", "Pump-204", "John Doe", "Replace O-rings", "Completed"])
    ws.append(["2026-06-15", "Pump-204", "Jane Smith", "Lubricate bearings", "Completed"])
    ws.append(["2026-06-25", "Valve-101", "John Doe", "Pressure test", "Pending"])
    
    # Save the file
    wb.save(os.path.join("backend", "sample_docs", "maintenance_log.xlsx"))

def generate_pdf(filename, title, content_lines):
    path = os.path.join("backend", "sample_docs", filename)
    c = canvas.Canvas(path, pagesize=letter)
    c.setFont("Helvetica-Bold", 16)
    c.drawString(72, 750, title)
    
    c.setFont("Helvetica", 12)
    y_position = 710
    for line in content_lines:
        c.drawString(72, y_position, line)
        y_position -= 20
        if y_position < 72:
            c.showPage()
            c.setFont("Helvetica", 12)
            y_position = 750
            
    c.save()

def create_samples():
    # 1. Maintenance Log (Excel)
    generate_excel()
    
    # 2. SOP (PDF)
    sop_content = [
        "Standard Operating Procedure for Pump-204",
        "Document Ref: SOP-P204-v1.2",
        "",
        "1. Purpose",
        "This document outlines the standard operation for centrifugal Pump-204.",
        "",
        "2. Safety Guidelines",
        "Operators must wear appropriate PPE. Ensure isolation valves are fully closed",
        "before any maintenance activity.",
        "",
        "3. Operation Steps",
        "a) Verify power supply is active.",
        "b) Open suction valve 100%.",
        "c) Start the motor.",
        "d) Slowly open the discharge valve.",
        "",
        "4. Regulatory References",
        "Must comply with OISD-STD-119 regarding pump operations in hydrocarbon service."
    ]
    generate_pdf("sop.pdf", "Standard Operating Procedure: Pump-204", sop_content)
    
    # 3. Inspection Report (PDF)
    inspection_content = [
        "Routine Inspection Report",
        "Date: 2026-06-20",
        "Inspector: Alice Johnson",
        "Equipment Inspected: Pump-204",
        "",
        "Findings:",
        "- Casing looks intact, no visible leaks.",
        "- Minor vibration observed at non-drive end bearing.",
        "- Seal pot fluid level is normal.",
        "- Need to schedule vibration analysis next month.",
        "",
        "Overall Status: Operational, with minor monitoring required."
    ]
    generate_pdf("inspection_report.pdf", "Inspection Report - June 2026", inspection_content)
    
    # 4. Incident Report (PDF)
    incident_content = [
        "Incident Report",
        "Date of Incident: 2026-05-10",
        "Location: Unit 3, Main floor",
        "Equipment Involved: Pump-204",
        "",
        "Description of Event:",
        "During shift change, a minor leak was detected near the mechanical seal of Pump-204.",
        "The pump was immediately stopped by the operator.",
        "The standby pump was engaged. Estimated 2 liters of fluid leaked.",
        "",
        "Root Cause Analysis:",
        "The mechanical seal failed prematurely due to abrasive particles in the fluid.",
        "",
        "Corrective Action:",
        "Replaced mechanical seal and flushed the piping. Revised maintenance schedule to",
        "include more frequent strainer checks."
    ]
    generate_pdf("incident_report.pdf", "Incident Report IR-2026-045", incident_content)
    
    print("Sample documents generated successfully.")

if __name__ == "__main__":
    create_samples()
