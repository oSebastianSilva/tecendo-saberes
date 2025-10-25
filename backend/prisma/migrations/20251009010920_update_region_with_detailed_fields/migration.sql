/*
  Warnings:

  - You are about to drop the column `location` on the `Region` table. All the data in the column will be lost.
  - Added the required column `municipalities` to the `Region` table without a default value. This is not possible if the table is not empty.
  - Added the required column `state` to the `Region` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Region" DROP COLUMN "location",
ADD COLUMN     "biome" TEXT,
ADD COLUMN     "geographicReference" TEXT,
ADD COLUMN     "municipalities" TEXT NOT NULL,
ADD COLUMN     "state" TEXT NOT NULL;
