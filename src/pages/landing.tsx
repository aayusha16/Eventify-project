
import { Link } from 'react-router-dom'

const categories = [
  { icon: 'music_note', name: 'Music & Concerts', count: '12 Events' },
  { icon: 'computer', name: 'Technology', count: '8 Events' },
  { icon: 'groups', name: 'Business & Networking', count: '6 Events' },
  { icon: 'palette', name: 'Workshops', count: '10 Events' },
  { icon: 'sports_soccer', name: 'Sports', count: '5 Events' },
  { icon: 'theater_comedy', name: 'Arts & Culture', count: '7 Events' },
]

const events = [
  {
    title: 'Kathmandu Music Festival',
    category: 'Music',
    date: 'Jan 25, 2027',
    location: 'Bhrikutimandap, Kathmandu',
    price: 'Rs. 500',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700',
  },
  {
    title: 'Nepal Tech Summit',
    category: 'Technology',
    date: 'Feb 08, 2027',
    location: 'Hotel Yak & Yeti, Kathmandu',
    price: 'Rs. 800',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700',
  },
  {
    title: 'Street Food Carnival',
    category: 'Food & Culture',
    date: 'Feb 15, 2027',
    location: 'Lalitpur, Nepal',
    price: 'Rs. 300',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=700',
  },
  {
    title: 'Ceramics & Pottery Workshop',
    category: 'Workshop',
    date: 'Feb 22, 2027',
    location: 'Bhaktapur, Nepal',
    price: 'Rs. 600',
    image:
      'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=700',
  },
]

function Landing() {
  return (
    <div className="min-h-screen bg-white text-[#172554]">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#6C4CEB] text-3xl">
              confirmation_number
            </span>
            <span className="text-2xl font-bold text-[#172554]">
              Eventify
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <a href="#home" className="hover:text-[#6C4CEB]">Home</a>
            <a href="#events" className="hover:text-[#6C4CEB]">Explore Events</a>
            <a href="#categories" className="hover:text-[#6C4CEB]">Categories</a>
            <a href="#about" className="hover:text-[#6C4CEB]">About Us</a>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:block text-sm font-semibold hover:text-[#6C4CEB]"
            >
              Login
            </Link>

            <Link
              to="/customer-signup"
              className="bg-[#6C4CEB] hover:bg-[#5938d1] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="bg-[#F4EEFF]">
        <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-block bg-white text-[#6C4CEB] text-xs font-semibold px-4 py-2 rounded-full mb-6">
              ✨ Your next experience starts here
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#172554]">
              Discover Events.
              <span className="block text-[#6C4CEB]">
                Create Memories.
              </span>
            </h1>

            <p className="mt-6 text-gray-600 text-base sm:text-lg leading-relaxed max-w-xl">
              Find exciting events around you, book your tickets effortlessly,
              and never miss a moment worth remembering.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="#events"
                className="bg-[#6C4CEB] hover:bg-[#5938d1] text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Explore Events
              </a>

              <Link
                to="/organizer-signup"
                className="bg-white border border-[#6C4CEB] text-[#6C4CEB] hover:bg-purple-50 px-6 py-3 rounded-lg font-semibold transition"
              >
                Become an Organizer
              </Link>
            </div>
          </div>

          {/* HERO IMAGE COLLAGE */}
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=700"
              alt="Music festival crowd"
              className="w-full h-52 sm:h-64 object-cover rounded-2xl"
            />

            <img
              src="https://images.unsplash.com/photo-1506157786151-b8491531f063?w=700"
              alt="Live concert"
              className="w-full h-52 sm:h-64 object-cover rounded-2xl mt-8"
            />

            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=700"
              alt="Conference event"
              className="w-full h-52 sm:h-64 object-cover rounded-2xl -mt-4"
            />

            <img
              src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=700"
              alt="Celebration event"
              className="w-full h-52 sm:h-64 object-cover rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <section className="relative -mt-1 px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100 p-4">
          <div className="grid md:grid-cols-4 gap-3">

            <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-3">
              <span className="material-symbols-outlined text-[#6C4CEB]">
                search
              </span>
              <input
                type="text"
                placeholder="Search events"
                className="w-full outline-none text-sm"
              />
            </div>

            <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-3">
              <span className="material-symbols-outlined text-[#6C4CEB]">
                location_on
              </span>
              <input
                type="text"
                placeholder="Location"
                className="w-full outline-none text-sm"
              />
            </div>

            <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-3">
              <span className="material-symbols-outlined text-[#6C4CEB]">
                calendar_month
              </span>
              <input
                type="date"
                className="w-full outline-none text-sm text-gray-500"
              />
            </div>

            <button
              type="button"
              onClick={() => document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-[#6C4CEB] hover:bg-[#5938d1] text-white rounded-lg font-semibold transition"
            >
              Search Events
            </button>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section id="categories" className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#172554]">
            Browse by Category
          </h2>
          <p className="text-gray-500 mt-3">
            Find experiences that match your interests.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
          {categories.map((category) => (
            <div
              key={category.name}
              className="bg-[#F4EEFF] hover:bg-purple-100 rounded-xl p-6 text-center transition cursor-pointer"
            >
              <span className="material-symbols-outlined text-3xl text-[#6C4CEB]">
                {category.icon}
              </span>

              <h3 className="font-semibold text-sm mt-4">
                {category.name}
              </h3>

              <p className="text-xs text-gray-500 mt-2">
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED EVENTS */}
      <section id="events" className="bg-[#F4EEFF] py-20 px-6">

        <div className="max-w-7xl mx-auto">

          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#172554]">
                Explore Popular Events
              </h2>
              <p className="text-gray-500 mt-2">
                Discover exciting events happening around you.
              </p>
            </div>

            <Link
              to="/login"
              className="text-[#6C4CEB] font-semibold text-sm hover:underline"
            >
              View All Events →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {events.map((event) => (
              <div
                key={event.title}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                  />

                  <span className="absolute top-3 left-3 bg-white text-[#6C4CEB] text-xs font-semibold px-3 py-1 rounded-full">
                    {event.category}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="font-bold text-lg text-[#172554]">
                    {event.title}
                  </h3>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-3">
                    <span className="material-symbols-outlined text-base text-[#6C4CEB]">
                      calendar_month
                    </span>
                    {event.date}
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-2">
                    <span className="material-symbols-outlined text-base text-[#6C4CEB]">
                      location_on
                    </span>
                    {event.location}
                  </div>

                  <div className="border-t border-gray-100 mt-5 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Starting from</p>
                      <p className="font-bold text-[#6C4CEB]">
                        {event.price}
                      </p>
                    </div>

                    <Link
                      to="/login"
                      className="bg-[#6C4CEB] hover:bg-[#5938d1] text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="about" className="max-w-7xl mx-auto px-6 py-20">

        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#172554]">
            How Eventify Works
          </h2>
          <p className="text-gray-500 mt-3">
            Your next unforgettable experience is just three steps away.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: 'explore',
              title: 'Discover',
              description: 'Find exciting events that match your interests.',
            },
            {
              icon: 'confirmation_number',
              title: 'Book',
              description: 'Choose your tickets and reserve your spot easily.',
            },
            {
              icon: 'celebration',
              title: 'Experience',
              description: 'Attend amazing events and create lasting memories.',
            },
          ].map((step, index) => (
            <div
              key={step.title}
              className="bg-[#F4EEFF] rounded-xl p-8 text-center"
            >
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mx-auto">
                <span className="material-symbols-outlined text-3xl text-[#6C4CEB]">
                  {step.icon}
                </span>
              </div>

              <p className="text-xs text-[#6C4CEB] font-semibold mt-5">
                STEP {index + 1}
              </p>

              <h3 className="text-xl font-bold mt-2">
                {step.title}
              </h3>

              <p className="text-gray-500 text-sm mt-3">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ORGANIZER CTA */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto bg-[#172554] rounded-2xl px-8 py-12 md:px-14 md:py-16 flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="text-white max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold">
              Have an Event in Mind?
              <span className="block text-purple-300">
                Let's Make It Happen.
              </span>
            </h2>

            <p className="text-gray-300 mt-4 leading-relaxed">
              Create your event, reach your audience, and manage ticket sales
              with Eventify. Join our growing community of organizers.
            </p>

            <p className="text-gray-400 text-xs mt-3">
              Organizer accounts require admin approval.
            </p>
          </div>

          <Link
            to="/organizer-signup"
            className="shrink-0 bg-[#6C4CEB] hover:bg-[#8066ef] text-white px-7 py-3 rounded-lg font-semibold transition"
          >
            Become an Organizer →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#172554] text-white px-6 py-12">

        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          <div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-3xl text-purple-300">
                confirmation_number
              </span>
              <span className="text-2xl font-bold">Eventify</span>
            </div>

            <p className="text-gray-300 text-sm mt-4 leading-relaxed">
              Discover exciting events, book your tickets, and create
              unforgettable memories with Eventify.
            </p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <a href="#home" className="hover:text-purple-300">Home</a>
              <a href="#events" className="hover:text-purple-300">Explore Events</a>
              <a href="#categories" className="hover:text-purple-300">Categories</a>
              <a href="#about" className="hover:text-purple-300">About Us</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Account</h3>
            <div className="flex flex-col gap-3 text-sm text-gray-300">
              <Link to="/login" className="hover:text-purple-300">Login</Link>
              <Link to="/customer-signup" className="hover:text-purple-300">Sign Up</Link>
              <Link to="/organizer-signup" className="hover:text-purple-300">Become an Organizer</Link>
            </div>
          </div>

          <div>
            <h3 className="font-bold mb-4">Stay Connected</h3>
            <p className="text-sm text-gray-300">
              Follow Eventify for updates and upcoming events.
            </p>
            <div className="flex gap-3 mt-5">
              {['facebook', 'instagram', 'language'].map((social) => (
                <span
                  key={social}
                  className="material-symbols-outlined bg-white/10 rounded-full p-2 text-purple-200"
                >
                  {social}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/20 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-gray-400">
          <p>© 2026 Eventify. All rights reserved.</p>
          <p>Discover Events. Create Memories.</p>
        </div>
      </footer>
    </div>
  )
}

export default Landing
