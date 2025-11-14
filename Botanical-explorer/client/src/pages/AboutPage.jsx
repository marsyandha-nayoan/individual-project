const AboutPage = () => {
  return (
    <div className="min-h-screen bg-blush py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-playfair text-5xl font-bold text-darkGreen mb-4">
            About FloraScope
          </h1>
          <p className="text-xl text-gray-700">
            Discover, Learn, and Connect with Nature
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
          {/* Project Description */}
          <section>
            <p className="text-gray-700 leading-relaxed mb-4">
              FloraScope is a modern web application that helps users explore flowers from around the world, understand their scientific details, and discover the emotional meanings behind them. The app combines real botanical data from the GBIF API with a curated flower database, allowing users to search species, view detailed information, and save their favorites.
            </p>
            <p className="text-gray-700 leading-relaxed">
            </p>
          </section>

          {/* Features */}
          <section>
            <h2 className="font-playfair text-3xl font-bold text-darkGreen mb-4">
              Key Features
            </h2>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-2xl mr-3"></span>
                <div>
                  <span className="font-semibold text-gray-800">Explore & Search:</span>
                  <span className="text-gray-700">
                    {" "}
                    Browse thousands of flower species with detailed taxonomic information
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3"></span>
                <div>
                  <span className="font-semibold text-gray-800">Distribution Maps:</span>
                  <span className="text-gray-700">
                    {" "}
                    View global distribution patterns with interactive maps
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3"></span>
                <div>
                  <span className="font-semibold text-gray-800">Favorites:</span>
                  <span className="text-gray-700">
                    {" "}
                    Save your favorite flowers for quick reference
                  </span>
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3"></span>
                <div>
                  <span className="font-semibold text-gray-800">AI Flower of The Day:</span>
                  <span className="text-gray-700">
                    {" "}
                    Get personalized flower recommendations based on your mood
                  </span>
                </div>
              </li>
            </ul>
          </section>

          {/* Data Sources */}
          <section>
            <h2 className="font-playfair text-3xl font-bold text-darkGreen mb-4">
              Data Sources
            </h2>
            <div className="space-y-4">
              <div className="bg-blush p-4 rounded-lg">
                <h3 className="font-semibold text-lg text-gray-800 mb-2">
                  GBIF - Global Biodiversity Information Facility
                </h3>
                <p className="text-gray-700">
                  We source our botanical data from GBIF, the world's largest open data
                  infrastructure for biodiversity. GBIF provides access to hundreds of millions
                  of species occurrence records from around the world.
                </p>
                <a
                  href="https://www.gbif.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-darkGreen hover:text-olive font-semibold inline-block mt-2"
                >
                  Visit GBIF →
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
