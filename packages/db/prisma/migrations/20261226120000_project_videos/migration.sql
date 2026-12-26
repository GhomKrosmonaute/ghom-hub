-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "videos" TEXT[] DEFAULT ARRAY[]::TEXT[];
