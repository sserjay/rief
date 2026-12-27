/*
  Warnings:

  - You are about to drop the `membership` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "membership" DROP CONSTRAINT "membership_organisation_id_fkey";

-- DropForeignKey
ALTER TABLE "membership" DROP CONSTRAINT "membership_user_id_fkey";

-- DropTable
DROP TABLE "membership";

-- DropEnum
DROP TYPE "MembershipRole";
