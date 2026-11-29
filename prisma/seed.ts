import 'dotenv/config';
import { prisma } from '../src/lib/prisma';
import { defaultAbout, defaultContact } from '../src/lib/defaults';
import { projects } from '../src/data/projects';
import { experiences } from '../src/data/experience';

async function main() {
  await prisma.about.upsert({ where: { id: 1 }, create: { id: 1, ...defaultAbout }, update: {} });
  await prisma.contact.upsert({ where: { id: 1 }, create: { id: 1, ...defaultContact }, update: {} });

  if ((await prisma.project.count()) === 0) {
    await prisma.project.createMany({
      data: projects.map((p, i) => ({ ...p, sortOrder: i })),
    });
  }

  if ((await prisma.experience.count()) === 0) {
    await prisma.experience.createMany({
      data: experiences.map((e, i) => ({ ...e, current: e.current ?? false, sortOrder: i })),
    });
  }

  console.log('Seed complete');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
