import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import CommunityBlock from '../components/CommunityBlock'

export default function CommunitiesPage() {
  return (
    <div className="bg-bg text-white font-body">
      <Navbar />

      {/* PAGE HEADER */}
      <header className="relative text-center py-24 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 40%, transparent 90%)',
            WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, black 40%, transparent 90%)',
          }}
        />
        <div className="relative z-10 max-w-[1200px] mx-auto px-8">
          <div className="font-mono text-hred text-[13px] uppercase tracking-wide mb-4 flex items-center justify-center gap-2">
            <span className="text-muted-dim">&gt;</span> HSL Ecosystem
          </div>
          <h1 className="font-display uppercase text-[36px] md:text-[64px] max-w-[900px] mx-auto leading-[0.95]">
            Collaborate With HSL's Competent Talent Pool And Get Your Ideas Off The Ground.
          </h1>
        </div>
      </header>

      <CommunityBlock
        eyebrow="01 / Technical"
        eyebrowColor="text-hblue"
        title="Creators Community"
        paragraphs={[
          'The Creators community is made up of students with technical expertise, including software developers, UI/UX designers, data scientists, machine learning engineers, and more.',
          'These individuals are the ones responsible for bringing ideas to life by building and designing digital products. They work with other members of the community to develop and execute on startup projects.',
        ]}
        image="/images/comm-creators.jpg"
        alt="Creators community at work"
      />

      <CommunityBlock
        eyebrow="02 / Art & Media"
        eyebrowColor="text-hgreen"
        title="Creatives Community"
        paragraphs={[
          'The Creatives community is made up of students with creative expertise, such as writers, actors, graphic designers, photographers, tech journalists/writers, comedians, and more.',
          'These individuals bring a unique perspective to startup projects and are responsible for the creative direction of digital products. They work with other members of the community to develop compelling content and build strong brands.',
        ]}
        image="/images/comm-creatives.jpg"
        alt="Creatives community collaborating"
        reverse
        elevated
      />

      <CommunityBlock
        eyebrow="03 / Management"
        eyebrowColor="text-muted"
        title="Executors Community"
        paragraphs={[
          'The Executors community is made up of students with management expertise, including business analysts, product managers, project managers, product marketing managers, and more.',
          'These individuals are responsible for overseeing the development of startup projects, from ideation to execution. They work with other members of the community to ensure that projects are delivered on time and within budget.',
        ]}
        image="/images/comm-executors.jpg"
        alt="Executors community team"
      />

      <CommunityBlock
        eyebrow="04 / Leadership"
        eyebrowColor="text-[#f4d06f]"
        title="Founders Community"
        paragraphs={[
          'The Founders community is made up of students who have business ideas that require a skilled team to execute.',
          'These individuals are passionate about entrepreneurship and are looking to build their own startups. They work with other members of the community to develop business plans, prototype products, and secure funding.',
        ]}
        image="/images/comm-founders.jpg"
        alt="Founders community leadership"
        reverse
        elevated
      />

      {/* TALENT POOL */}
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-8">
          <div className="max-w-[800px]">
            <div className="font-mono text-hblue text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2">
              <span className="text-muted-dim">&gt;</span> Elite Network
            </div>
            <h2 className="font-display uppercase text-[36px] md:text-[54px] mb-6">
              What Is The Talent Pool?
            </h2>
            <p className="text-muted text-base leading-relaxed mb-4">
              The talent pool is a select group of skilled and experienced individuals who are
              handpicked from the startup communities at HSL. These individuals are experts in
              their fields and are capable of working on startup projects in real time. They are
              carefully selected based on their qualifications, experience, and recommendations
              from their peers and mentors.
            </p>
            <p className="text-muted text-base leading-relaxed mb-4">
              Members of the talent pool play a critical role in the success of HSL. They work on
              incubation projects, carry out leadership roles, and mentor those in the startup
              communities. Their expertise and experience are invaluable assets to the HSL
              ecosystem.
            </p>
            <p className="text-muted text-base leading-relaxed mb-4">
              Working in the talent pool provides members with a unique opportunity to
              collaborate with other talented individuals, hone their skills, and gain practical
              experience working on real-world projects. They are given opportunities to lead and
              manage projects, work with cutting-edge technology, and develop innovative
              solutions to real-world problems.
            </p>
            <p className="text-muted text-base leading-relaxed">
              The selection process is rigorous and ensures that only the best and most dedicated
              individuals are chosen.
            </p>
          </div>

          <div className="w-full h-[480px] border border-border mt-10 overflow-hidden">
            <img
              src="/images/comm-talentpool.jpg"
              alt="HSL Hub talent pool meeting"
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          {/* TALENT MANAGEMENT */}
          <div className="bg-[#141410] border border-[#333122] p-8 md:p-14 mt-20">
            <div className="font-mono text-[13px] uppercase tracking-wide mb-4 flex items-center gap-2 text-[#f4d06f]">
              <span className="text-muted-dim">&gt;</span> Leadership &amp; Operations
            </div>
            <h2 className="font-display uppercase text-[32px] md:text-[44px] mb-6 text-[#f4d06f]">
              Talent Management
            </h2>
            <p className="text-muted text-base leading-relaxed mb-4">
              The Talent Management Team is responsible for identifying and nurturing the next
              generation of startup talents at the Hebron Startup Lab. University staff who are
              interested in joining this team are invited to apply and be part of shaping the
              future of entrepreneurship. This team plays a critical role in selecting skilled
              individuals from the startup communities to work on incubation projects, carry out
              leadership roles, and mentor those in the talent pool.
            </p>
            <p className="text-muted text-base leading-relaxed mb-8">
              As a member of the Talent Management Team, you'll have the opportunity to work
              closely with students from various backgrounds, including those with technical,
              creative, and management expertise. You'll also have the chance to develop and
              utilize your own skills in identifying and nurturing talents, as well as fostering
              a culture of innovation and entrepreneurship. Join us now and become a key player
              in supporting the next generation of startup leaders.
            </p>
            <a
              href="#"
              className="inline-flex bg-[#f4d06f] text-bg font-bold text-sm uppercase tracking-wide px-6.5 py-3.5 hover:-translate-y-0.5 transition-all"
            >
              Apply Now!
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
