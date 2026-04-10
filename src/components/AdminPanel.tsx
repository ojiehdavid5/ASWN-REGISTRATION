// import { useState, useEffect } from "react";
// import { collection, getDocs, query, orderBy } from "firebase/firestore";
// // import { db } from "../supabase";
// import { motion } from "framer-motion";
// import { Users, Calendar, Mail, User } from "lucide-react";

// interface Registration {
//   id: string;
//   fullName: string;
//   matricNumber: string;
//   schoolMail: string;
//   registeredAt: Date;
// }

// export function AdminPanel() {
//   const [registrations, setRegistrations] = useState<Registration[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [showPanel, setShowPanel] = useState(false);

//   useEffect(() => {
//     if (showPanel) {
//       fetchRegistrations();
//     }
//   }, [showPanel]);

//   const fetchRegistrations = async () => {
//     try {
//       const q = query(
//         collection(db, "registrations"),
//         orderBy("registeredAt", "desc"),
//       );
//       const querySnapshot = await getDocs(q);
//       const regs: Registration[] = [];
//       querySnapshot.forEach((doc) => {
//         regs.push({
//           id: doc.id,
//           ...doc.data(),
//           registeredAt: doc.data().registeredAt.toDate(),
//         } as Registration);
//       });
//       setRegistrations(regs);
//     } catch (error) {
//       console.error("Error fetching registrations:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (!showPanel) {
//     return (
//       <motion.button
//         onClick={() => setShowPanel(true)}
//         className="fixed bottom-4 right-4 bg-[#00FF41] text-black px-4 py-2 rounded-lg font-semibold shadow-lg hover:bg-[#00FF41]/90 transition-colors z-50"
//         whileHover={{ scale: 1.05 }}
//         whileTap={{ scale: 0.95 }}
//       >
//         View Registrations
//       </motion.button>
//     );
//   }

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
//       onClick={() => setShowPanel(false)}
//     >
//       <motion.div
//         initial={{ scale: 0.9 }}
//         animate={{ scale: 1 }}
//         className="bg-[#021811] rounded-2xl border border-emerald-900/50 shadow-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="p-6 border-b border-emerald-900/50">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center gap-3">
//               <Users className="w-6 h-6 text-[#00FF41]" />
//               <h2 className="text-2xl font-bold text-white">
//                 Registration Admin
//               </h2>
//             </div>
//             <div className="flex items-center gap-4">
//               <div className="text-emerald-400 text-sm">
//                 Total: {registrations.length}
//               </div>
//               <button
//                 onClick={() => setShowPanel(false)}
//                 className="text-emerald-400 hover:text-white transition-colors"
//               >
//                 ✕
//               </button>
//             </div>
//           </div>
//         </div>

//         <div className="p-6 overflow-y-auto max-h-[60vh]">
//           {loading ? (
//             <div className="text-center py-8">
//               <div className="animate-spin w-8 h-8 border-2 border-[#00FF41] border-t-transparent rounded-full mx-auto mb-4"></div>
//               <p className="text-emerald-400">Loading registrations...</p>
//             </div>
//           ) : registrations.length === 0 ? (
//             <div className="text-center py-8">
//               <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
//               <p className="text-emerald-400">No registrations yet</p>
//             </div>
//           ) : (
//             <div className="space-y-4">
//               {registrations.map((reg, index) => (
//                 <motion.div
//                   key={reg.id}
//                   initial={{ opacity: 0, x: -20 }}
//                   animate={{ opacity: 1, x: 0 }}
//                   transition={{ delay: index * 0.05 }}
//                   className="bg-emerald-950/30 rounded-lg p-4 border border-emerald-900/30"
//                 >
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <div className="flex items-center gap-2">
//                       <User className="w-4 h-4 text-[#00FF41]" />
//                       <span className="text-white font-medium">
//                         {reg.fullName}
//                       </span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Mail className="w-4 h-4 text-[#00FF41]" />
//                       <span className="text-emerald-100">{reg.schoolMail}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <span className="text-emerald-400">Matric:</span>
//                       <span className="text-white">{reg.matricNumber}</span>
//                     </div>
//                     <div className="flex items-center gap-2">
//                       <Calendar className="w-4 h-4 text-[#00FF41]" />
//                       <span className="text-emerald-400 text-sm">
//                         {reg.registeredAt.toLocaleString()}
//                       </span>
//                     </div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           )}
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// }
