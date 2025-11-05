import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
import { Barber } from "@/lib/types";
import Link from "next/link";


interface BarberCardsProps {
    barbers: Barber[];
}
export default function BarberCards({ barbers }: BarberCardsProps) {
    return <>

        <div className="flex flex-col w-full gap-4 md:flex-row">
            {barbers.map((barber) => (
                <Card key={barber.id} className="p-5 flex flex-col gap-3 mt-2">
                    <div className="flex flex-col gap-3 items-center justify-center">
                        <Avatar className="w-24 h-24" >
                            <AvatarImage className="object-cover object-center" src={barber.imageUrl || ""} alt="Foto do barbeiro" />
                            <AvatarFallback>CN</AvatarFallback>
                        </Avatar>
                        <span className="text-xl text-slate-800 font-semibold">
                            {barber.nome || "Nome do Barbeiro"}
                        </span>
                    </div>


                    <CardFooter className="flex gap-4 w-full p-0">
                        <Button
                            className="flex-1 bg-orange-500"
                            asChild={true}
                        >
                            <Link href={`/agendamento/${barber.id}`}>
                                Selecionar Barbeiro
                            </Link>
                        </Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </>
}