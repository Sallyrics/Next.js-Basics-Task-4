export default async function HybridPage() {
  // 1. Static / ISR section (cached and revalidated every 30 seconds)
  const newsResponse = await fetch('http://localhost:3000/api/users', {
    next: { revalidate: 30 },
  });
  const news = await newsResponse.json();

  // 2. Dynamic / SSR section (fetched fresh on every request)
  const userResponse = await fetch('http://localhost:3000/api/users/1', {
    cache: 'no-store',
  });
  const user = await userResponse.json();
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
