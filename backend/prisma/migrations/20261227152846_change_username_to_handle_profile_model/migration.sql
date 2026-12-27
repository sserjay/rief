/*
  Warnings:

  - You are about to drop the column `display_name` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `profile` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[handle]` on the table `profile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `handle` to the `profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `profile` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "profile_username_key";

-- AlterTable
ALTER TABLE "profile" DROP COLUMN "display_name",
DROP COLUMN "username",
ADD COLUMN     "handle" TEXT NOT NULL,
ADD COLUMN     "name" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "profile_handle_key" ON "profile"("handle");
