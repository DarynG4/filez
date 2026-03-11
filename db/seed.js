import { faker } from "@faker-js/faker";
import db from "#db/client";
import { createFolder } from "#db/queries/folders";
import { createFile } from "#db/queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 0; i < 6; i++) {
    const folder = await createFolder(faker.animal.dog());
    for (let x = 0; x < 10; x++) {
      await createFile({
        name:
          faker.system.fileName() + faker.string.uuid() + faker.color.human(),
        size: faker.number.int({ max: 500 }),
        folder_id: folder.id,
      });
    }
  }
}
