-- CreateEnum
CREATE TYPE "ServicePricingModel" AS ENUM ('FIXED_PRICE', 'STARTING_FROM', 'HOURLY_RATE', 'PER_UNIT');

-- CreateEnum
CREATE TYPE "ServiceAvailability" AS ENUM ('REMOTE', 'IN_PERSON', 'HYBRID');

-- CreateEnum
CREATE TYPE "ServiceDurationUnit" AS ENUM ('HOURS', 'DAYS', 'WEEKS');

-- CreateTable
CREATE TABLE "service" (
    "id" TEXT NOT NULL,
    "profile_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "pricing_model" "ServicePricingModel" NOT NULL DEFAULT 'FIXED_PRICE',
    "default_rate" DECIMAL(10,2) NOT NULL,
    "estimated_duration" INTEGER,
    "estimated_duration_unit" "ServiceDurationUnit",
    "availability" "ServiceAvailability" NOT NULL DEFAULT 'REMOTE',
    "is_public" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_add_on" (
    "id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_add_on_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_enquiry_question" (
    "id" TEXT NOT NULL,
    "service_id" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "is_required" BOOLEAN NOT NULL DEFAULT false,
    "position" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "service_enquiry_question_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "service_profile_id_idx" ON "service"("profile_id");

-- CreateIndex
CREATE INDEX "service_add_on_service_id_idx" ON "service_add_on"("service_id");

-- CreateIndex
CREATE INDEX "service_enquiry_question_service_id_idx" ON "service_enquiry_question"("service_id");

-- AddForeignKey
ALTER TABLE "service" ADD CONSTRAINT "service_profile_id_fkey" FOREIGN KEY ("profile_id") REFERENCES "profile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_add_on" ADD CONSTRAINT "service_add_on_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "service"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "service_enquiry_question" ADD CONSTRAINT "service_enquiry_question_service_id_fkey" FOREIGN KEY ("service_id") REFERENCES "service"("id") ON DELETE CASCADE ON UPDATE CASCADE;
