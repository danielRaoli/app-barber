// "use client";

// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardFooter } from "@/components/ui/card";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
// } from "@/components/ui/carousel";
// import { ToggleGroup, ToggleGroupItem } from "@radix-ui/react-toggle-group";
// import { ArrowLeft } from "lucide-react";
// import { useEffect, useState } from "react";
// import Service from "../_lib/interfaces/Service";
// import Barber from "../_lib/interfaces/Barber";
// import api from "../_lib/axios";
// import { Dialog, DialogDescription } from "@radix-ui/react-dialog";
// import {
//   DialogContent,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Label } from "@/components/ui/label";
// import { Input } from "@/components/ui/input";

// interface DateInfo {
//   fullDate: string; // Data completa para envio (formato "YYYY-MM-DD")
//   displayDate: string; // Data resumida para exibição (ex: "14 Qui")
// }

// export default function Agendar() {
//   const [datas, setDatas] = useState<DateInfo[]>([]);
//   const [services, setServices] = useState<Service[]>([]);
//   const [barbers, setBarbers] = useState<Barber[]>([]);
//   const [date, setDate] = useState<string>("");
//   const [name, setName] = useState<string>("");
//   const [email, setEmail] = useState<string>("");
//   const [telefone, setTelefone] = useState<string>("");
//   const [horario, setHorario] = useState<string>("");
//   const [selectedService, setSelectedService] = useState<Service | null>(null);
//   const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);

//   async function fetchServices() {
//     try {
//       const response = await api.get("/api/services");

//       if (response.data.code < 200 || response.data.code > 299) {
//         return;
//       }

//       setServices(response.data.data);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function fetchBarbers() {
//     try {
//       const response = await api.get("/api/barber");

//       if (response.data.code < 200 || response.data.code > 299) {
//         console.log(response);
//         return;
//       }

//       setBarbers(
//         response.data.data.map((b: Barber) => {
//           return { ...b, hours: [] };
//         })
//       );
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function fetchHours(date: string, barberId: number) {
//     try {
//       const response = await api.post("/api/appoiment/consulthours", {
//         date: date,
//         barberId: barberId,
//       });

//       if (response.data.code < 200 || response.data.code > 299) {
//         console.log(response);
//         return;
//       }

//       setBarbers(
//         barbers.map((b) => {
//           if (b.id === barberId) {
//             b.hours = response.data.data;
//             return { ...b, hours: response.data.data };
//           }
//           return { ...b, hours: [] };
//         })
//       );
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   function getDates() {
//     const days = [] as DateInfo[];
//     for (let i = 0; i < 7; i++) {
//       const date = new Date();
//       date.setDate(date.getDate() + i);

//       const fullDate = date.toISOString().split("T")[0]; // Formato completo: YYYY-MM-DD
//       const day = date.getDate();
//       const weekDay = date.toLocaleString("pt-BR", { weekday: "short" }); // Nome do dia da semana

//       days.push({
//         fullDate: fullDate, // Data completa para envio
//         displayDate: `${day} ${weekDay}`, // Data resumida para exibição
//       });
//     }
//     setDatas(days);
//   }

//   async function concluirAgendamento(
//     barberId: number,
//     serviceId: number,
//     clientName: string,
//     clientEmail: string,
//     clientPhone: string
//   ) {
//     try {
//       const response = await api.post(
//         `/barber/${barberId}/service/${serviceId}`,
//         {
//           clientEmail: clientEmail,
//           clientName: clientName,
//           clientPhone: clientPhone,
//           appoimentDate: date,
//           hour: horario,
//         }
//       );

//       if (response.data.code < 200 || response.data.code > 299) {
//         console.log(response);
//         return;
//       }

//       console.log(barbers);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     fetchServices();
//     fetchBarbers();
//     getDates();
//   }, []);

//   return (
//     <>
//       <section className="h-auto w-full px-3 py-6 md:p-24">
//         <a
//           href="/"
//           className="text-purple-600 font-semibold flex w-min hover:gap-2 transition-allnp mb-6 "
//         >
//           <ArrowLeft />
//           <span>Início</span>
//         </a>

//         <p className="font-semibold text-slate-600 md:text-center">
//           Escolha um Servico
//         </p>
//         <ToggleGroup
//           type="single"
//           className="gap-3 w-full flex flex-wrap my-4"
//           defaultValue="todos"
//         >
//           <Carousel className="w-full flex justify-center">
//             <CarouselContent className="w-full">
//               {services.map((service) => (
//                 <CarouselItem className="basis-1/10">
//                   <ToggleGroupItem
//                     value={service.id.toString()}
//                     className="rounded-lg   min-w-auto h-auto max-h-[20px] md:max-h-[80px]  data-[state=on]:bg-purple-500 data-[state=on]:text-white px-2 py-4 bg-purple-100 text-slate-500 flex items-center  justify-center "
//                     aria-label="Toggle bold"
//                     onClick={() => setSelectedService(service)}
//                   >
//                     {service.name}
//                   </ToggleGroupItem>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </ToggleGroup>

//         <p className="font-semibold text-slate-600 md:text-center">
//           Selecione a Data
//         </p>
//         <ToggleGroup
//           type="single"
//           className="gap-3 w-full flex flex-wrap my-4"
//           defaultValue="todos"
//         >
//           <Carousel className="w-full">
//             <CarouselContent className="w-full flex justify-center">
//               {datas.map((data) => (
//                 <CarouselItem className="basis-1/10">
//                   <ToggleGroupItem
//                     value={data.fullDate}
//                     onClick={() => setDate(data.fullDate)}
//                     className="rounded-lg   min-w-auto h-auto max-h-min  data-[state=on]:bg-purple-500 data-[state=on]:text-white px-4 py-4 bg-purple-100 text-slate-500 flex flex-col items-center  justify-center "
//                     aria-label="Toggle bold"
//                   >
//                     <span>{data.displayDate.substring(0, 2)}</span>
//                     <span className="text-xl">
//                       {data.displayDate.substring(2, 6)}
//                     </span>
//                   </ToggleGroupItem>
//                 </CarouselItem>
//               ))}
//             </CarouselContent>
//           </Carousel>
//         </ToggleGroup>

//         <p className="text-sm text-gray-600 md:text-center">
//           Selecione a data e busque os horarios disponiveis
//         </p>
//         <div className="flex flex-col w-full gap-4 md:flex-row">
//           {barbers.map((barber) => (
//             <Card key={barber.id} className="p-5 flex flex-col gap-3 mt-2">
//               <div className="flex gap-3 items-center justify-center">
//                 <Avatar>
//                   <AvatarImage src={barber.imageUrl} alt="Foto do barbeiro" />
//                   <AvatarFallback>CN</AvatarFallback>
//                 </Avatar>
//                 <span className="text-xl text-slate-800 font-semibold">
//                   {barber.name}
//                 </span>
//               </div>

//               <CardContent className="w-full p-0">
//                 <ToggleGroup
//                   type="single"
//                   className="w-full grid grid-cols-4 gap-2 my-4"
//                 >
//                   {barber.hours.length > 0 ? (
//                     barber.hours.map((horario) => (
//                       <ToggleGroupItem
//                         key={horario}
//                         className="rounded-lg w-auto  max-h-[20px] px-2 bg-purple-100 text-gray-600 data-[state=on]:bg-purple-500 data-[state=on]:text-white  py-4 flex items-center justify-center"
//                         value={horario}
//                         onClick={() => setHorario(horario)}
//                       >
//                         {horario}
//                       </ToggleGroupItem>
//                     ))
//                   ) : (
//                     <span></span>
//                   )}
//                 </ToggleGroup>
//               </CardContent>

//               <CardFooter className="flex gap-4 w-full p-0">
//                 <Button
//                   className="flex-1 bg-orange-500"
//                   onClick={() => fetchHours(date, barber.id)}
//                 >
//                   Buscar Horarios
//                 </Button>
//                 <Button
//                   className="flex-1 bg-orange-500"
//                   onClick={() => setSelectedBarber(barber)}
//                 >
//                   Concluir Agendamento
//                 </Button>
//               </CardFooter>
//             </Card>
//           ))}
//           {selectedBarber && (
//             <Dialog
//               open={!!selectedBarber}
//               onOpenChange={() => setSelectedBarber(null)}
//             >
//               <DialogContent className="max-w-[350px] rounded-sm">
//                 <DialogHeader>
//                   <DialogTitle>Concluindo agendamento</DialogTitle>
//                   <DialogDescription>
//                     digite seus dados para finalizar o agendamento
//                   </DialogDescription>
//                 </DialogHeader>
//                 <div className="grid gap-4 py-4">
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="name" className="text-right">
//                       Nome
//                     </Label>
//                     <Input
//                       id="name"
//                       placeholder="seu nome"
//                       className="col-span-3"
//                       onChange={(e) => setName(e.target.value)}
//                     />
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="telefone" className="text-right">
//                       Telefone
//                     </Label>
//                     <Input
//                       id="telefone"
//                       placeholder="74912345678"
//                       className="col-span-3"
//                       onChange={(e) => setTelefone(e.target.value)}
//                     />
//                   </div>
//                   <div className="grid grid-cols-4 items-center gap-4">
//                     <Label htmlFor="email" className="text-right">
//                       email
//                     </Label>
//                     <Input
//                       id="email"
//                       placeholder="email@email.com"
//                       className="col-span-3"
//                       onChange={(e) => setEmail(e.target.value)}
//                     />
//                   </div>
//                 </div>
//                 <DialogFooter>
//                   <Button
//                     type="submit"
//                     className="bg-orange-500"
//                     onClick={() =>
//                       concluirAgendamento(
//                         selectedBarber.id,
//                         selectedService!.id,
//                         name,
//                         email,
//                         telefone
//                       )
//                     }
//                   >
//                     Agendar
//                   </Button>
//                 </DialogFooter>
//               </DialogContent>
//             </Dialog>
//           )}
//         </div>
//       </section>
//     </>
//   );
// }
