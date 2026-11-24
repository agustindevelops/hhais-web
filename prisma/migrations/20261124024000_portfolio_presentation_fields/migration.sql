-- AlterTable
ALTER TABLE "Project" ADD COLUMN "slug" TEXT,
ADD COLUMN "eyebrow" TEXT,
ADD COLUMN "supportingText" TEXT,
ADD COLUMN "media" JSONB,
ADD COLUMN "actions" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN "sortOrder" INTEGER NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE "Feature" ADD COLUMN "slug" TEXT;

-- AlterTable
ALTER TABLE "ProjectPresentation" ADD COLUMN "slug" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "ProjectPresentationFeature" ADD COLUMN "detailHref" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- CreateIndex
CREATE INDEX "Project_sortOrder_idx" ON "Project"("sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Feature_slug_key" ON "Feature"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "ProjectPresentation_projectId_slug_key" ON "ProjectPresentation"("projectId", "slug");
