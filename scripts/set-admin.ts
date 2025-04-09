
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma"; // Import bcrypt for password hashing

async function makeAdmin() {
    const adminEmail = "artemass3@gmail.com"; // Change this to your admin email
    const adminPassword = "Artemass39916080!"; // Choose a secure password

    // Hash the password before saving it
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    const user = await prisma.user.upsert({
        where: { email: adminEmail },
        update: { role: "ADMIN" }, // Update role if the user exists
        create: {
            email: adminEmail,
            password: hashedPassword,
            role: "ADMIN",
            name: "Admin User", // Optional
        },
    });

    console.log(`✅ User ${user.email} is now an ADMIN`);
}

makeAdmin()
    .catch((error) => {
        console.error("❌ Error updating/creating admin user:", error);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

