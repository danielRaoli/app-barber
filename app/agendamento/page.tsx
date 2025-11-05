


import { ArrowLeft } from "lucide-react";

import BarberCards from "./_components/barber-cards";
import { buscarTodosBarbeirosAction } from "@/actions/barber-actions";

export default async function Agendar() {
    
    const barbers = await buscarTodosBarbeirosAction() || [];

    // async function fetchBarbers() {
    //     try {
    //         const response = await api.get("/api/barber");

    //         if (response.data.code < 200 || response.data.code > 299) {
    //             console.log(response);
    //             return;
    //         }

    //         setBarbers(
    //             response.data.data.map((b: Barber) => {
    //                 return { ...b, hours: [] };
    //             })
    //         );
    //     } catch (error) {
    //         console.log(error);
    //     }
    // }



    return (
        <>
            <section className="h-auto w-full px-3 py-6 md:p-24">
                <a
                    href="/"
                    className="text-purple-600 font-semibold flex w-min hover:gap-2 transition-allnp mb-6 "
                >
                    <ArrowLeft />
                    <span>Início</span>
                </a>
                <h1 className="text-3xl font-bold text-center text-slate-700 mb-6">
                    Selecione o Barbeiro
                </h1>
                <BarberCards barbers={barbers} />
            </section>
        </>
    );
}
