import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-white pt-20">
        <Navigation />

        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl font-display font-bold text-gray-900 mb-6">About Us</h1>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Criyagen is dedicated to revolutionizing agriculture through science, sustainability, and service.
            </p>

            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl mb-16 relative">
              {/* Team / Farm visit photo */}
              <img 
                src="https://images.unsplash.com/photo-1595837922079-c852431713d2?q=80&w=2070&auto=format&fit=crop" 
                alt="Our Team in the field" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                <p className="text-white font-medium text-lg">Our team working closely with farmers</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 mb-20">
              <div>
                <h2 className="text-3xl font-bold mb-6 text-primary">Our Story</h2>
                <div className="space-y-4 text-gray-600 leading-relaxed">
                  <p>
                    Established in 2008, Criyagen Agri & Biotech Pvt. Ltd. began with a singular vision: to bridge the gap between scientific advancement and traditional farming practices.
                  </p>
                  <p>
                    Over the last decade, we have grown from a small research unit to a comprehensive life science company, offering a wide spectrum of agri-inputs including bio-fertilizers, bio-pesticides, and specialized plant nutrients.
                  </p>
                  <p>
                    Our journey has been fueled by a passion for sustainability. We believe that the future of agriculture lies in solutions that are kind to the earth while being profitable for the farmer.
                  </p>
                </div>
              </div>
              <div className="bg-secondary/50 p-8 rounded-2xl">
                <h2 className="text-2xl font-bold mb-6 text-gray-900">Why We Exist</h2>
                <ul className="space-y-4">
                  {[
                    "To reduce chemical dependency in farming",
                    "To improve soil health for future generations",
                    "To increase crop yield and farmer income",
                    "To innovate safe, non-toxic crop protection"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="text-primary w-6 h-6 shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-16">
              <h2 className="text-3xl font-bold mb-10 text-center">Leadership Team</h2>
              <div className="grid md:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="text-center group">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 mb-4 overflow-hidden border-4 border-white shadow-lg group-hover:scale-105 transition-transform">
                      {/* Placeholder Avatar */}
                      <div className="w-full h-full bg-gray-300 flex items-center justify-center text-gray-500">
                        Photo
                      </div>
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">Leader Name</h3>
                    <p className="text-primary text-sm font-medium">Designation</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </PageTransition>
  );
}
