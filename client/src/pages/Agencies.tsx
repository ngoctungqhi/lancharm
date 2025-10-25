import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BranchCard from "@/components/BranchCard";

import facilityImage from "@assets/generated_images/Facility_interior_8646aec4.png";

export default function Agencies() {
  const branches = [
    {
      name: "LanCharm Downtown",
      address: "123 Wellness Street, Downtown District, City 10000",
      phone: "+1 (555) 123-4567",
      image: facilityImage,
    },
    {
      name: "LanCharm Eastside",
      address: "456 Health Avenue, Eastside District, City 10001",
      phone: "+1 (555) 234-5678",
      image: facilityImage,
    },
    {
      name: "LanCharm Westgate",
      address: "789 Balance Boulevard, Westgate District, City 10002",
      phone: "+1 (555) 345-6789",
      image: facilityImage,
    },
    {
      name: "LanCharm Northpoint",
      address: "321 Harmony Road, Northpoint District, City 10003",
      phone: "+1 (555) 456-7890",
      image: facilityImage,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-serif font-semibold mb-6">Our Locations</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Visit any of our conveniently located wellness centers for expert care
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {branches.map((branch) => (
              <BranchCard key={branch.name} {...branch} />
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
