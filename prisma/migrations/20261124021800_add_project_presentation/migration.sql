-- CreateTable
CREATE TABLE "ProjectFeature" (
    "projectId" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectFeature_pkey" PRIMARY KEY ("projectId","featureId")
);

-- Copy each feature's current project and order onto the join table.
INSERT INTO "ProjectFeature" ("projectId", "featureId", "sortOrder")
SELECT "projectId", "id", "sortOrder" FROM "Feature";

-- DropForeignKey
ALTER TABLE "Feature" DROP CONSTRAINT "Feature_projectId_fkey";

-- DropIndex
DROP INDEX "Feature_projectId_idx";

-- DropIndex
DROP INDEX "Feature_projectId_sortOrder_idx";

-- AlterTable
ALTER TABLE "Feature" DROP COLUMN "projectId",
DROP COLUMN "sortOrder";

-- CreateTable
CREATE TABLE "ProjectPresentation" (
    "id" TEXT NOT NULL,
    "projectId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "subtitle" TEXT,
    "description" TEXT NOT NULL DEFAULT '',
    "iconKey" TEXT,
    "badge" TEXT,
    "tags" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "media" JSONB,
    "actions" JSONB NOT NULL DEFAULT '[]',
    "showAllFeatures" BOOLEAN NOT NULL DEFAULT false,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProjectPresentation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProjectPresentationFeature" (
    "projectPresentationId" TEXT NOT NULL,
    "featureId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectPresentationFeature_pkey" PRIMARY KEY ("projectPresentationId","featureId")
);

-- CreateTable
CREATE TABLE "ProjectBlog" (
    "projectId" TEXT NOT NULL,
    "blogId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectBlog_pkey" PRIMARY KEY ("projectId","blogId")
);

-- CreateTable
CREATE TABLE "ProjectContributor" (
    "projectId" TEXT NOT NULL,
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProjectContributor_pkey" PRIMARY KEY ("projectId","userId")
);

-- CreateTable
CREATE TABLE "ProjectStatement" (
    "id" TEXT NOT NULL,

    CONSTRAINT "ProjectStatement_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "ProjectPresentation_projectId_sortOrder_idx" ON "ProjectPresentation"("projectId", "sortOrder");

-- CreateIndex
CREATE INDEX "ProjectFeature_featureId_idx" ON "ProjectFeature"("featureId");

-- CreateIndex
CREATE INDEX "ProjectFeature_projectId_sortOrder_idx" ON "ProjectFeature"("projectId", "sortOrder");

-- CreateIndex
CREATE INDEX "ProjectPresentationFeature_featureId_idx" ON "ProjectPresentationFeature"("featureId");

-- CreateIndex
CREATE INDEX "ProjectPresentationFeature_projectPresentationId_sortOrder_idx" ON "ProjectPresentationFeature"("projectPresentationId", "sortOrder");

-- CreateIndex
CREATE INDEX "ProjectBlog_blogId_idx" ON "ProjectBlog"("blogId");

-- CreateIndex
CREATE INDEX "ProjectContributor_userId_idx" ON "ProjectContributor"("userId");

-- AddForeignKey
ALTER TABLE "ProjectPresentation" ADD CONSTRAINT "ProjectPresentation_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectFeature" ADD CONSTRAINT "ProjectFeature_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectFeature" ADD CONSTRAINT "ProjectFeature_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectPresentationFeature" ADD CONSTRAINT "ProjectPresentationFeature_projectPresentationId_fkey" FOREIGN KEY ("projectPresentationId") REFERENCES "ProjectPresentation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectPresentationFeature" ADD CONSTRAINT "ProjectPresentationFeature_featureId_fkey" FOREIGN KEY ("featureId") REFERENCES "Feature"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectBlog" ADD CONSTRAINT "ProjectBlog_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectBlog" ADD CONSTRAINT "ProjectBlog_blogId_fkey" FOREIGN KEY ("blogId") REFERENCES "Blog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectContributor" ADD CONSTRAINT "ProjectContributor_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "Project"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProjectContributor" ADD CONSTRAINT "ProjectContributor_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
