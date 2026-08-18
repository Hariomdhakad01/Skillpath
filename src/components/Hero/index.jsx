import heroImage from '../../assets/Hero.jpeg'

export const Hero = () => (
  <section className="px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-10 lg:pb-24">
    <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#176B5B]">
          Skillpath
        </p>
        <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[1.02] tracking-normal text-slate-950 sm:text-6xl">
          Learn the practical skills that move your next project forward.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Short, focused courses for creators, builders, and operators who want
          usable systems without the fluff.
        </p>
        <a
          href="#courses"
          className="mt-8 inline-flex h-12 items-center rounded-[8px] bg-[#176B5B] px-6 text-sm font-semibold text-white transition hover:bg-[#125447] focus:outline-none focus:ring-4 focus:ring-emerald-100"
        >
          Explore courses
        </a>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:max-w-none">
        <div className="absolute inset-x-10 bottom-2 top-16 rounded-full bg-[#F3B64A] opacity-20 blur-3xl" />
        <div className="relative rounded-[8px] border border-slate-200 bg-[#F8FAFC] p-8 shadow-sm">
          <img
            src={heroImage}
            alt="Layered Skillpath learning paths"
            className="mx-auto aspect-square w-full max-w-[340px] object-contain"
          />
          <div className="mt-8 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-[8px] bg-white p-3 shadow-sm">
              <p className="text-2xl font-semibold text-slate-950">5+</p>
              <p className="mt-1 text-xs font-medium text-slate-500">tracks</p>
            </div>
            <div className="rounded-[8px] bg-white p-3 shadow-sm">
              <p className="text-2xl font-semibold text-slate-950">2</p>
              <p className="mt-1 text-xs font-medium text-slate-500">regions</p>
            </div>
            <div className="rounded-[8px] bg-white p-3 shadow-sm">
              <p className="text-2xl font-semibold text-slate-950">Live</p>
              <p className="mt-1 text-xs font-medium text-slate-500">prices</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
)
