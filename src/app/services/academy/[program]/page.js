export async function generateStaticParams() {
  return [
    { program: 'coming-soon' }
  ];
}

export default function AcademyProgramPlaceholder({ params }) {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white flex items-center justify-center pt-32 pb-48">
      <div className="text-center">
        <h1 className="text-5xl md:text-8xl owners-heading">Program Coming Soon</h1>
        <p className="mt-4 text-white/50 uppercase tracking-widest text-sm">Stay tuned for updates</p>
      </div>
    </div>
  );
}
