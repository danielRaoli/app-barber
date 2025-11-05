import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Clock, MapPinMinus, StarIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="w-full h-screen">
      <section className="h-auto md:p-12 w-full flex flex-col gap-4">
        <div className="w-full h-auto flex flex-col md:flex-row  gap-10">
          <Card className="flex-1 flex flex-col justify-center">
            <CardHeader className="flex flex-col items-center">
              <div className="flex gap-4">
                <Image
                  src="/barbericon.png"
                  width={70}
                  height={70}
                  alt="barber icon"
                ></Image>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                    <span className="text-green-500 font-semibold">Aberta</span>
                  </div>
                  <span className="flex text-slate-700">
                    <Clock className="text-slate-700" width={16} />
                    09:00 ás 18:00
                  </span>
                </div>
              </div>

              <CardTitle className="text-slate-700 md:text-xl">
                Brothers Company barber
              </CardTitle>
              <CardDescription className="flex gap-1">
                {Array.from({ length: 5 }).map((_, index) => (
                  <StarIcon key={index} className="text-purple-400" size={16} />
                ))}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center">
              <div className="flex gap-1 items-center">
                <MapPinMinus
                  size={16}
                  strokeWidth={3}
                  className="text-purple-400"
                />
                <span className="text-purple-400">Rua rio Solimoes 410</span>
              </div>
            </CardContent>
            <CardFooter>
              <a
                href="/barbershop"
                className="bg-purple-600 text-white rounded-md text-center p-2 mx-auto border-purple-600 "
              >
                Ver Detalhes
              </a>
            </CardFooter>
          </Card>

          <Card className="flex-1">
            <CardHeader>
              <Image
                src="/agendamentoimage.svg"
                width={400}
                height={70}
                alt="barber icon"
              ></Image>
              <CardTitle className="font-bold text-gray-700">
                Faça ou Consulte Agora o Seu Agendamento
              </CardTitle>
              <CardDescription className="flex gap-1"></CardDescription>
            </CardHeader>

            <CardFooter className="flex gap-4">
              <a
                href="/agendamento"
                className="bg-purple-600 text-white flex-1 rounded-md text-center p-1 border-purple-600 border-2"
              >
                Agendar
              </a>
              <a
                href="/consultar"
                className="border-purple-500 flex-1 text-purple-800 border-2 rounded-md text-center p-1 "
              >
                Consultar
              </a>
            </CardFooter>
          </Card>
        </div>
      </section>
    </main>
  );
}
