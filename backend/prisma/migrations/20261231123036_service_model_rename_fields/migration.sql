/*
  Warnings:

  - You are about to drop the column `estimated_duration` on the `service` table. All the data in the column will be lost.
  - You are about to drop the column `estimated_duration_unit` on the `service` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "service" DROP COLUMN "estimated_duration",
DROP COLUMN "estimated_duration_unit",
ADD COLUMN     "duration" TEXT;
