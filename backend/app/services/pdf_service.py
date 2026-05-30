from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import cm
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.enums import TA_CENTER, TA_LEFT
import io

def generate_interview_report(session_data: dict) -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=A4,
        rightMargin=2*cm,
        leftMargin=2*cm,
        topMargin=2*cm,
        bottomMargin=2*cm
    )

    styles = getSampleStyleSheet()

    title_style = ParagraphStyle("Title", fontSize=22, textColor=colors.HexColor("#3B82F6"),
        spaceAfter=4, alignment=TA_CENTER, fontName="Helvetica-Bold")

    subtitle_style = ParagraphStyle("Subtitle", fontSize=11, textColor=colors.HexColor("#6B7280"),
        spaceAfter=16, alignment=TA_CENTER)

    section_style = ParagraphStyle("Section", fontSize=13, textColor=colors.HexColor("#111827"),
        spaceBefore=14, spaceAfter=8, fontName="Helvetica-Bold")

    label_style = ParagraphStyle("Label", fontSize=10, textColor=colors.HexColor("#1D4ED8"),
        fontName="Helvetica-Bold")

    value_style = ParagraphStyle("Value", fontSize=10, textColor=colors.HexColor("#111827"))

    q_style = ParagraphStyle("Q", fontSize=10, textColor=colors.HexColor("#111827"),
        fontName="Helvetica-Bold", leading=14)

    body_style = ParagraphStyle("Body", fontSize=9, textColor=colors.HexColor("#374151"),
        leading=13)

    score_style = ParagraphStyle("Score", fontSize=11, fontName="Helvetica-Bold",
        alignment=TA_CENTER)

    elements = []

    # ── Header ──
    elements.append(Paragraph("AI Interview Assistant", title_style))
    elements.append(Paragraph(" ", subtitle_style))
    elements.append(HRFlowable(width="100%", thickness=1, color=colors.HexColor("#E5E7EB")))
    elements.append(Spacer(1, 12))

    # ── Summary ──
    questions = session_data.get("questions", [])
    answered = [q for q in questions if q.get("score") is not None]
    avg_score = round(sum(q["score"] for q in answered) / len(answered), 1) if answered else 0
    score_color = "#22C55E" if avg_score >= 7 else "#EAB308" if avg_score >= 5 else "#EF4444"

    info_data = [
        [Paragraph("Job Title", label_style), Paragraph(session_data.get("job_title", "N/A"), value_style)],
        [Paragraph("Experience", label_style), Paragraph(session_data.get("experience", "N/A"), value_style)],
        [Paragraph("Questions Answered", label_style), Paragraph(f"{len(answered)} / {len(questions)}", value_style)],
        [Paragraph("Overall Score", label_style), Paragraph(f"{avg_score} / 10", ParagraphStyle("S", fontSize=11,
            fontName="Helvetica-Bold", textColor=colors.HexColor(score_color)))],
    ]

    info_table = Table(info_data, colWidths=[5*cm, 12*cm])
    info_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#EFF6FF")),
        ("ROWBACKGROUNDS", (1, 0), (1, -1), [colors.white, colors.HexColor("#F9FAFB")]),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#E5E7EB")),
        ("PADDING", (0, 0), (-1, -1), 8),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
    ]))
    elements.append(info_table)
    elements.append(Spacer(1, 16))

    # ── Questions Breakdown ──
    elements.append(Paragraph("Questions & Answers Breakdown", section_style))
    elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor("#E5E7EB")))
    elements.append(Spacer(1, 8))

    for i, q in enumerate(questions):
        score = q.get("score")
        feedback = q.get("feedback") or "No feedback provided"
        answer = q.get("answer") or "Not answered"
        q_color = "#22C55E" if score and score >= 7 else "#EAB308" if score and score >= 5 else "#EF4444"
        score_text = f"{score}/10" if score is not None else "N/A"

        q_data = [
            [
                Paragraph(f"Q{i+1}: {q.get('text', '')}", q_style),
                Paragraph(score_text, ParagraphStyle("SC", fontSize=12, fontName="Helvetica-Bold",
                    textColor=colors.HexColor(q_color), alignment=TA_CENTER))
            ],
            [
                Paragraph(f"<b>Answer:</b> {answer}", body_style),
                ""
            ],
            [
                Paragraph(f"<b>Feedback:</b> {feedback}", body_style),
                ""
            ],
        ]

        q_table = Table(q_data, colWidths=[14*cm, 3*cm])
        q_table.setStyle(TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#F3F4F6")),
            ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#E5E7EB")),
            ("PADDING", (0, 0), (-1, -1), 8),
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("SPAN", (0, 1), (1, 1)),
            ("SPAN", (0, 2), (1, 2)),
        ]))
        elements.append(q_table)
        elements.append(Spacer(1, 8))

    doc.build(elements)
    buffer.seek(0)
    return buffer.read()