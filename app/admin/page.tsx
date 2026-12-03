import { BookOpen, FolderKanban, GraduationCap, Mail } from "lucide-react";
import { saveStatus } from "@/app/actions";
import { AdminCard, SaveButton } from "@/components/admin/form-fields";
import { AdminShell } from "@/components/admin/admin-shell";
import { readData } from "@/lib/store";

export default async function AdminDashboardPage() {
  const data = await readData();
  const stats = [
    { label: "Projects", value: data.projects.length, icon: FolderKanban },
    { label: "Blog Posts", value: data.blogs.length, icon: BookOpen },
    { label: "Education Items", value: data.education.length, icon: GraduationCap },
    { label: "Messages", value: data.messages.length, icon: Mail }
  ];

  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <AdminCard key={stat.label}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="mt-2 text-4xl font-black">{stat.value}</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-aqua/15 text-aqua">
                  <Icon size={24} />
                </div>
              </div>
            </AdminCard>
          );
        })}
      </div>
      <AdminCard>
        <form action={saveStatus} className="grid gap-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    data.status.enabled ? "bg-emerald-500" : "bg-slate-400"
                  }`}
                />
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-aqua">
                  Portfolio status
                </p>
              </div>
              <h2 className="mt-2 text-2xl font-black">Availability message</h2>
              <p className="mt-2 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
                Add a short note visitors can see beneath your introduction.
              </p>
            </div>
            <label className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3.5 py-2.5 text-sm font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
              <input
                type="checkbox"
                name="enabled"
                defaultChecked={data.status.enabled}
                className="h-4 w-4 accent-emerald-500"
              />
              Show on portfolio
            </label>
          </div>
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
            Status message
            <textarea
              name="message"
              required
              minLength={3}
              maxLength={120}
              rows={2}
              defaultValue={data.status.message}
              placeholder="Currently open to work and available for internships and collaborations."
              className="mt-2 w-full resize-y rounded-2xl border border-slate-200 bg-white/85 px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-slate-400 focus:border-aqua focus:ring-4 focus:ring-aqua/15 dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:placeholder:text-slate-500"
            />
            <span className="mt-1 block text-xs font-medium text-slate-500 dark:text-slate-400">
              Keep it concise, up to 120 characters.
            </span>
          </label>
          <div className="flex flex-col gap-4 border-t border-slate-200/70 pt-4 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {data.status.enabled
                ? "Your message is visible on the portfolio."
                : "Your message is hidden from visitors."}
            </p>
            <SaveButton label="Save status" />
          </div>
        </form>
      </AdminCard>
      <AdminCard>
        <h2 className="text-2xl font-bold">Content workflow</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
          Manage portfolio content from the protected dashboard. Public sections read from the same local datastore, and middleware redirects unauthenticated requests back to the login page.
        </p>
      </AdminCard>
    </AdminShell>
  );
}
