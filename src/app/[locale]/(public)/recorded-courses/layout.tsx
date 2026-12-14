export default function RecordedCoursesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      {/* Required by the licence (CC BY 4.0) of the free country database that picks the price currency. */}
      <p dir="ltr" className="px-4 pb-6 text-center text-xs text-muted-foreground">
        <a href="https://db-ip.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          IP Geolocation by DB-IP
        </a>
      </p>
    </>
  );
}
