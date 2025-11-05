import { Barber } from "@/lib/types"
import { db } from ".."
import { barbeiros } from "@/db/schema"

export async function buscarTodosBarbeirosAction() {
    try {

        const todosBarbeiros = await db.select().from(barbeiros)

        return todosBarbeiros as Barber[]

    } catch (error) {
        console.error("Erro ao buscar barbeiros:", error)
    }
}