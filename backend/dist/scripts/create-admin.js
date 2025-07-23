"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new client_1.PrismaClient();
async function main() {
    const adminName = 'Administrador';
    const adminDateBirth = '01/01/1990';
    const adminEmail = 'admin@test.com';
    const adminPassword = 'adminkeypass123';
    console.log(`Tentando criar administrador com o e-mail: ${adminEmail}`);
    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail },
    });
    if (existingAdmin) {
        console.log(`Administrador com o e-mail "${adminEmail}" já existe.`);
        return;
    }
    console.log('Criptografando a senha...');
    const hashedPassword = await bcrypt.hash(adminPassword, 10);
    const adminUser = await prisma.user.create({
        data: {
            name: adminName,
            dateBirth: adminDateBirth,
            email: adminEmail,
            password: hashedPassword,
            role: client_1.Role.ADMIN,
        },
    });
    console.log(`Administrador "${adminUser.email}" criado com sucesso!`);
    console.log(adminUser);
}
main()
    .catch((e) => {
    console.error('Erro ao criar administrador:', e);
    process.exit(1);
})
    .finally(() => {
    prisma
        .$disconnect()
        .then(() => {
        console.log('Desconectado do banco de dados.');
    })
        .catch(() => {
        console.log('Erro ao tentar desconectar do banco de dados.');
    });
});
//# sourceMappingURL=create-admin.js.map