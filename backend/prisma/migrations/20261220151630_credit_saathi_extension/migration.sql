-- CreateEnum
CREATE TYPE "DisputeStatus" AS ENUM ('DRAFT', 'READY_FOR_USER', 'SUBMITTED_BY_USER', 'UNDER_REVIEW', 'RESOLVED', 'CLOSED');

-- CreateEnum
CREATE TYPE "DisputeSubjectType" AS ENUM ('ACCOUNT', 'PAYMENT');

-- CreateEnum
CREATE TYPE "NotificationStatus" AS ENUM ('PENDING', 'SENT', 'FAILED', 'SKIPPED');

-- AlterEnum
ALTER TYPE "SourceType" ADD VALUE 'MANUAL_INPUT';

-- AlterTable
ALTER TABLE "CreditAccount" ADD COLUMN     "accountAgeMonths" INTEGER;

-- CreateTable
CREATE TABLE "CoachGuidance" (
    "id" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "findingCode" TEXT NOT NULL,
    "evidence" JSONB NOT NULL,
    "explanation" TEXT NOT NULL,
    "recommendedAction" TEXT NOT NULL,
    "priority" "RecommendationPriority" NOT NULL,
    "verificationMethod" TEXT NOT NULL,
    "provider" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CoachGuidance_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditDispute" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "subjectType" "DisputeSubjectType" NOT NULL,
    "accountId" UUID,
    "paymentId" UUID,
    "reason" TEXT NOT NULL,
    "draftText" TEXT,
    "referenceNumber" TEXT,
    "status" "DisputeStatus" NOT NULL DEFAULT 'DRAFT',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CreditDispute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DisputeEvidence" (
    "id" UUID NOT NULL,
    "disputeId" UUID NOT NULL,
    "storagePath" TEXT NOT NULL,
    "originalName" TEXT NOT NULL,
    "mimeType" TEXT NOT NULL,
    "byteSize" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "DisputeEvidence_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NotificationDelivery" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "reminderId" UUID NOT NULL,
    "channel" TEXT NOT NULL DEFAULT 'EMAIL',
    "scheduledFor" TIMESTAMP(3) NOT NULL,
    "sentAt" TIMESTAMP(3),
    "status" "NotificationStatus" NOT NULL DEFAULT 'PENDING',
    "providerMessageId" TEXT,
    "errorMessage" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NotificationDelivery_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "CoachGuidance_reportId_findingCode_provider_key" ON "CoachGuidance"("reportId", "findingCode", "provider");

-- CreateIndex
CREATE INDEX "CreditDispute_userId_reportId_idx" ON "CreditDispute"("userId", "reportId");

-- CreateIndex
CREATE INDEX "NotificationDelivery_userId_status_scheduledFor_idx" ON "NotificationDelivery"("userId", "status", "scheduledFor");

-- CreateIndex
CREATE UNIQUE INDEX "NotificationDelivery_reminderId_channel_scheduledFor_key" ON "NotificationDelivery"("reminderId", "channel", "scheduledFor");

-- AddForeignKey
ALTER TABLE "CoachGuidance" ADD CONSTRAINT "CoachGuidance_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditDispute" ADD CONSTRAINT "CreditDispute_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditDispute" ADD CONSTRAINT "CreditDispute_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditDispute" ADD CONSTRAINT "CreditDispute_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "CreditAccount"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditDispute" ADD CONSTRAINT "CreditDispute_paymentId_fkey" FOREIGN KEY ("paymentId") REFERENCES "PaymentRecord"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "DisputeEvidence" ADD CONSTRAINT "DisputeEvidence_disputeId_fkey" FOREIGN KEY ("disputeId") REFERENCES "CreditDispute"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NotificationDelivery" ADD CONSTRAINT "NotificationDelivery_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NotificationDelivery" ADD CONSTRAINT "NotificationDelivery_reminderId_fkey" FOREIGN KEY ("reminderId") REFERENCES "Reminder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
