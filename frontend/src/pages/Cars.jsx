// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import carsData from "../assets/carsData";
// import HcarsData from "../assets/HcarsData";
// import { carPageStyles as styles } from "../assets/dummyStyle";
// import {
//   ArrowRight,
//   Fuel,
//   Gauge,
//   Users,
//   CheckCircle,
//   Zap,
// } from "lucide-react";

// const Cars = () => {
//   const navigate = useNavigate();

//   // Combine both arrays
//   const allCars = [...carsData, ...HcarsData];

//   const [search, setSearch] = useState("");
//   const [filter, setFilter] = useState("All");

//   // Get all unique car types
//   const types = ["All", ...new Set(allCars.map((c) => c.type))];

//   // Filter cars
//   const filtered = allCars.filter((car) => {
//     const matchSearch =
//       car.name.toLowerCase().includes(search.toLowerCase()) ||
//       car.type.toLowerCase().includes(search.toLowerCase());

//     const matchFilter =
//       filter === "All" || car.type === filter;

//     return matchSearch && matchFilter;
//   });

//   return (
//     <div className="bg-gray-950 min-h-screen">
//       <Navbar />

//       <div className={styles.pageContainer}>
//         <div className={styles.decor1} />
//         <div className={styles.decor2} />

//         <div className={styles.contentContainer}>
//           {/* Header */}
//           <div className={styles.headerContainer}>
//             <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 mb-4">
//               <Zap className="w-4 h-4 text-amber-400 mr-2" />
//               <span className="text-sm font-medium text-amber-400">
//                 Full Fleet
//               </span>
//             </div>

//             <h1 className={styles.title}>Our Cars</h1>

//             <p className={styles.subtitle}>
//               Browse our full collection of premium vehicles and
//               find your perfect ride.
//             </p>
//           </div>

//           {/* Search & Filter */}
//           <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-2xl mx-auto">
//             <input
//               type="text"
//               placeholder="Search by name or type..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 text-sm"
//             />

//             <select
//               value={filter}
//               onChange={(e) => setFilter(e.target.value)}
//               className="px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-orange-500 text-sm cursor-pointer"
//             >
//               {types.map((type) => (
//                 <option key={type} value={type}>
//                   {type}
//                 </option>
//               ))}
//             </select>
//           </div>

//           {/* Cars Grid */}
//           {filtered.length === 0 ? (
//             <div className="text-center text-gray-500 py-20 text-lg">
//               No cars found. Try a different search.
//             </div>
//           ) : (
//             <div className={styles.gridContainer}>
//               {filtered.map((car) => (
//                 <div
//                   key={car.id}
//                   className={styles.carCard}
//                   style={{
//                     background:
//                       "linear-gradient(135deg, #111827, #1f2937)",
//                   }}
//                 >
//                   {/* Image */}
//                   <div className={styles.imageContainer}>
//                     <img
//                       src={car.image}
//                       alt={car.name}
//                       className={styles.carImage}
//                     />

//                     <div className={styles.priceBadge}>
//                       ₹{car.price}/day
//                     </div>
//                   </div>

//                   {/* Content */}
//                   <div className={styles.cardContent}>
//                     <div className={styles.headerRow}>
//                       <div>
//                         <h3 className={styles.carName}>
//                           {car.name}
//                         </h3>
//                         <p className={styles.carType}>
//                           {car.type}
//                         </p>
//                       </div>
//                     </div>

//                     {/* Specs */}
//                     <div className={styles.specsGrid}>
//                       {[
//                         {
//                           icon: Users,
//                           value: `${car.seats} seats`,
//                         },
//                         {
//                           icon: Fuel,
//                           value: car.fuel,
//                         },
//                         {
//                           icon: Gauge,
//                           value: car.mileage,
//                         },
//                         {
//                           icon: CheckCircle,
//                           value: car.transmission,
//                         },
//                       ].map((spec, index) => (
//                         <div
//                           key={index}
//                           className={styles.specItem}
//                         >
//                           <div
//                             className={
//                               styles.specIconContainer
//                             }
//                           >
//                             <spec.icon className="w-4 h-4 text-orange-400" />
//                           </div>

//                           <span className="text-xs text-gray-300 mt-1">
//                             {spec.value}
//                           </span>
//                         </div>
//                       ))}
//                     </div>

//                     {/* Button */}
//                     <button
//                       onClick={() =>
//                         navigate(`/cars/${car.id}`)
//                       }
//                       className={styles.bookButton}
//                     >
//                       <span className={styles.buttonText}>
//                         Book Now
//                         <ArrowRight className="ml-2 w-4 h-4" />
//                       </span>
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       <Footer />
//     </div>
//   );
// };

// export default Cars;

import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import carsData from "../assets/carsData";
import { ArrowRight, Fuel, Gauge, Users, CheckCircle, Zap } from "lucide-react";
import BookingPopup from "../pages/Bookingpopup";
import { useNavigate } from "react-router-dom";

const Cars = () => {
    const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedCar, setSelectedCar] = useState(null);

  const types = ["All", ...new Set(carsData.map((c) => c.type))];

  const filtered = carsData.filter((car) => {
    const matchSearch =
      car.name.toLowerCase().includes(search.toLowerCase()) ||
      car.type.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || car.type === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div className="bg-gray-950 min-h-screen">
      <Navbar />

      <div className="pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 mb-4">
            <Zap className="w-4 h-4 text-amber-400 mr-2" />
            <span className="text-sm font-medium text-amber-400">Full Fleet</span>
          </div>
          <h1 className="text-4xl font-bold text-orange-400 mb-2">Our Cars</h1>
          <p className="text-gray-400">Browse our full collection and find your perfect ride.</p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-2xl mx-auto">
          <input
            type="text"
            placeholder="Search by name or type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 text-sm"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2.5 rounded-xl bg-gray-800 border border-gray-700 text-white focus:outline-none focus:border-orange-500 text-sm cursor-pointer"
          >
            {types.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center text-gray-500 py-20 text-lg">No cars found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((car) => (
              <div key={car.id} className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden hover:border-orange-500/50 hover:-translate-y-2 transition-all duration-300">

                {/* Image */}
                <div className="relative h-48 bg-gray-700">
                  <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                  <div className="absolute top-3 right-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    ₹{car.price}/day
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-white font-bold text-lg">{car.name}</h3>
                  <p className="text-orange-400 text-sm mb-4">{car.type}</p>

                  <div className="grid grid-cols-2 gap-2 mb-4">
                    {[
                      { icon: Users, value: `${car.seats} Seats` },
                      { icon: Fuel, value: car.fuel },
                      { icon: Gauge, value: car.mileage },
                      { icon: CheckCircle, value: car.transmission },
                    ].map((spec, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-400 text-xs">
                        <spec.icon className="w-3.5 h-3.5 text-orange-400" />
                        {spec.value}
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                        if (!localStorage.getItem("authToken")) {
                            navigate("/login");
                            return;
                        }
                        setSelectedCar(car);
                        }}
                    className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition flex items-center justify-center gap-2 text-sm"
                  >
                    Book Now <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Popup */}
      {selectedCar && (
        <BookingPopup car={selectedCar} onClose={() => setSelectedCar(null)} />
      )}

      <Footer />
    </div>
  );
};

export default Cars;