type MeetingStatus = "pending" | "absence" | "ready";

type Meeting = {
  id: number;
  title: string;
  time: string;
  location: string;
  organizer: string;
  participants: number;
  responded: number;
  absences: number;
  status: MeetingStatus;
};

const meetings: Meeting[] = [
  {
    id: 1,
    title: "2분기 정산 리뷰",
    time: "오늘 10:30",
    location: "강남 오피스 12F",
    organizer: "재무팀",
    participants: 8,
    responded: 5,
    absences: 0,
    status: "pending",
  },
  {
    id: 2,
    title: "신규 온보딩 정책 협의",
    time: "오늘 14:00",
    location: "온라인",
    organizer: "People 팀",
    participants: 6,
    responded: 6,
    absences: 2,
    status: "absence",
  },
  {
    id: 3,
    title: "파트너십 킥오프",
    time: "오늘 16:30",
    location: "잠실 회의실 B",
    organizer: "사업개발팀",
    participants: 5,
    responded: 5,
    absences: 0,
    status: "ready",
  },
];

const statusContent: Record<
  MeetingStatus,
  {
    label: string;
    description: string;
    cta: string;
    badgeClassName: string;
    buttonClassName: string;
  }
> = {
  pending: {
    label: "미응답 있음",
    description: "참석 여부를 아직 받지 못한 사람이 있어요.",
    cta: "응답 확인",
    badgeClassName: "bg-blue-50 text-blue-700",
    buttonClassName: "bg-blue-600 text-white hover:bg-blue-700",
  },
  absence: {
    label: "불참 있음",
    description: "불참자가 있어 대체 참석자를 확인해야 해요.",
    cta: "대체 참석 요청",
    badgeClassName: "bg-orange-50 text-orange-700",
    buttonClassName: "bg-slate-900 text-white hover:bg-black",
  },
  ready: {
    label: "확정 가능",
    description: "모든 참석 조건이 맞아 회의를 확정할 수 있어요.",
    cta: "회의 확정",
    badgeClassName: "bg-emerald-50 text-emerald-700",
    buttonClassName: "bg-emerald-600 text-white hover:bg-emerald-700",
  },
};

export default function Home() {
  const pendingCount = meetings.filter((meeting) => meeting.status === "pending")
    .length;
  const absenceCount = meetings.filter((meeting) => meeting.status === "absence")
    .length;
  const readyCount = meetings.filter((meeting) => meeting.status === "ready")
    .length;

  return (
    <main className="min-h-screen bg-[#f7f8fa] text-slate-950">
      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600">Meeting Hub</p>
            <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] sm:text-5xl">
              오늘 확정할 회의
            </h1>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              응답이 멈춘 회의부터 바로 확정할 수 있는 회의까지, 지금 필요한
              액션만 모아봤어요.
            </p>
          </div>

          <div className="rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm font-medium text-slate-500">오늘 처리할 회의</p>
            <p className="mt-1 text-3xl font-bold">{meetings.length}건</p>
          </div>
        </header>

        <div className="grid gap-3 sm:grid-cols-3">
          <SummaryItem label="미응답 확인" value={pendingCount} />
          <SummaryItem label="대체 참석 필요" value={absenceCount} />
          <SummaryItem label="확정 가능" value={readyCount} />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {meetings.map((meeting) => {
            const status = statusContent[meeting.status];
            const responseRate = Math.round(
              (meeting.responded / meeting.participants) * 100,
            );

            return (
              <article
                className="flex min-h-[300px] flex-col rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                key={meeting.id}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${status.badgeClassName}`}
                  >
                    {status.label}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {meeting.time}
                  </span>
                </div>

                <div className="mt-5">
                  <h2 className="text-xl font-bold tracking-[-0.01em]">
                    {meeting.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {status.description}
                  </p>
                </div>

                <dl className="mt-5 grid gap-3 text-sm">
                  <InfoRow label="주관" value={meeting.organizer} />
                  <InfoRow label="장소" value={meeting.location} />
                  <InfoRow
                    label="응답"
                    value={`${meeting.responded}/${meeting.participants}명`}
                  />
                </dl>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-600">응답률</span>
                    <span className="font-semibold text-slate-900">
                      {responseRate}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{ width: `${responseRate}%` }}
                    />
                  </div>
                </div>

                <div className="mt-auto pt-6">
                  <button
                    className={`h-12 w-full rounded-xl text-base font-bold transition ${status.buttonClassName}`}
                    type="button"
                  >
                    {status.cta}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function SummaryItem({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold">{value}건</p>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-slate-500">{label}</dt>
      <dd className="truncate text-right font-semibold text-slate-800">
        {value}
      </dd>
    </div>
  );
}
