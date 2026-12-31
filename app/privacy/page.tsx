export const metadata = { title: "Privacy Policy — GigMate" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4">
      <h1 className="text-2xl font-bold">Privacy Policy</h1>
      <p className="text-muted-foreground">
        We respect your privacy. GigMate stores your profile, settings, and entries
        in a secure database with Row Level Security so only you can access your data.
      </p>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Data we store</h2>
        <ul className="list-inside list-disc text-muted-foreground">
          <li>Email address (for sign-in)</li>
          <li>Settings (mileage rate, tax rate)</li>
          <li>Earning entries (platform, times, amounts, notes)</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Data sharing</h2>
        <p className="text-muted-foreground">
          We do not sell your data. Data is only shared with service providers we use to
          run GigMate (e.g., authentication, hosting & email delivery). You may export your data to CSV
          at any time.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Contact</h2>
        <p className="text-muted-foreground">
          Questions? Reach out through{" "}
          <a
            href="https://hectorvirrey.com/#contact"
            className="font-medium text-primary underline underline-offset-4"
          >
            hectorvirrey.com
          </a>
          .
        </p>
      </section>
    </div>
  );
}
