import Card from "./components/card";
import WarningCard from "./components/event-card";

function App() {
  return (
    <div className="flex flex-wrap justify-center gap-6 p-8 bg-gray-50 min-h-screen">

      <WarningCard title="Main Container">
      <div className="space-y-4 scale-90"> {/* Scale down inner cards slightly */}
         <Card>
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Event</span>
        <h1 className="mt-3 text-2xl font-semibold text-gray-900">Site Tour</h1>
        <p className="mt-2 text-sm text-gray-600">Tuesday · 9 AM</p>
      </Card>
      <Card>
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Photo</span>
        <h1 className="mt-3 text-2xl font-semibold text-gray-900">Cohort 3</h1>
        <p className="mt-2 text-sm text-gray-600">Group photo</p>
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGhvdG98ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=500&q=60"
          alt="Cohort 3 group photo"
          className="mt-4 h-28 w-full rounded-2xl object-cover"
        />
      </Card>
      <Card>
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Quote</span>
        <blockquote className="mt-4 text-xl font-semibold text-gray-900">“Build the future”</blockquote>
        <cite className="mt-4 block text-sm font-medium text-gray-600">— H.M. the King</cite>
      </Card>
        
      </div>
    </WarningCard>
    </div>
  );
}

export default App;
