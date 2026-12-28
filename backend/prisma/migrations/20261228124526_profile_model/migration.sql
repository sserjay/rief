/*
  Warnings:

  - You are about to drop the column `organisation_id` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the `membership` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `organisation` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[user_id]` on the table `profile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `type` to the `profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `user_id` to the `profile` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ProfileType" AS ENUM ('PERSONAL', 'BUSINESS');

-- DropForeignKey
ALTER TABLE "membership" DROP CONSTRAINT "membership_organisation_id_fkey";

-- DropForeignKey
ALTER TABLE "membership" DROP CONSTRAINT "membership_user_id_fkey";

-- DropForeignKey
ALTER TABLE "organisation" DROP CONSTRAINT "organisation_owner_id_fkey";

-- DropForeignKey
ALTER TABLE "profile" DROP CONSTRAINT "profile_organisation_id_fkey";

-- DropIndex
DROP INDEX "profile_organisation_id_key";

-- AlterTable
ALTER TABLE "profile" DROP COLUMN "organisation_id",
ADD COLUMN     "type" "ProfileType" NOT NULL,
ADD COLUMN     "user_id" TEXT NOT NULL;

-- DropTable
DROP TABLE "membership";

-- DropTable
DROP TABLE "organisation";

-- DropEnum
DROP TYPE "MembershipRole";

-- DropEnum
DROP TYPE "OrganisationType";

-- CreateIndex
CREATE UNIQUE INDEX "profile_user_id_key" ON "profile"("user_id");

-- AddForeignKey
ALTER TABLE "profile" ADD CONSTRAINT "profile_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
