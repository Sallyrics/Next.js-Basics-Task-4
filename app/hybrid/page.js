export const dynamic = "force-dynamic";

export default async function HybridPage() {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000";

  let news = [];
  let user = { name: "Guest" };

  try {
    // 1. Static / ISR section (cached and revalidated every 30 seconds)
    const newsResponse = await fetch(`${baseUrl}/api/users`, {
      next: { revalidate: 30 },
    });
    if (newsResponse.ok) {
      news = await newsResponse.json();
    }

    // 2. Dynamic / SSR section (fetched fresh on every request)
    const userResponse = await fetch(`${baseUrl}/api/users/1`, {
      cache: "no-store",
    });
    if (userResponse.ok) {
      user = await userResponse.json();
    }
  } catch (error) {
    console.error("Failed to fetch hybrid data:", error);
  }

  const dynamicTime = new Date().toLocaleTimeString();

  return (
    <main>
      <h1>Hybrid Rendering Page</h1>

      {/* Static / ISR Section */}
      <section>
        <h2>Latest News (Static / ISR)</h2>
        <ul>
          {news.map((item) => (
            <li key={item.id}>{item.name}</li>
          ))}
        </ul>
      </section>

      {/* Dynamic / SSR Section */}
      <section>
        <h2>User Dashboard (Dynamic / SSR)</h2>
        <p>Welcome back, {user.name}!</p>
        <p>Request rendered at: {dynamicTime}</p>
      </section>
    </main>
  );
}
