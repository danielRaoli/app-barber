
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

import { ToggleGroup, ToggleGroupItem } from "@radix-ui/react-toggle-group";
import { ArrowLeft } from "lucide-react";


import { Dialog, DialogDescription } from "@radix-ui/react-dialog";
import {
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { buscarTodosServicosAction } from "@/actions/services-actions";
import FinishAppoiment from "./_components/finish-appoiment";

interface AgendarProps {
    params: Promise<{
        barberid: string;
    }>
}

export default async function Agendar({ params }: AgendarProps) {
    const { barberid } = await params
    const services = await buscarTodosServicosAction() || []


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

                <p className="font-semibold text-slate-600 md:text-center">
                    Escolha um Servico
                </p>
                <FinishAppoiment services={services} barberId={barberid} />
            </section>
        </>
    );
}
