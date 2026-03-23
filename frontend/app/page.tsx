import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="bg-pink-50 flex justify-between items-center w-full px-8 py-4 fixed top-0 z-50 shadow-sm backdrop-blur-md bg-opacity-80">
        <div className="text-2xl font-black text-primary tracking-tighter font-headline">
          Kawaii Arsenal
        </div>
        <div className="hidden md:flex gap-8 items-center">
          <a className="font-bold tracking-tight text-secondary hover:text-primary transition-colors" href="#">Rifles</a>
          <a className="font-bold tracking-tight text-secondary hover:text-primary transition-colors" href="#">Scopes</a>
          <a className="font-bold tracking-tight text-secondary hover:text-primary transition-colors" href="#">Ammo</a>
          <a className="font-bold tracking-tight text-secondary hover:text-primary transition-colors" href="#">My Weapons</a>
        </div>
        <div className="flex gap-4 items-center">
          <button className="text-primary hover:scale-110 active:scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined">shopping_cart</span>
          </button>
          <button className="text-primary hover:scale-110 active:scale-95 transition-transform duration-200">
            <span className="material-symbols-outlined">person</span>
          </button>
        </div>
      </nav>

      <main className="min-h-screen flex flex-col items-center justify-center pt-32 pb-24 px-6 md:px-12">
        {/* Hero Section */}
        <section className="w-full max-w-7xl bg-surface-container rounded-xl overflow-hidden relative flex flex-col md:flex-row items-center border border-pink-100 shadow-xl shadow-pink-100/50 min-h-[700px]">
          {/* Left: Content */}
          <div className="flex-1 p-12 md:p-20 z-10 flex flex-col justify-center gap-8">
            <div className="space-y-4">
              <span className="bg-secondary-container text-on-secondary-container px-6 py-2 rounded-full text-xs uppercase tracking-widest font-bold">
                Established 2024
              </span>
              <h1 className="text-primary font-black text-6xl md:text-8xl leading-[0.9] tracking-tightest">
                Precision<br />Doesn’t Have<br />a Gender
              </h1>
              <p className="text-on-surface-variant text-xl max-w-md leading-relaxed">
                Pink. Precise. Lethal. The new standard in ballistic aesthetics. Engineered for those who demand performance without compromising identity.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-on-primary rounded-full px-12 py-5 font-bold text-lg hover:bg-primary-container transition-all shadow-lg active:scale-95">
                Join the Vanguard
              </button>
              <button className="text-primary font-bold flex items-center gap-2 group px-8 py-5">
                Explore Arsenal
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
              </button>
            </div>

            {/* Technical Specs */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              <div className="bg-surface-container-highest rounded-xl p-4 flex flex-col gap-1 border border-pink-50">
                <span className="text-[10px] uppercase tracking-tighter text-outline">Accuracy</span>
                <span className="font-bold text-primary text-lg">0.25 MOA</span>
              </div>
              <div className="bg-surface-container-highest rounded-xl p-4 flex flex-col gap-1 border border-pink-50">
                <span className="text-[10px] uppercase tracking-tighter text-outline">Weight</span>
                <span className="font-bold text-primary text-lg">6.4 LBS</span>
              </div>
              <div className="bg-surface-container-highest rounded-xl p-4 flex flex-col gap-1 border border-pink-50">
                <span className="text-[10px] uppercase tracking-tighter text-outline">Finish</span>
                <span className="font-bold text-primary text-lg">ROSE MATTE</span>
              </div>
            </div>
          </div>

          {/* Right: Visual */}
          <div className="flex-1 h-full w-full min-h-[500px] relative flex items-center justify-center p-8 bg-pink-50/50">
            <div className="absolute inset-8 bg-gradient-to-br from-primary-container to-secondary-container rounded-full opacity-30 blur-3xl anim-pulse-slow"></div>
            <div className="relative w-full h-full bg-white rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden border border-pink-200 p-2 group">
              <img
                className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuY-g05HX--6EOGtsHBdmOtHons-33G8rMpyXulf4ZJuIOGjmKFBO0gksKNaGw71sc53Bxzksvovnu5PprLzRzJku2Pz1mgyv3tZKJCtGNK5_cMgO6t7zmVnizXott5kDjlRwhw6Te7z4Iaafc7It4hkOitF-PXrW9mEfM8lIdz75DWEGEDvD9WRCj1amY7jWjo9RjaxRioUOYhJXzdj75SiKynSrTXTHMnrl2cPogglGHrKpzMIlboGAItjRYE1Lp1RU6WFmicA"
                alt="Pink Tactical Rifle"
              />
              <div className="absolute top-6 right-6 bg-white/80 backdrop-blur-xl rounded-full px-6 py-4 flex items-center gap-3 shadow-lg border border-pink-100">
                <span className="material-symbols-outlined text-primary fill-1">verified</span>
                <span className="font-bold text-on-surface text-sm">BALLISTIC GRADE</span>
              </div>

              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md rounded-xl p-6 flex justify-between items-center shadow-lg border border-pink-100 transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <div>
                  <div className="text-[10px] text-outline uppercase tracking-widest">Model</div>
                  <div className="font-bold text-primary text-xl">KA-15 VANGUARD</div>
                </div>
                <div className="h-10 w-px bg-pink-100 mx-4"></div>
                <div className="text-right">
                  <div className="text-[10px] text-outline uppercase tracking-widest">Status</div>
                  <div className="font-bold text-tertiary">BATTLE READY</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bento Grid */}
        <section className="w-full max-w-7xl py-24 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="md:col-span-2 bg-surface-container-low rounded-xl p-12 flex flex-col justify-between group overflow-hidden relative border border-pink-50 hover:border-pink-200 transition-colors">
            <div className="z-10">
              <h3 className="font-bold text-3xl text-primary mb-2">Custom Finishes</h3>
              <p className="text-on-surface-variant max-w-xs text-lg">Anodized pink gradients that withstand extreme tactical environments.</p>
            </div>
            <div className="absolute bottom-[-10%] right-[-10%] w-64 opacity-20 group-hover:scale-110 transition-transform duration-500">
              <span className="material-symbols-outlined text-[200px] text-primary">palette</span>
            </div>
          </div>

          <div className="bg-primary text-on-primary rounded-xl p-12 flex flex-col items-center justify-center text-center gap-4 border-none shadow-xl transform hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-6xl">military_tech</span>
            <div className="font-black text-2xl uppercase tracking-tighter">Tactical Precision</div>
            <div className="text-[10px] tracking-widest opacity-80 font-bold">SUB-MOA GUARANTEE</div>
          </div>

          <div className="bg-surface-container-high rounded-xl p-12 flex flex-col justify-between border border-pink-50 hover:shadow-lg transition-shadow">
            <span className="material-symbols-outlined text-primary text-5xl">science</span>
            <div>
              <h4 className="font-bold text-xl text-primary font-headline">Soft-Touch Polymer</h4>
              <p className="text-sm text-on-surface-variant mt-2">Enhanced ergonomics for superior weapon retention.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-high w-full px-12 py-20 flex flex-col md:flex-row justify-between items-center rounded-t-[4rem] border-t border-pink-100">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="text-xl font-black text-primary tracking-widest">KAWAII ARSENAL</div>
          <p className="text-outline text-xs uppercase tracking-widest font-bold">
            © 2024 Kawaii Arsenal. Tactical Softness Guaranteed.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mt-8 md:mt-0">
          <a className="text-[10px] uppercase tracking-widest text-secondary hover:text-primary font-bold" href="#">Terms of Armory</a>
          <a className="text-[10px] uppercase tracking-widest text-secondary hover:text-primary font-bold" href="#">Shipping</a>
          <a className="text-[10px] uppercase tracking-widest text-secondary hover:text-primary font-bold" href="#">Returns</a>
          <a className="text-[10px] uppercase tracking-widest text-secondary hover:text-primary font-bold" href="#">Privacy</a>
        </div>
      </footer>
    </>
  );
}
