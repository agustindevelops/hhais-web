import { config } from "dotenv";

config({ path: ".env.local" });
config({ path: ".env" });

import { Prisma } from "../generated/prisma/client";
import { portfolioUsername } from "../src/lib/auth/username";

import { portfolioProjects } from "./portfolio-projects";

const PAYMENT_PLANS = [
  {
    slug: "pay_in_full",
    name: "Pay in full",
    description: "Pay the full project fee up front.",
    sortOrder: 1,
  },
  {
    slug: "pay_half",
    name: "Pay half now, half when done",
    description:
      "Pay half of the project fee now and the remaining half when the project is complete.",
    sortOrder: 2,
  },
  {
    slug: "pay_monthly",
    name: "Pay monthly",
    description: "Pay a $100 deposit now, then pay monthly for the next 4 months.",
    sortOrder: 3,
  },
] as const;

const PORTFOLIO_OWNER_NAME = "Agustin Manriquez Cruz";
const PORTFOLIO_OWNER_EMAIL = "agustindevelops@gmail.com";

async function main() {
  const { prisma } = await import("../src/lib/prisma");
  const { seedPortfolioExperience } = await import(
    "../scripts/seed-portfolio-experience"
  );

  try {
    for (const plan of PAYMENT_PLANS) {
      await prisma.paymentPlan.upsert({
        where: { slug: plan.slug },
        update: {
          name: plan.name,
          description: plan.description,
          sortOrder: plan.sortOrder,
        },
        create: plan,
      });
    }

    await seedPortfolioExperience();

    const username = portfolioUsername(process.env.PORTFOLIO_USERNAME);
    if (!username) {
      throw new Error("PORTFOLIO_USERNAME is not set");
    }

    const user = await prisma.user.findUnique({
      where: { username },
      select: { id: true },
    });
    if (!user) {
      throw new Error(`No user named ${username}`);
    }

    let client = await prisma.client.findFirst({
      where: { email: PORTFOLIO_OWNER_EMAIL },
      include: { business: true },
    });
    if (!client) {
      client = await prisma.client.create({
        data: { name: PORTFOLIO_OWNER_NAME, email: PORTFOLIO_OWNER_EMAIL },
        include: { business: true },
      });
    }

    const business =
      client.business ??
      (await prisma.business.create({
        data: {
          clientId: client.id,
          name: PORTFOLIO_OWNER_NAME,
        },
      }));

    for (const [sortOrder, project] of portfolioProjects.entries()) {
      const projectData = {
        businessId: business.id,
        name: project.title,
        descriptionMarkdown: project.description ?? "",
        eyebrow: project.eyebrow ?? null,
        supportingText: project.supportingText ?? null,
        media: project.media ?? Prisma.JsonNull,
        actions: project.actions ?? [],
        sortOrder,
      };

      const record = await prisma.project.upsert({
        where: { slug: project.id },
        update: projectData,
        create: { slug: project.id, ...projectData },
      });

      await prisma.projectContributor.upsert({
        where: {
          projectId_userId: { projectId: record.id, userId: user.id },
        },
        update: {},
        create: { projectId: record.id, userId: user.id },
      });

      const keepFeatureIds: string[] = [];
      let featureSort = 0;

      for (const [unitIndex, unit] of project.units.entries()) {
        const presentation = await prisma.projectPresentation.upsert({
          where: {
            projectId_slug: { projectId: record.id, slug: unit.id },
          },
          update: {
            title: unit.title,
            subtitle: unit.subtitle ?? null,
            description: unit.description ?? "",
            iconKey: unit.iconKey ?? null,
            badge: unit.badge ?? null,
            tags: unit.tags ?? [],
            media: unit.media ?? Prisma.JsonNull,
            actions: unit.actions ?? [],
            showAllFeatures: unit.showAllFeatures ?? false,
            sortOrder: unitIndex,
          },
          create: {
            projectId: record.id,
            slug: unit.id,
            title: unit.title,
            subtitle: unit.subtitle ?? null,
            description: unit.description ?? "",
            iconKey: unit.iconKey ?? null,
            badge: unit.badge ?? null,
            tags: unit.tags ?? [],
            media: unit.media ?? Prisma.JsonNull,
            actions: unit.actions ?? [],
            showAllFeatures: unit.showAllFeatures ?? false,
            sortOrder: unitIndex,
          },
        });

        await prisma.projectPresentationFeature.deleteMany({
          where: { projectPresentationId: presentation.id },
        });

        for (const [index, bullet] of (unit.features ?? []).entries()) {
          const feature = await prisma.feature.upsert({
            where: { slug: bullet.id },
            update: { name: bullet.text },
            create: {
              slug: bullet.id,
              name: bullet.text,
              descriptionMarkdown: "",
            },
          });
          keepFeatureIds.push(feature.id);

          await prisma.projectFeature.upsert({
            where: {
              projectId_featureId: {
                projectId: record.id,
                featureId: feature.id,
              },
            },
            update: { sortOrder: featureSort },
            create: {
              projectId: record.id,
              featureId: feature.id,
              sortOrder: featureSort,
            },
          });
          featureSort += 1;

          await prisma.projectPresentationFeature.create({
            data: {
              projectPresentationId: presentation.id,
              featureId: feature.id,
              sortOrder: index,
              detailHref: bullet.detailHref ?? null,
            },
          });
        }
      }

      const keepPresentationSlugs = project.units.map((unit) => unit.id);
      await prisma.projectPresentation.deleteMany({
        where: {
          projectId: record.id,
          ...(keepPresentationSlugs.length > 0
            ? { slug: { notIn: keepPresentationSlugs } }
            : {}),
        },
      });

      if (keepFeatureIds.length > 0) {
        await prisma.projectFeature.deleteMany({
          where: {
            projectId: record.id,
            featureId: { notIn: keepFeatureIds },
          },
        });
      }

      console.log(`Seeded portfolio project ${project.title}`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
