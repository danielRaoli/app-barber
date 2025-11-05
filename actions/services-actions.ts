import { servicos } from "@/db/schema"
import { db } from ".."
import { Service } from "@/lib/types"

export async function buscarTodosServicosAction() {
    try {
        const todosServicos = await db.select().from(servicos)
        return todosServicos as Service[]
    } catch (error) {
        console.error("Erro ao buscar serviços:", error)

    }
}