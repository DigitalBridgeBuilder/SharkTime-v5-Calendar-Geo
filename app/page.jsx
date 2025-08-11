export default function Home(){
  return (
    <main className="container">
      <div className="title">SharkTime</div>
      <div className="card">
        <div className="label">Open the calendar to load windows using your location.</div>
        <a href="/calendar"><button>Open Calendar</button></a>
      </div>
    </main>
  );
}
