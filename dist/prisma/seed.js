"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const categories = [
        { id: 'cat-1', title: 'Eletrônicos', slug: 'eletronicos' },
        { id: 'cat-2', title: 'Roupas', slug: 'roupas' },
        { id: 'cat-3', title: 'Móveis', slug: 'moveis' },
        { id: 'cat-4', title: 'Livros', slug: 'livros' },
        { id: 'cat-5', title: 'Esportes', slug: 'esportes' },
        { id: 'cat-6', title: 'Veículos', slug: 'veiculos' },
        { id: 'cat-7', title: 'Imóveis', slug: 'imoveis' },
        { id: 'cat-8', title: 'Beleza', slug: 'beleza' },
        { id: 'cat-9', title: 'Jogos', slug: 'jogos' },
        { id: 'cat-10', title: 'Outros', slug: 'outros' },
    ];
    for (const category of categories) {
        await prisma.category.upsert({
            where: { id: category.id },
            update: {},
            create: category,
        });
    }
    console.log('✅ Categories seeded successfully');
}
main()
    .then(async () => {
    await prisma.$disconnect();
})
    .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
});
//# sourceMappingURL=seed.js.map