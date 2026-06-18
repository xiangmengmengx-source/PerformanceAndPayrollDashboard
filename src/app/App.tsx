import { Trophy, AlertTriangle, TrendingUp, Clock, CheckCircle2, XCircle, Timer } from "lucide-react";

// Mock data
const teamData = [
  {
    id: "A-001",
    name: "Sarah Chen",
    baseTasks: [
      { code: "20260406-SC-5K", units: 1200, status: "early" }
    ],
    extraTasks: [
      { code: "20260408-FF-2K", units: 850, type: "firefighting" },
      { code: "20260410-EX-3K", units: 520, type: "extra" }
    ],
    accuracy: 98.5,
    basePay: 400,
    bonus: 285,
    totalPay: 685,
    feedback: "Extremely Proactive",
    status: "champion"
  },
  {
    id: "A-002",
    name: "Marcus Johnson",
    baseTasks: [
      { code: "20260406-MJ-4K", units: 1050, status: "on_time" }
    ],
    extraTasks: [
      { code: "20260409-EX-1K", units: 380, type: "extra" }
    ],
    accuracy: 96.2,
    basePay: 400,
    bonus: 145,
    totalPay: 545,
    feedback: "Consistently reliable",
    status: "completed"
  },
  {
    id: "A-003",
    name: "Priya Sharma",
    baseTasks: [
      { code: "20260406-PS-6K", units: 1150, status: "early" }
    ],
    extraTasks: [
      { code: "20260407-FF-3K", units: 620, type: "firefighting" }
    ],
    accuracy: 97.8,
    basePay: 400,
    bonus: 220,
    totalPay: 620,
    feedback: "Great edge case catches",
    status: "completed"
  },
  {
    id: "A-004",
    name: "Alex Rivera",
    baseTasks: [
      { code: "20260406-AR-5K", units: 1000, status: "on_time" }
    ],
    extraTasks: [
      { code: "20260411-EX-2K", units: 280, type: "extra" }
    ],
    accuracy: 94.1,
    basePay: 400,
    bonus: 95,
    totalPay: 495,
    feedback: "Solid performance",
    status: "completed"
  },
  {
    id: "A-005",
    name: "Jamie Park",
    baseTasks: [
      { code: "20260406-JP-4K", units: 920, status: "late" }
    ],
    extraTasks: [],
    accuracy: 91.3,
    basePay: 400,
    bonus: -30,
    totalPay: 370,
    feedback: "Needs quality improvement",
    status: "in_review"
  },
  {
    id: "A-006",
    name: "Taylor Brooks",
    baseTasks: [
      { code: "20260406-TB-3K", units: 650, status: "late" }
    ],
    extraTasks: [],
    accuracy: 82.7,
    basePay: 400,
    bonus: -125,
    totalPay: 275,
    feedback: "Unresponsive to feedback",
    status: "warning"
  },
  {
    id: "A-007",
    name: "Jordan Lee",
    baseTasks: [
      { code: "20260406-JL-5K", units: 1080, status: "on_time" }
    ],
    extraTasks: [
      { code: "20260408-EX-2K", units: 450, type: "extra" }
    ],
    accuracy: 95.8,
    basePay: 400,
    bonus: 165,
    totalPay: 565,
    feedback: "Quick turnaround",
    status: "completed"
  },
  {
    id: "A-008",
    name: "Casey Morgan",
    baseTasks: [
      { code: "20260406-CM-4K", units: 980, status: "on_time" }
    ],
    extraTasks: [
      { code: "20260410-EX-1K", units: 180, type: "extra" }
    ],
    accuracy: 93.4,
    basePay: 400,
    bonus: 75,
    totalPay: 475,
    feedback: "Good progress",
    status: "completed"
  }
];

const champion = teamData.find(m => m.status === "champion");
const warning = teamData.find(m => m.status === "warning");

const caseHighlights = [
  {
    title: "Critical Occlusion Detection",
    annotator: "Sarah Chen",
    description: "Caught a rare pedestrian occlusion case that would have caused false negative in autonomous driving scenario. Prevented potential safety issue.",
    impact: "High"
  },
  {
    title: "Late Submission Pattern",
    annotator: "Taylor Brooks",
    description: "Multiple batches submitted 24-48 hours past deadline without prior communication. Caused downstream pipeline delays affecting 3 QA cycles.",
    impact: "Negative"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] p-8">
      <div className="max-w-[1600px] mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[28px] font-semibold text-[#0a0a0a] tracking-tight">
              Weekly Performance & Payroll
            </h1>
            <p className="text-[14px] text-[#737373] mt-1">
              Week of April 6-12, 2026
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-[#e5e5e5] rounded-lg">
            <div className="size-2 bg-[#22c55e] rounded-full"></div>
            <span className="text-[13px] text-[#525252]">8 Active Annotators</span>
          </div>
        </div>

        {/* Honor & Warning Board */}
        <div className="grid grid-cols-2 gap-4">
          {/* Champion Card */}
          {champion && (
            <div className="bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] border-2 border-[#22c55e] rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Trophy className="size-5 text-[#16a34a]" />
                  <h3 className="text-[15px] font-semibold text-[#0a0a0a]">
                    Top Performer
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#22c55e] text-white text-[11px] font-medium rounded-full">
                  CHAMPION
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-[24px] font-semibold text-[#0a0a0a]">
                    {champion.name}
                  </p>
                  <p className="text-[13px] text-[#525252]">{champion.id}</p>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#22c55e]/20">
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Total Units
                    </p>
                    <p className="text-[20px] font-semibold text-[#0a0a0a]">
                      {champion.baseTasks.reduce((sum, t) => sum + t.units, 0) +
                       champion.extraTasks.reduce((sum, t) => sum + t.units, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Extra Tasks
                    </p>
                    <p className="text-[20px] font-semibold text-[#f59e0b]">
                      +{champion.extraTasks.reduce((sum, t) => sum + t.units, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Accuracy
                    </p>
                    <p className="text-[20px] font-semibold text-[#16a34a]">
                      {champion.accuracy}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <TrendingUp className="size-4 text-[#16a34a]" />
                  <span className="text-[13px] text-[#16a34a] font-medium">
                    {champion.feedback}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Warning Card */}
          {warning && (
            <div className="bg-gradient-to-br from-[#fef2f2] to-[#fee2e2] border-2 border-[#ef4444] rounded-xl p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="size-5 text-[#dc2626]" />
                  <h3 className="text-[15px] font-semibold text-[#0a0a0a]">
                    Needs Improvement
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#ef4444] text-white text-[11px] font-medium rounded-full">
                  WARNING
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-[24px] font-semibold text-[#0a0a0a]">
                    {warning.name}
                  </p>
                  <p className="text-[13px] text-[#525252]">{warning.id}</p>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#ef4444]/20">
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Total Units
                    </p>
                    <p className="text-[20px] font-semibold text-[#0a0a0a]">
                      {warning.baseTasks.reduce((sum, t) => sum + t.units, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Extra Tasks
                    </p>
                    <p className="text-[20px] font-semibold text-[#737373]">
                      0
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#525252] uppercase tracking-wide mb-1">
                      Accuracy
                    </p>
                    <p className="text-[20px] font-semibold text-[#dc2626]">
                      {warning.accuracy}%
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <Clock className="size-4 text-[#dc2626]" />
                  <span className="text-[13px] text-[#dc2626] font-medium">
                    {warning.feedback}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main Performance Table */}
        <div className="bg-white border border-[#e5e5e5] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#e5e5e5]">
            <h2 className="text-[16px] font-semibold text-[#0a0a0a]">
              Full Team Breakdown
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#e5e5e5] bg-[#fafafa]">
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Name / ID
                  </th>
                  <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Base Tasks
                  </th>
                  <th className="text-left px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Extra / Firefighting
                  </th>
                  <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Accuracy
                  </th>
                  <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Base Pay
                  </th>
                  <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Bonuses
                  </th>
                  <th className="text-right px-4 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Total Pay
                  </th>
                  <th className="text-left px-6 py-3 text-[11px] font-semibold text-[#525252] uppercase tracking-wide">
                    Admin Feedback
                  </th>
                </tr>
              </thead>
              <tbody>
                {teamData.map((member, idx) => (
                  <tr
                    key={member.id}
                    className={`border-b border-[#f5f5f5] hover:bg-[#fafafa] transition-colors ${
                      member.status === "champion" ? "bg-[#f0fdf4]/30" : ""
                    } ${member.status === "warning" ? "bg-[#fef2f2]/30" : ""}`}
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center text-white text-[12px] font-semibold">
                          {member.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-[14px] font-medium text-[#0a0a0a]">
                            {member.name}
                          </p>
                          <p className="text-[12px] text-[#737373]">{member.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="space-y-1">
                        {member.baseTasks.map((task, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div>
                              <p className="text-[13px] text-[#0a0a0a] font-medium">
                                {task.code}
                              </p>
                              <p className="text-[12px] text-[#737373]">
                                {task.units.toLocaleString()} units
                              </p>
                            </div>
                            <div className="ml-auto">
                              {task.status === "early" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#dcfce7] text-[#16a34a] rounded text-[10px] font-medium">
                                  <CheckCircle2 className="size-3" />
                                  Early
                                </span>
                              )}
                              {task.status === "on_time" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#eff6ff] text-[#3b82f6] rounded text-[10px] font-medium">
                                  <Timer className="size-3" />
                                  On Time
                                </span>
                              )}
                              {task.status === "late" && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#fee2e2] text-[#dc2626] rounded text-[10px] font-medium">
                                  <XCircle className="size-3" />
                                  Late
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      {member.extraTasks.length > 0 ? (
                        <div className="space-y-1">
                          {member.extraTasks.map((task, i) => (
                            <div key={i}>
                              <p className="text-[13px] text-[#0a0a0a] font-medium">
                                {task.code}
                              </p>
                              <div className="flex items-center gap-2">
                                <p className="text-[12px] text-[#737373]">
                                  {task.units.toLocaleString()} units
                                </p>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                                  task.type === "firefighting"
                                    ? "bg-[#fef3c7] text-[#d97706]"
                                    : "bg-[#e0e7ff] text-[#6366f1]"
                                }`}>
                                  {task.type === "firefighting" ? "Firefighting" : "Extra"}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[13px] text-[#a3a3a3]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className={`text-[15px] font-semibold ${
                          member.accuracy >= 95 ? "text-[#22c55e]" :
                          member.accuracy >= 90 ? "text-[#f59e0b]" :
                          "text-[#ef4444]"
                        }`}>
                          {member.accuracy}%
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          member.accuracy >= 95 ? "bg-[#dcfce7] text-[#16a34a]" :
                          member.accuracy >= 90 ? "bg-[#fef3c7] text-[#d97706]" :
                          "bg-[#fee2e2] text-[#dc2626]"
                        }`}>
                          {member.accuracy >= 95 ? "Excellent" :
                           member.accuracy >= 90 ? "Good" : "Needs Work"}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-[14px] text-[#525252]">
                        ${member.basePay}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className={`text-[14px] font-semibold ${
                        member.bonus > 0 ? "text-[#22c55e]" :
                        member.bonus < 0 ? "text-[#ef4444]" :
                        "text-[#a3a3a3]"
                      }`}>
                        {member.bonus > 0 ? `+$${member.bonus}` :
                         member.bonus < 0 ? `-$${Math.abs(member.bonus)}` :
                         "$0"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <span className="text-[18px] font-semibold text-[#0a0a0a]">
                        ${member.totalPay}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] font-medium ${
                        member.status === "champion" ? "bg-[#dcfce7] text-[#16a34a]" :
                        member.status === "warning" ? "bg-[#fee2e2] text-[#dc2626]" :
                        member.status === "in_review" ? "bg-[#fef3c7] text-[#d97706]" :
                        "bg-[#f5f5f5] text-[#525252]"
                      }`}>
                        {member.feedback}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-[#fafafa] border-t border-[#e5e5e5] flex items-center justify-between">
            <p className="text-[13px] text-[#525252]">
              Total team output: <span className="font-semibold text-[#0a0a0a]">
                {teamData.reduce((acc, m) =>
                  acc + m.baseTasks.reduce((sum, t) => sum + t.units, 0) +
                  m.extraTasks.reduce((sum, t) => sum + t.units, 0), 0
                ).toLocaleString()} units
              </span>
            </p>
            <p className="text-[13px] text-[#525252]">
              Total payroll: <span className="font-semibold text-[#0a0a0a]">
                ${teamData.reduce((acc, m) => acc + m.totalPay, 0).toLocaleString()}
              </span>
            </p>
          </div>
        </div>

        {/* Case Highlights */}
        <div className="bg-white border border-[#e5e5e5] rounded-xl p-6">
          <h2 className="text-[16px] font-semibold text-[#0a0a0a] mb-4">
            Case Highlights
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {caseHighlights.map((highlight, idx) => (
              <div
                key={idx}
                className={`border-2 rounded-lg p-4 ${
                  highlight.impact === "High"
                    ? "border-[#22c55e] bg-[#f0fdf4]"
                    : "border-[#ef4444] bg-[#fef2f2]"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 size-24 rounded-lg flex items-center justify-center text-[10px] font-medium ${
                    highlight.impact === "High"
                      ? "bg-[#dcfce7] text-[#16a34a]"
                      : "bg-[#fee2e2] text-[#dc2626]"
                  }`}>
                    Case Image
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-[14px] font-semibold text-[#0a0a0a]">
                        {highlight.title}
                      </h3>
                      <span className={`flex-shrink-0 px-2 py-0.5 rounded text-[10px] font-medium ${
                        highlight.impact === "High"
                          ? "bg-[#22c55e] text-white"
                          : "bg-[#ef4444] text-white"
                      }`}>
                        {highlight.impact}
                      </span>
                    </div>
                    <p className="text-[12px] text-[#525252] mb-2">
                      {highlight.description}
                    </p>
                    <p className="text-[11px] text-[#737373]">
                      Annotator: <span className="font-medium text-[#0a0a0a]">{highlight.annotator}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}