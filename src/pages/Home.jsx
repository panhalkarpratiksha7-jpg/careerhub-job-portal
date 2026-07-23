import Searchbar from "../components/Searchbar";
import dreamJobImg from "../assets/dream-job.jpg";
import {
  Briefcase,
  Building2,
  Users,
  Search,
  Laptop,
  GraduationCap,
} from "lucide-react";

function Home() {
  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-700 via-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-5">

          <div className="grid md:grid-cols-2 gap-12 items-center">

            <div>

              <h1 className="text-6xl font-bold leading-tight">
                Find Your
                <br />
                Dream Job
              </h1>

              <p className="mt-6 text-xl text-blue-100">
                Discover thousands of job opportunities from top
                companies and take the next step in your career.
              </p>

              <div className="mt-10">
                <Searchbar />
              </div>

            </div>

            <div className="flex justify-center">

              <img
                src={dreamJobImg}
                alt=""
                className="rounded-3xl shadow-2xl w-full max-w-xl"
              />

            </div>

          </div>

        </div>
      </section>

      {/* Categories */}
      <section className="py-16">

        <div className="max-w-7xl mx-auto px-5">

          <h2 className="text-4xl font-bold text-center mb-12">
            Popular Categories
          </h2>

          <div className="grid md:grid-cols-4 gap-6">

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition text-center">
              <Laptop className="mx-auto text-blue-600" size={45} />
              <h3 className="mt-4 font-bold text-xl">
                Software
              </h3>
              <p className="text-gray-500 mt-2">
                320 Jobs
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition text-center">
              <Building2 className="mx-auto text-blue-600" size={45} />
              <h3 className="mt-4 font-bold text-xl">
                Marketing
              </h3>
              <p className="text-gray-500 mt-2">
                180 Jobs
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition text-center">
              <Briefcase className="mx-auto text-blue-600" size={45} />
              <h3 className="mt-4 font-bold text-xl">
                Finance
              </h3>
              <p className="text-gray-500 mt-2">
                220 Jobs
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition text-center">
              <GraduationCap className="mx-auto text-blue-600" size={45} />
              <h3 className="mt-4 font-bold text-xl">
                Internship
              </h3>
              <p className="text-gray-500 mt-2">
                150 Jobs
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Features */}

      <section className="bg-gray-100 py-20">

        <div className="max-w-7xl mx-auto px-5">

          <h2 className="text-4xl font-bold text-center mb-14">
            Why Choose CareerHub?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-white rounded-xl p-8 shadow-lg hover:-translate-y-2 transition">

              <Search className="text-blue-600" size={45} />

              <h3 className="mt-5 font-bold text-xl">
                Easy Search
              </h3>

              <p className="text-gray-600 mt-3">
                Search jobs quickly with advanced filters.
              </p>

            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:-translate-y-2 transition">

              <Briefcase className="text-blue-600" size={45} />

              <h3 className="mt-5 font-bold text-xl">
                Easy Apply
              </h3>

              <p className="text-gray-600 mt-3">
                Apply to jobs with one click.
              </p>

            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:-translate-y-2 transition">

              <Users className="text-blue-600" size={45} />

              <h3 className="mt-5 font-bold text-xl">
                Trusted Companies
              </h3>

              <p className="text-gray-600 mt-3">
                Jobs from verified companies.
              </p>

            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:-translate-y-2 transition">

              <Building2 className="text-blue-600" size={45} />

              <h3 className="mt-5 font-bold text-xl">
                Career Growth
              </h3>

              <p className="text-gray-600 mt-3">
                Find jobs matching your skills.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="py-20 bg-white">

        <div className="max-w-7xl mx-auto px-5">

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>

              <h1 className="text-5xl font-bold text-blue-600">
                1200+
              </h1>

              <p className="mt-3 text-gray-600">
                Active Jobs
              </p>

            </div>

            <div>

              <h1 className="text-5xl font-bold text-blue-600">
                500+
              </h1>

              <p className="mt-3 text-gray-600">
                Companies
              </p>

            </div>

            <div>

              <h1 className="text-5xl font-bold text-blue-600">
                50K+
              </h1>

              <p className="mt-3 text-gray-600">
                Candidates
              </p>

            </div>

            <div>

              <h1 className="text-5xl font-bold text-blue-600">
                98%
              </h1>

              <p className="mt-3 text-gray-600">
                Success Rate
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* CTA */}

      

    </div>
  );
}

export default Home;