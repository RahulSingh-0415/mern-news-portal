export default function Page() {
  return (
    <main className="min-h-[60vh] px-6 py-10">
      <section className="mx-auto max-w-2xl">
        <h1 className="text-2xl font-semibold text-balance">MERN News Portal Template</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This Next.js page is only for preview; the real app runs as a separate Vite client and Express server.
        </p>

        <div className="mt-6 grid gap-4">
          <div className="rounded-lg border p-4">
            <h2 className="font-medium">Server (Express + MongoDB)</h2>
            <ol className="mt-2 list-decimal pl-5 space-y-1 text-sm">
              <li>cd server</li>
              <li>Copy .env.example to .env and set MONGO_URI, JWT_SECRET, CLIENT_URL, SMTP if desired</li>
              <li>npm install</li>
              <li>npm run dev (default http://localhost:5000)</li>
            </ol>
          </div>

          <div className="rounded-lg border p-4">
            <h2 className="font-medium">Client (Vite + React)</h2>
            <ol className="mt-2 list-decimal pl-5 space-y-1 text-sm">
              <li>cd client</li>
              <li>Copy .env.example to .env and set VITE_API_URL (e.g. http://localhost:5000/api)</li>
              <li>npm install</li>
              <li>npm run dev (default http://localhost:5173)</li>
            </ol>
          </div>

          <div className="rounded-lg border p-4">
            <h2 className="font-medium">Admin Role</h2>
            <p className="mt-2 text-sm">
              After registering a user, set its role to "admin" in MongoDB to access the admin panel.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
