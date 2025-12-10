import ConcertBanner from "@/components/ConcertBanner";
import TicketList from "@/components/TicketList";

export default function Home() {
  return (
    <main style={{ backgroundColor: '#000', minHeight: '100vh' }}>
      <ConcertBanner />
      <TicketList />
    </main>
  );
}
