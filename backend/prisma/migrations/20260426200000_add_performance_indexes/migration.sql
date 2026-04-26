-- CreateIndex
CREATE INDEX "Application_positionId_status_idx" ON "Application"("positionId", "status");

-- CreateIndex
CREATE INDEX "Employee_companyId_isActive_idx" ON "Employee"("companyId", "isActive");

-- CreateIndex
CREATE INDEX "Interview_applicationId_date_covering_idx" ON "Interview"("applicationId", "interviewDate");

-- CreateIndex
CREATE INDEX "Position_status_deadline_idx" ON "Position"("status", "applicationDeadline");
