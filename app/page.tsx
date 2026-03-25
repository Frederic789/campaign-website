
import ContactForm from "@/components/ContactForm";
import Navbar from "../components/Navbar";
export default function Home() {
  return (
    <main className="min-h-screen bg-white">
       <Navbar />
        

      {/* HERO SECTION */}
      <section className="bg-blue-700 text-white py-20">
  <div className="max-w-6xl mx-auto flex items-center justify-between px-8">

    {/* TEXT */}
    <div className="max-w-xl">
      <h1 className="text-5xl font-bold">
        Michael Rosen for Congress
      </h1>

      <p className="mt-6 text-xl">
        Leadership • Integrity • Opportunity
      </p>

   <a
  href="https://buy.stripe.com/test_dRmdRa05DfgSfud9lodMI00"
  target="_blank"
  rel="noopener noreferrer"
  className="mt-8 inline-block px-8 py-3 bg-red-500 rounded-lg font-semibold text-white"
>
  Donate Now
</a>
    </div>

    {/* IMAGE */}
    <img
      src="/candidate.jpg"
      alt="Michael Rosen"
      className="w-96 rounded-lg shadow-lg"
    />

  </div>
</section>

      {/* ABOUT SECTION */}
      <section className="py-20 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          Meet Michael Rosen
        </h2>

        {/* Campaign Issues Section */}

<section className="py-20 bg-gray-100">
  <div className="max-w-6xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-12">
      Key Campaign Issues
    </h2>

    <div className="grid md:grid-cols-3 gap-10">

      {/* Issue 1 */}
      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-2xl font-semibold mb-4">Economic Growth</h3>
        <p>
          Michael Rosen believes in creating jobs, supporting small
          businesses, and strengthening our local economy to ensure
          opportunity for every family.
        </p>
      </div>

      {/* Issue 2 */}
      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-2xl font-semibold mb-4">Public Safety</h3>
        <p>
          Ensuring safe communities by supporting law enforcement,
          investing in crime prevention, and protecting neighborhoods.
        </p>
      </div>

      {/* Issue 3 */}
      <div className="bg-white p-8 rounded-xl shadow">
        <h3 className="text-2xl font-semibold mb-4">Education</h3>
        <p>
          Investing in education to prepare the next generation with
          quality schools, skilled teachers, and opportunities for success.
        </p>
      </div>

    </div>

  </div>
</section>

{/* Volunteer Section */}

<section className="py-20 bg-white">
  <div className="max-w-4xl mx-auto px-8">

    <h2 className="text-4xl font-bold text-center mb-8">
      Join the Campaign
    </h2>

    <p className="text-center mb-10 text-gray-600">
      Help us bring positive change to our community.
    </p>

    <ContactForm />

  </div>
</section>
        <p className="text-lg text-gray-600">
          Michael Rosen is running for Congress to bring strong leadership,
          economic opportunity, and safer communities to our district.
          With years of experience serving the community, Michael believes
          in putting people first.
        </p>
      </section>

    </main>
  );
}
