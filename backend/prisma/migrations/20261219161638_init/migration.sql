-- CreateEnum
CREATE TYPE "FinancialGoal" AS ENUM ('IMPROVE_CREDIT_HEALTH', 'HOME_LOAN', 'MANAGE_CARD_USAGE', 'UNDERSTAND_REPORT');

-- CreateEnum
CREATE TYPE "AccountType" AS ENUM ('CREDIT_CARD', 'PERSONAL_LOAN', 'HOME_LOAN', 'AUTO_LOAN', 'OTHER');

-- CreateEnum
CREATE TYPE "AccountStatus" AS ENUM ('ACTIVE', 'CLOSED');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('ON_TIME', 'DELAYED', 'OVERDUE', 'UNKNOWN');

-- CreateEnum
CREATE TYPE "RecognitionStatus" AS ENUM ('NOT_REVIEWED', 'RECOGNIZED', 'UNRECOGNIZED');

-- CreateEnum
CREATE TYPE "FindingSeverity" AS ENUM ('LOW', 'MEDIUM', 'HIGH');

-- CreateEnum
CREATE TYPE "RecommendationPriority" AS ENUM ('LOW', 'MEDIUM', 'HIGH', 'REVIEW');

-- CreateEnum
CREATE TYPE "RecommendationStatus" AS ENUM ('ACTIVE', 'DISMISSED', 'COMPLETED');

-- CreateEnum
CREATE TYPE "ActionType" AS ENUM ('VERIFY_ACCOUNT', 'REVIEW_PAYMENT', 'CREATE_REPAYMENT_PLAN', 'REVIEW_ENQUIRIES');

-- CreateEnum
CREATE TYPE "ActionStatus" AS ENUM ('NOT_STARTED', 'IN_PROGRESS', 'COMPLETED_BY_USER', 'VERIFIED', 'BLOCKED', 'NEEDS_REVIEW');

-- CreateEnum
CREATE TYPE "ReminderStatus" AS ENUM ('ACTIVE', 'COMPLETED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "SourceType" AS ENUM ('SYNTHETIC_TEMPLATE', 'USER_SNAPSHOT');

-- CreateTable
CREATE TABLE "UserProfile" (
    "id" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT,
    "financialGoal" "FinancialGoal",
    "goalTimeline" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Consent" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "policyVersion" TEXT NOT NULL,
    "acceptedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Consent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "SyntheticProfileTemplate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "templateVersion" INTEGER NOT NULL,
    "score" INTEGER NOT NULL,
    "reportDate" TIMESTAMP(3) NOT NULL,
    "sourceType" "SourceType" NOT NULL DEFAULT 'SYNTHETIC_TEMPLATE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SyntheticProfileTemplate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemplateCreditAccount" (
    "id" UUID NOT NULL,
    "templateId" TEXT NOT NULL,
    "lenderName" TEXT NOT NULL,
    "accountType" "AccountType" NOT NULL,
    "accountStatus" "AccountStatus" NOT NULL,
    "creditLimit" DECIMAL(14,2),
    "outstanding" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "overdue" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "accountReference" TEXT NOT NULL,

    CONSTRAINT "TemplateCreditAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemplatePaymentRecord" (
    "id" UUID NOT NULL,
    "accountId" UUID NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL,
    "paymentStatus" "PaymentStatus" NOT NULL,
    "daysPastDue" INTEGER,
    "amountDue" DECIMAL(14,2),
    "amountPaid" DECIMAL(14,2),

    CONSTRAINT "TemplatePaymentRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemplateCreditEnquiry" (
    "id" UUID NOT NULL,
    "templateId" TEXT NOT NULL,
    "lenderName" TEXT NOT NULL,
    "enquiryDate" TIMESTAMP(3) NOT NULL,
    "enquiryPurpose" TEXT NOT NULL,

    CONSTRAINT "TemplateCreditEnquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditReport" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "profileId" TEXT NOT NULL,
    "templateVersion" INTEGER NOT NULL,
    "snapshotVersion" INTEGER NOT NULL,
    "sourceType" "SourceType" NOT NULL DEFAULT 'USER_SNAPSHOT',
    "score" INTEGER NOT NULL,
    "reportDate" TIMESTAMP(3) NOT NULL,
    "isDemo" BOOLEAN NOT NULL DEFAULT true,
    "profileName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "CreditReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditAccount" (
    "id" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "lenderName" TEXT NOT NULL,
    "accountType" "AccountType" NOT NULL,
    "accountStatus" "AccountStatus" NOT NULL,
    "creditLimit" DECIMAL(14,2),
    "outstanding" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "overdue" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "accountReference" TEXT NOT NULL,

    CONSTRAINT "CreditAccount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaymentRecord" (
    "id" UUID NOT NULL,
    "accountId" UUID NOT NULL,
    "paymentDate" TIMESTAMP(3) NOT NULL,
    "paymentStatus" "PaymentStatus" NOT NULL,
    "daysPastDue" INTEGER,
    "amountDue" DECIMAL(14,2),
    "amountPaid" DECIMAL(14,2),

    CONSTRAINT "PaymentRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CreditEnquiry" (
    "id" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "lenderName" TEXT NOT NULL,
    "enquiryDate" TIMESTAMP(3) NOT NULL,
    "enquiryPurpose" TEXT NOT NULL,

    CONSTRAINT "CreditEnquiry_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AccountReview" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "accountId" UUID NOT NULL,
    "recognitionStatus" "RecognitionStatus" NOT NULL DEFAULT 'NOT_REVIEWED',
    "notes" TEXT,
    "reviewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AccountReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "EnquiryReview" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "enquiryId" UUID NOT NULL,
    "recognitionStatus" "RecognitionStatus" NOT NULL DEFAULT 'NOT_REVIEWED',
    "notes" TEXT,
    "reviewedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "EnquiryReview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AnalysisFinding" (
    "id" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "severity" "FindingSeverity" NOT NULL,
    "explanation" TEXT NOT NULL,
    "sourceAccountId" UUID,
    "sourcePaymentId" UUID,
    "sourceEnquiryId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnalysisFinding_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Recommendation" (
    "id" UUID NOT NULL,
    "reportId" UUID NOT NULL,
    "ruleCode" TEXT NOT NULL,
    "deduplicationKey" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "priority" "RecommendationPriority" NOT NULL,
    "actionType" "ActionType" NOT NULL,
    "status" "RecommendationStatus" NOT NULL DEFAULT 'ACTIVE',
    "sourceAccountId" UUID,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Recommendation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Action" (
    "id" UUID NOT NULL,
    "recommendationId" UUID NOT NULL,
    "status" "ActionStatus" NOT NULL DEFAULT 'NOT_STARTED',
    "notes" TEXT,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Action_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ActionHistory" (
    "id" UUID NOT NULL,
    "actionId" UUID NOT NULL,
    "previousStatus" "ActionStatus",
    "newStatus" "ActionStatus" NOT NULL,
    "note" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ActionHistory_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Reminder" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "lenderName" TEXT NOT NULL,
    "dueDate" TIMESTAMP(3) NOT NULL,
    "reminderDate" TIMESTAMP(3) NOT NULL,
    "amount" DECIMAL(14,2),
    "status" "ReminderStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Reminder_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Consent_userId_idx" ON "Consent"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Consent_userId_policyVersion_key" ON "Consent"("userId", "policyVersion");

-- CreateIndex
CREATE UNIQUE INDEX "SyntheticProfileTemplate_id_templateVersion_key" ON "SyntheticProfileTemplate"("id", "templateVersion");

-- CreateIndex
CREATE UNIQUE INDEX "TemplateCreditAccount_templateId_accountReference_key" ON "TemplateCreditAccount"("templateId", "accountReference");

-- CreateIndex
CREATE INDEX "CreditReport_userId_reportDate_idx" ON "CreditReport"("userId", "reportDate");

-- CreateIndex
CREATE INDEX "CreditReport_profileId_templateVersion_idx" ON "CreditReport"("profileId", "templateVersion");

-- CreateIndex
CREATE UNIQUE INDEX "CreditReport_userId_snapshotVersion_key" ON "CreditReport"("userId", "snapshotVersion");

-- CreateIndex
CREATE INDEX "CreditAccount_reportId_idx" ON "CreditAccount"("reportId");

-- CreateIndex
CREATE UNIQUE INDEX "CreditAccount_reportId_accountReference_key" ON "CreditAccount"("reportId", "accountReference");

-- CreateIndex
CREATE INDEX "PaymentRecord_accountId_paymentDate_idx" ON "PaymentRecord"("accountId", "paymentDate");

-- CreateIndex
CREATE INDEX "CreditEnquiry_reportId_enquiryDate_idx" ON "CreditEnquiry"("reportId", "enquiryDate");

-- CreateIndex
CREATE UNIQUE INDEX "AccountReview_userId_accountId_key" ON "AccountReview"("userId", "accountId");

-- CreateIndex
CREATE UNIQUE INDEX "EnquiryReview_userId_enquiryId_key" ON "EnquiryReview"("userId", "enquiryId");

-- CreateIndex
CREATE UNIQUE INDEX "AnalysisFinding_reportId_code_sourceAccountId_sourcePayment_key" ON "AnalysisFinding"("reportId", "code", "sourceAccountId", "sourcePaymentId", "sourceEnquiryId");

-- CreateIndex
CREATE UNIQUE INDEX "Recommendation_deduplicationKey_key" ON "Recommendation"("deduplicationKey");

-- CreateIndex
CREATE INDEX "Recommendation_reportId_idx" ON "Recommendation"("reportId");

-- CreateIndex
CREATE UNIQUE INDEX "Action_recommendationId_key" ON "Action"("recommendationId");

-- CreateIndex
CREATE INDEX "ActionHistory_actionId_createdAt_idx" ON "ActionHistory"("actionId", "createdAt");

-- CreateIndex
CREATE INDEX "Reminder_userId_reminderDate_idx" ON "Reminder"("userId", "reminderDate");

-- AddForeignKey
ALTER TABLE "Consent" ADD CONSTRAINT "Consent_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TemplateCreditAccount" ADD CONSTRAINT "TemplateCreditAccount_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "SyntheticProfileTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TemplatePaymentRecord" ADD CONSTRAINT "TemplatePaymentRecord_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "TemplateCreditAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TemplateCreditEnquiry" ADD CONSTRAINT "TemplateCreditEnquiry_templateId_fkey" FOREIGN KEY ("templateId") REFERENCES "SyntheticProfileTemplate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditReport" ADD CONSTRAINT "CreditReport_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditAccount" ADD CONSTRAINT "CreditAccount_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaymentRecord" ADD CONSTRAINT "PaymentRecord_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "CreditAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CreditEnquiry" ADD CONSTRAINT "CreditEnquiry_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccountReview" ADD CONSTRAINT "AccountReview_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AccountReview" ADD CONSTRAINT "AccountReview_accountId_fkey" FOREIGN KEY ("accountId") REFERENCES "CreditAccount"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EnquiryReview" ADD CONSTRAINT "EnquiryReview_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "EnquiryReview" ADD CONSTRAINT "EnquiryReview_enquiryId_fkey" FOREIGN KEY ("enquiryId") REFERENCES "CreditEnquiry"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AnalysisFinding" ADD CONSTRAINT "AnalysisFinding_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_reportId_fkey" FOREIGN KEY ("reportId") REFERENCES "CreditReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Recommendation" ADD CONSTRAINT "Recommendation_sourceAccountId_fkey" FOREIGN KEY ("sourceAccountId") REFERENCES "CreditAccount"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Action" ADD CONSTRAINT "Action_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "Recommendation"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActionHistory" ADD CONSTRAINT "ActionHistory_actionId_fkey" FOREIGN KEY ("actionId") REFERENCES "Action"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Reminder" ADD CONSTRAINT "Reminder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "UserProfile"("id") ON DELETE CASCADE ON UPDATE CASCADE;
