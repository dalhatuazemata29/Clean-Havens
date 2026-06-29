import { isAdminAuthed } from "@/lib/admin-auth";
import { getAllOrders, getOrderStats } from "@/lib/orders";
import { AdminLogin } from "@/components/admin-login";
import { AdminLogout } from "@/components/admin-logout";
import { formatPriceDecimal } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Owner Dashboard — Clean Havens",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthed();
  if (!authed) {
    return <AdminLogin />;
  }

  const [ordersList, stats] = await Promise.all([
    getAllOrders(),
    getOrderStats(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-heaven-700">
            Owner dashboard
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight">
            Bookings
          </h1>
        </div>
        <AdminLogout />
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total bookings" value={String(stats.count)} />
        <StatCard label="New (last 24h)" value={String(stats.today)} accent />
        <StatCard
          label="Total revenue"
          value={formatPriceDecimal(stats.revenue)}
        />
      </div>

      {/* Orders */}
      <div className="mt-10">
        {ordersList.length === 0 ? (
          <div className="rounded-3xl bg-white p-16 text-center ring-1 ring-ink-900/5">
            <p className="font-serif text-xl">No bookings yet</p>
            <p className="mt-2 text-sm text-ink-900/55">
              New customer bookings will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {ordersList.map((order) => (
              <article
                key={order.id}
                className="rounded-3xl bg-white p-6 ring-1 ring-ink-900/5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg font-semibold text-heaven-700">
                        {order.reference}
                      </span>
                      <span className="rounded-full bg-heaven-100 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-heaven-800">
                        {order.status}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-ink-900/45">
                      {new Date(order.createdAt).toLocaleString("en-US", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                  <span className="font-serif text-xl font-semibold">
                    {formatPriceDecimal(order.total)}
                  </span>
                </div>

                <div className="mt-5 grid gap-6 sm:grid-cols-2">
                  {/* Customer */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900/45">
                      Customer
                    </h3>
                    <p className="mt-2 font-semibold">{order.customerName}</p>
                    <div className="mt-1 space-y-0.5 text-sm text-ink-900/65">
                      <p>
                        <a
                          href={`mailto:${order.email}`}
                          className="text-heaven-700 hover:underline"
                        >
                          {order.email}
                        </a>
                      </p>
                      <p>
                        <a
                          href={`tel:${order.phone}`}
                          className="text-heaven-700 hover:underline"
                        >
                          {order.phone}
                        </a>
                      </p>
                      <p className="pt-1 text-ink-900/65">
                        {order.address}, {order.city} {order.postalCode}
                      </p>
                      {order.scheduledDate && (
                        <p className="pt-1">
                          <span className="font-medium">Preferred date:</span>{" "}
                          {order.scheduledDate}
                        </p>
                      )}
                      {order.notes && (
                        <p className="pt-1 italic text-ink-900/55">
                          “{order.notes}”
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Services */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-900/45">
                      Services booked
                    </h3>
                    <ul className="mt-2 space-y-1.5">
                      {order.items.map((item) => (
                        <li
                          key={item.slug}
                          className="flex items-center justify-between gap-3 text-sm"
                        >
                          <span className="text-ink-900/75">
                            {item.quantity}× {item.name}
                          </span>
                          <span className="font-medium">
                            {formatPriceDecimal(item.price * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 border-t border-ink-900/5 pt-2 text-xs text-ink-900/55">
                      <div className="flex justify-between">
                        <span>Subtotal</span>
                        <span>{formatPriceDecimal(order.subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax</span>
                        <span>{formatPriceDecimal(order.tax)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl p-6 ring-1 ${
        accent
          ? "bg-heaven-600 text-white ring-heaven-600"
          : "bg-white ring-ink-900/5"
      }`}
    >
      <p
        className={`text-xs font-semibold uppercase tracking-wider ${
          accent ? "text-white/70" : "text-ink-900/45"
        }`}
      >
        {label}
      </p>
      <p className="mt-2 font-serif text-3xl font-semibold">{value}</p>
    </div>
  );
}
