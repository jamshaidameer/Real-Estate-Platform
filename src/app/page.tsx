import { Home, MapPin, DollarSign } from "lucide-react";

export default function RealEstateHome() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold">
          Find Your Dream Home 🏡
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">
          Discover properties for rent and sale across the country. Search,
          filter, and find the perfect home for you and your family.
        </p>
        <button className="mt-6 bg-white text-blue-600 font-semibold px-6 py-3 rounded-2xl shadow-lg">
          Browse Properties
        </button>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <Home className="w-12 h-12 mx-auto text-blue-600" />
            <h3 className="text-xl font-semibold mt-4">Verified Properties</h3>
            <p className="mt-2 text-gray-600">
              Every listing is verified to ensure trust and reliability.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <MapPin className="w-12 h-12 mx-auto text-blue-600" />
            <h3 className="text-xl font-semibold mt-4">Prime Locations</h3>
            <p className="mt-2 text-gray-600">
              Explore properties in the most desirable locations.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <DollarSign className="w-12 h-12 mx-auto text-blue-600" />
            <h3 className="text-xl font-semibold mt-4">Best Prices</h3>
            <p className="mt-2 text-gray-600">
              Competitive prices to help you make the right choice.
            </p>
          </div>
        </div>
      </section>

      {/* Property Listings (Names Only) */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-12">
          Featured Properties
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-center">
          {[
            "Luxury Villa in Karachi",
            "Modern Apartment in Lahore",
            "Family Home in Islamabad",
          ].map((title, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg p-8"
            >
              <h3 className="text-xl font-semibold">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold">Ready to Find Your Home?</h2>
        <p className="mt-4 text-gray-600">
          Sign up today and get exclusive access to the latest property
          listings.
        </p>
        <button className="mt-6 bg-blue-600 text-white font-semibold px-6 py-3 rounded-2xl shadow-lg">
          Get Started
        </button>
      </section>
    </main>
  );
}
