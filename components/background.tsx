export default function Background() {
    return (
        <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden background:--background"
        >
            {/* Neon bloom */}
            <div className="absolute right-[-18%] bottom-[-28%] h-[135vmin] w-[135vmin] rounded-full opacity-90 blur-3xl [background:radial-gradient(75%_65%_at_60%_50%,#d946ef_0%,#a21caf_40%,#7c3aed_68%,transparent_70%)]" />
            {/* highlight sheen */}
            <div className="absolute right-[2%] top-[14%] h-[50vmin] w-[50vmin] rounded-full opacity-35 blur-2xl mix-blend-screen [background:radial-gradient(55%_45%_at_40%_50%,#ffffff,transparent_60%)]" />
        </div>
    );
}