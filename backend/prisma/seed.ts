import { PrismaClient, EmployeeRole, PositionStatus, EmploymentType, ApplicationStatus, InterviewResult } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // ── Companies ────────────────────────────────────────────────
  const acme = await prisma.company.create({
    data: { name: 'Acme Corp' },
  });
  const nova = await prisma.company.create({
    data: { name: 'Nova Tech' },
  });

  // ── Employees ────────────────────────────────────────────────
  const hrAcme = await prisma.employee.create({
    data: { companyId: acme.id, name: 'Laura Pérez',    email: 'laura.perez@acme.com',   role: EmployeeRole.HR,          isActive: true },
  });
  const mgr1 = await prisma.employee.create({
    data: { companyId: acme.id, name: 'Carlos Ruiz',    email: 'carlos.ruiz@acme.com',   role: EmployeeRole.MANAGER,     isActive: true },
  });
  const int1 = await prisma.employee.create({
    data: { companyId: acme.id, name: 'Sofía Martín',   email: 'sofia.martin@acme.com',  role: EmployeeRole.INTERVIEWER, isActive: true },
  });
  const int2 = await prisma.employee.create({
    data: { companyId: acme.id, name: 'Diego López',    email: 'diego.lopez@acme.com',   role: EmployeeRole.INTERVIEWER, isActive: true },
  });
  const hrNova = await prisma.employee.create({
    data: { companyId: nova.id, name: 'Ana Gómez',      email: 'ana.gomez@nova.com',      role: EmployeeRole.HR,          isActive: true },
  });
  const int3 = await prisma.employee.create({
    data: { companyId: nova.id, name: 'Javier Torres',  email: 'javier.torres@nova.com',  role: EmployeeRole.INTERVIEWER, isActive: true },
  });

  // ── Interview Types ──────────────────────────────────────────
  const techScreen = await prisma.interviewType.create({
    data: { name: 'Technical Screen',  description: 'Live coding or take-home challenge' },
  });
  const hrScreen = await prisma.interviewType.create({
    data: { name: 'HR Screen',         description: 'Culture fit and compensation alignment' },
  });
  const systemDesign = await prisma.interviewType.create({
    data: { name: 'System Design',     description: 'Architecture and scalability discussion' },
  });
  const behavioural = await prisma.interviewType.create({
    data: { name: 'Behavioural',       description: 'Situational and STAR-method questions' },
  });

  // ── Interview Flows ──────────────────────────────────────────
  const flowEng = await prisma.interviewFlow.create({
    data: {
      description: 'Standard Engineering Flow',
      steps: {
        create: [
          { interviewTypeId: hrScreen.id,     name: 'HR Intro Call',      orderIndex: 1 },
          { interviewTypeId: techScreen.id,   name: 'Technical Screen',   orderIndex: 2 },
          { interviewTypeId: systemDesign.id, name: 'System Design',      orderIndex: 3 },
          { interviewTypeId: behavioural.id,  name: 'Final Panel',        orderIndex: 4 },
        ],
      },
    },
    include: { steps: true },
  });

  const flowPM = await prisma.interviewFlow.create({
    data: {
      description: 'Product Manager Flow',
      steps: {
        create: [
          { interviewTypeId: hrScreen.id,    name: 'HR Screen',           orderIndex: 1 },
          { interviewTypeId: behavioural.id, name: 'Product Case Study',  orderIndex: 2 },
          { interviewTypeId: behavioural.id, name: 'Leadership Panel',    orderIndex: 3 },
        ],
      },
    },
    include: { steps: true },
  });

  const flowDS = await prisma.interviewFlow.create({
    data: {
      description: 'Data Science Flow',
      steps: {
        create: [
          { interviewTypeId: hrScreen.id,    name: 'HR Screen',         orderIndex: 1 },
          { interviewTypeId: techScreen.id,  name: 'ML Take-Home',      orderIndex: 2 },
          { interviewTypeId: systemDesign.id,name: 'Data Architecture', orderIndex: 3 },
        ],
      },
    },
    include: { steps: true },
  });

  // ── Positions ────────────────────────────────────────────────
  const posSWE = await prisma.position.create({
    data: {
      companyId:          acme.id,
      interviewFlowId:    flowEng.id,
      title:              'Senior Software Engineer',
      description:        'Build scalable backend services.',
      status:             PositionStatus.OPEN,
      isVisible:          true,
      location:           'Madrid, Spain',
      jobDescription:     'Design and implement high-performance APIs using Node.js and PostgreSQL.',
      requirements:       '5+ years backend experience, TypeScript, SQL.',
      responsibilities:   'Own services end-to-end, mentor juniors, participate in on-call.',
      salaryMin:          60000,
      salaryMax:          80000,
      employmentType:     EmploymentType.FULL_TIME,
      benefits:           'Remote-friendly, stock options, 25 days PTO.',
      applicationDeadline: new Date('2026-06-30'),
      contactInfo:        'careers@acme.com',
    },
  });

  const posPM = await prisma.position.create({
    data: {
      companyId:          acme.id,
      interviewFlowId:    flowPM.id,
      title:              'Product Manager',
      description:        'Lead product strategy for the payments vertical.',
      status:             PositionStatus.OPEN,
      isVisible:          true,
      location:           'Barcelona, Spain',
      jobDescription:     'Define roadmap, write PRDs, coordinate with engineering and design.',
      requirements:       '3+ years PM experience, fintech preferred.',
      responsibilities:   'Own KPIs, stakeholder management, quarterly planning.',
      salaryMin:          55000,
      salaryMax:          70000,
      employmentType:     EmploymentType.FULL_TIME,
      benefits:           'Flexible hours, wellness budget.',
      applicationDeadline: new Date('2026-05-31'),
      contactInfo:        'careers@acme.com',
    },
  });

  const posDS = await prisma.position.create({
    data: {
      companyId:          nova.id,
      interviewFlowId:    flowDS.id,
      title:              'Data Scientist',
      description:        'Build ML models for recommendation engine.',
      status:             PositionStatus.OPEN,
      isVisible:          true,
      location:           'Remote',
      jobDescription:     'Develop, train and deploy ML models at scale.',
      requirements:       'Python, scikit-learn, SQL, 3+ years experience.',
      responsibilities:   'Model development, A/B testing, dashboards.',
      salaryMin:          50000,
      salaryMax:          65000,
      employmentType:     EmploymentType.FULL_TIME,
      benefits:           'Fully remote, learning budget.',
      applicationDeadline: new Date('2026-07-15'),
      contactInfo:        'jobs@nova.com',
    },
  });

  // ── Candidates ───────────────────────────────────────────────
  const c1 = await prisma.candidate.create({
    data: {
      firstName: 'Marco',    lastName: 'Fernández', email: 'marco.fz@mail.com',  phone: '+34600000001',
      educations:      { create: [{ institution: 'UPM',       title: 'Computer Science BSc', startDate: new Date('2015-09-01'), endDate: new Date('2019-06-30') }] },
      workExperiences: { create: [{ company: 'Freelance',     position: 'Backend Dev',        startDate: new Date('2019-07-01'), endDate: null }] },
      resumes:         { create: [{ filePath: '/resumes/marco_fz.pdf', fileType: 'application/pdf', uploadDate: new Date() }] },
    },
  });
  const c2 = await prisma.candidate.create({
    data: {
      firstName: 'Elena',    lastName: 'García',    email: 'elena.g@mail.com',   phone: '+34600000002',
      educations:      { create: [{ institution: 'UAM',       title: 'Business Administration BSc', startDate: new Date('2014-09-01'), endDate: new Date('2018-06-30') }] },
      workExperiences: { create: [{ company: 'StartupXYZ',    position: 'Associate PM',       startDate: new Date('2018-09-01'), endDate: new Date('2022-12-31') },
                                  { company: 'BigCo',         position: 'Senior PM',          startDate: new Date('2023-01-01'), endDate: null }] },
      resumes:         { create: [{ filePath: '/resumes/elena_g.pdf',  fileType: 'application/pdf', uploadDate: new Date() }] },
    },
  });
  const c3 = await prisma.candidate.create({
    data: {
      firstName: 'Luis',     lastName: 'Sánchez',   email: 'luis.s@mail.com',    phone: '+34600000003',
      educations:      { create: [{ institution: 'UC3M',      title: 'Mathematics MSc',      startDate: new Date('2016-09-01'), endDate: new Date('2021-06-30') }] },
      workExperiences: { create: [{ company: 'DataLab',       position: 'Junior Data Scientist', startDate: new Date('2021-07-01'), endDate: null }] },
      resumes:         { create: [{ filePath: '/resumes/luis_s.pdf',   fileType: 'application/pdf', uploadDate: new Date() }] },
    },
  });
  const c4 = await prisma.candidate.create({
    data: {
      firstName: 'Marta',    lastName: 'Jiménez',   email: 'marta.j@mail.com',   phone: '+34600000004',
      educations:      { create: [{ institution: 'UB',        title: 'Computer Engineering BSc', startDate: new Date('2017-09-01'), endDate: new Date('2021-06-30') }] },
      workExperiences: { create: [{ company: 'TechCorp',      position: 'Software Engineer',  startDate: new Date('2021-09-01'), endDate: null }] },
      resumes:         { create: [{ filePath: '/resumes/marta_j.pdf',  fileType: 'application/pdf', uploadDate: new Date() }] },
    },
  });
  const c5 = await prisma.candidate.create({
    data: {
      firstName: 'Pablo',    lastName: 'Moreno',    email: 'pablo.m@mail.com',   phone: '+34600000005',
      educations:      { create: [{ institution: 'UGR',       title: 'Statistics BSc',       startDate: new Date('2015-09-01'), endDate: new Date('2019-06-30') }] },
      workExperiences: { create: [{ company: 'Analytics SL',  position: 'Data Analyst',       startDate: new Date('2019-09-01'), endDate: null }] },
      resumes:         { create: [{ filePath: '/resumes/pablo_m.pdf',  fileType: 'application/pdf', uploadDate: new Date() }] },
    },
  });

  // ── Applications ─────────────────────────────────────────────
  const app1 = await prisma.application.create({  // Marco → SWE
    data: { positionId: posSWE.id, candidateId: c1.id, status: ApplicationStatus.INTERVIEW },
  });
  const app2 = await prisma.application.create({  // Marta → SWE
    data: { positionId: posSWE.id, candidateId: c4.id, status: ApplicationStatus.REVIEWING },
  });
  const app3 = await prisma.application.create({  // Elena → PM
    data: { positionId: posPM.id,  candidateId: c2.id, status: ApplicationStatus.OFFER },
  });
  const app4 = await prisma.application.create({  // Luis → DS
    data: { positionId: posDS.id,  candidateId: c3.id, status: ApplicationStatus.INTERVIEW },
  });
  const app5 = await prisma.application.create({  // Pablo → DS
    data: { positionId: posDS.id,  candidateId: c5.id, status: ApplicationStatus.PENDING },
  });

  // ── Interviews ───────────────────────────────────────────────
  // Marco / SWE — pasos 1 y 2 completados
  const engSteps = flowEng.steps.sort((a, b) => a.orderIndex - b.orderIndex);
  await prisma.interview.create({
    data: { applicationId: app1.id, interviewStepId: engSteps[0].id, employeeId: hrAcme.id, interviewDate: new Date('2026-04-10'), result: InterviewResult.PASSED,  score: 8 },
  });
  await prisma.interview.create({
    data: { applicationId: app1.id, interviewStepId: engSteps[1].id, employeeId: int1.id,   interviewDate: new Date('2026-04-17'), result: InterviewResult.PASSED,  score: 9, notes: 'Strong problem-solving skills.' },
  });
  await prisma.interview.create({
    data: { applicationId: app1.id, interviewStepId: engSteps[2].id, employeeId: int2.id,   interviewDate: new Date('2026-05-02'), result: InterviewResult.PENDING },
  });

  // Elena / PM — flujo completo, en oferta
  const pmSteps = flowPM.steps.sort((a, b) => a.orderIndex - b.orderIndex);
  await prisma.interview.create({
    data: { applicationId: app3.id, interviewStepId: pmSteps[0].id, employeeId: hrAcme.id,  interviewDate: new Date('2026-03-20'), result: InterviewResult.PASSED,  score: 9 },
  });
  await prisma.interview.create({
    data: { applicationId: app3.id, interviewStepId: pmSteps[1].id, employeeId: mgr1.id,    interviewDate: new Date('2026-03-27'), result: InterviewResult.PASSED,  score: 8, notes: 'Excellent product thinking.' },
  });
  await prisma.interview.create({
    data: { applicationId: app3.id, interviewStepId: pmSteps[2].id, employeeId: int1.id,    interviewDate: new Date('2026-04-03'), result: InterviewResult.PASSED,  score: 9 },
  });

  // Luis / DS — paso 1 completado
  const dsSteps = flowDS.steps.sort((a, b) => a.orderIndex - b.orderIndex);
  await prisma.interview.create({
    data: { applicationId: app4.id, interviewStepId: dsSteps[0].id, employeeId: hrNova.id,  interviewDate: new Date('2026-04-15'), result: InterviewResult.PASSED,  score: 7 },
  });
  await prisma.interview.create({
    data: { applicationId: app4.id, interviewStepId: dsSteps[1].id, employeeId: int3.id,    interviewDate: new Date('2026-04-22'), result: InterviewResult.PENDING },
  });

  console.log('✓ Seed completado');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
