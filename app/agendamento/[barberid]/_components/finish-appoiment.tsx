"use client";


import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

import { ToggleGroup, ToggleGroupItem } from "@radix-ui/react-toggle-group";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

// Removido uso de Dialog; agora usamos Card
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Service } from "@/lib/types";

interface FinishAppoimentProps {
    services: Service[];
    barberId: string;
}

interface DateInfo {
    fullDate: string; // Data completa para envio (formato "YYYY-MM-DD")
    displayDate: string; // Data resumida para exibição (ex: "14 Qui")
}

export default function FinishAppoiment({ services, barberId }: FinishAppoimentProps) {
    const [datas, setDatas] = useState<DateInfo[]>([]);

    const [date, setDate] = useState<string>("");
    const [name, setName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [telefone, setTelefone] = useState<string>("");
    const [horario, setHorario] = useState<string>("");
    const [selectedService, setSelectedService] = useState<Service | null>(null);


    function getDates() {
        const days = [] as DateInfo[];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);

            const fullDate = date.toISOString().split("T")[0]; // Formato completo: YYYY-MM-DD
            const day = date.getDate();
            const weekDay = date.toLocaleString("pt-BR", { weekday: "short" }); // Nome do dia da semana

            days.push({
                fullDate: fullDate, // Data completa para envio
                displayDate: `${day} ${weekDay}`, // Data resumida para exibição
            });
        }
        setDatas(days);
    }

    const hours = [
        "08:00",
        "09:00",
        "10:00",
        "11:00",
        "12:00",
        "13:00",
        "14:00",
        "15:00",
        "16:00",
        "17:00",
        "18:00",
        "19:00",
    ]

    useEffect(() => {
        getDates();
    }, []);

    return (
        <>

            <ToggleGroup
                type="single"
                className="gap-3 w-full flex flex-wrap my-4"
                defaultValue="todos"
            >

                {services.map((service) => (
                    <ToggleGroupItem
                        value={service.id.toString()}
                        className="rounded-lg   min-w-auto h-auto max-h-[20px] md:max-h-[80px]  data-[state=on]:bg-purple-500 data-[state=on]:text-white px-2 py-4 bg-purple-100 text-slate-500 flex items-center  justify-center "
                        aria-label="Toggle bold"
                        onClick={() => setSelectedService(service)}
                    >
                        {service.nome}
                    </ToggleGroupItem>
                ))}

            </ToggleGroup>

            <p className="font-semibold text-slate-600 md:text-center">
                Selecione a Data
            </p>
        
                <ToggleGroup
                    type="single"
                    className="gap-3 w-full flex overflow-x-scroll scrollbar-hide my-4"
                    defaultValue="todos"
                >

                    {datas.map((data) => (

                        <ToggleGroupItem
                            value={data.fullDate}
                            onClick={() => setDate(data.fullDate)}
                            className="rounded-lg   min-w-auto h-auto max-h-min  data-[state=on]:bg-purple-500 data-[state=on]:text-white px-4 py-4 bg-purple-100 text-slate-500 flex flex-col items-center  justify-center "
                            aria-label="Toggle bold"
                        >
                            <span>{data.displayDate.substring(0, 2)}</span>
                            <span className="text-xl">
                                {data.displayDate.substring(2, 6)}
                            </span>
                        </ToggleGroupItem>
                    ))}
                </ToggleGroup>
   


            <p className="text-sm text-gray-600 md:text-center">
                Selecione a data e busque os horarios disponiveis
            </p>
            <div className="flex flex-col w-full gap-4 md:flex-row">
                <Card className="max-w-[350px] rounded-sm">
                    <CardHeader className="border-b">
                        <CardTitle>Concluindo agendamento</CardTitle>
                        <CardDescription>
                            digite seus dados para finalizar o agendamento
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="name" className="text-right">
                                    Nome
                                </Label>
                                <Input
                                    id="name"
                                    placeholder="seu nome"
                                    className="col-span-3"
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="telefone" className="text-right">
                                    Telefone
                                </Label>
                                <Input
                                    id="telefone"
                                    placeholder="74912345678"
                                    className="col-span-3"
                                    onChange={(e) => setTelefone(e.target.value)}
                                />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="email" className="text-right">
                                    email
                                </Label>
                                <Input
                                    id="email"
                                    placeholder="email@email.com"
                                    className="col-span-3"
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="border-t">
                        <Button type="submit" className="bg-orange-500">
                            Agendar
                        </Button>
                    </CardFooter>
                </Card>
            </div>
        </>
    );
}
