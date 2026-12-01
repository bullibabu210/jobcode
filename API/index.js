const express = require('express');
const socketIo = require("socket.io");
const http = require('http');
const app = express();
const server = http.createServer(app);
const cors = require('cors');
const path = require('path');



const userRoutes = require('./routes/userRoutes');         
const userloginRoutes = require('./routes/userloginRoutes'); 
const userLoginHistoryRoutes = require('./routes/userLoginHistoryRoutes');
const basicDetailsRoutes = require('./routes/basic-details/basicDetailsRoutes');
const skillsDetailsRoutes = require('./routes/skillsDetailsRoutes');
const workExpRoutes = require ('./routes/workroutes/workExpRoutes');
const getbasicDetails  = require('./routes/basic-details/getbsicDetailsRoutes');
const getskillRoutes = require('./routes/skillroutes/getskillroutes');
const getworkExpRoutes = require('./routes/workroutes/getworkExpRoutes');
const educationRoutes = require('./routes/educationroute/educationRoutes');
const geteduRoute = require('./routes/educationroute/geteduRoute');
const projectDetails = require('./routes/projectsRoute/projectDetailsRoutes');
const projectDetailsRoutes = require('./routes/projectsRoute/getprojectRoute');
const certificationRoute = require('./routes/certificationRoute/certificationRoute');
const getcertificationRoute = require('./routes/certificationRoute/getcertificationRoute');
const profilecompletionRoute = require('./routes/profilecompletionRoute');
const updateBasicDetailsRoute  = require('./routes/basic-details/updateBasicDetailsRoute');
const profilesummaryRoute = require('./routes/basic-details/profilesummaryRoute');
const uploadResumeRoute = require('./routes/basic-details/uploadResumeRoute');
const recruitSignup = require('./routes/recruitr/signupRoute');
const getsignupRoute = require('./routes/recruitr/getsignupRoute');
const posta_jobRoute = require('./routes/recruitr/posta_jobRoute');
const companyAddRoute = require('./routes/recruitr/companyAddRoute');
const getCompanyRoute = require('./routes/recruitr/getCompanyRoute');
const getOnlyCompanyRoute = require('./routes/recruitr/getOnlyCompanyRoute');
const getPostJobRoute = require('./routes/recruitr/getPostJobRoute');
const getCurrentRoute = require('./routes/basic-details/getCurrentRoute');
const forgotPasswordRoute = require('./routes/forgotPasswordRoute');
const resetPasswordRoute = require('./routes/resetPasswordRoute');
const keySkillsRoute = require('./routes/skillroutes/keySkillsRoute');
const skillkeygetRoute = require('./routes/skillroutes/skillkeygetRoute');
const profileVideoRoute = require('./routes/basic-details/profileVideoRoute');
const getVideoProfileRoute = require('./routes/basic-details/getVideoProfileRoute');
const searchCanRoute = require('./routes/candidateRoutes/searchCanRoute');
const updateJobRoute = require('./routes/recruitr/updateJobRoute');
const getJobbyIDRoute = require('./routes/recruitr/getJobbyIDRoute');
const jobDeleteRoute = require('./routes/recruitr/jobDeleteRoute');
const updateSkillRoute = require('./routes/skillroutes/updateSkillRoute');
const deleteSkillRoute = require('./routes/skillroutes/deleteSkillRoute');
const allJobsRoute = require('./routes/recruitr/allJobsRoute');
const getJobIDRoute = require('./routes/recruitr/getJobIDRoute');
const jobApplyRoute = require('./routes/recruitr/jobApplyRoute');
const getAppliedJobs = require('./routes/recruitr/getApplieRoute');
const updateStatusRoute = require('./routes/recruitr/updateStatusRoute');
const userAppliedJobsRoute = require('./routes/userAppliedJobsRoute');
const updateUserProfileRoute = require('./routes/basic-details/updateUserProfileRoute');
const updateworkExpController = require('./routes/workroutes/getupdateexpRoute');
const deletewoekExpRoute = require('./routes/workroutes/deletewoekExpRoute');
const updateEduRoute = require('./routes/educationroute/updateEduRoute');
const deleteEduRoute = require('./routes/educationroute/deleteEduRoute');
const languageRoute = require('./routes/language_details/languageRoute');
const getLanguageRoute = require('./routes/language_details/getLanguageRoute');
const languageDetailsUpdate = require('./routes/language_details/updateRoute');
const deleteRoute = require('./routes/language_details/deleteRoute');
const update_projectDetails = require('./routes/projectsRoute/updateRoute');
const deleteProjectRoute = require('./routes/projectsRoute/deleteProjectRoute');
const resumeRoutes = require('./routes/resumes/resumesRoute');
const resumeAIRoute = require('./routes/resumes/resumeAIRoute');
const updateCompanyRoute = require('./routes/recruitr/updateCompanyRoute');
const searchResultRoute = require('./routes/searchRoute.js/searchResultRoute');
const notesRoute = require('./routes/recruitr/notesRoute');
const userlast_updateRoute = require('./routes/userlast_updateRoute')
const shortlistRoute = require('./routes/shortlistroute/shortlistRoute');
const candidate_idRoute = require('./routes/shortlistroute/candidate_idRoute');
const getaishortlistRoute  = require('./routes/shortlistroute/getaishortlistRoute');
const resumesettingsRoute = require('./routes/recruitr/settingRouter/resumesettingsRoute');
const getresumesettingRoute = require('./routes/recruitr/settingRouter/getresumesettingRoute');
const superadmin_signup = require('./routes/adminRoute/adminsignupRoute');
const adminloginRoute = require('./routes/adminRoute/adminloginRoute');
const priceingPlansRoute = require('./routes/adminRoute/priceingPlansRoute');
const getpricing_plansRoute = require('./routes/adminRoute/getpricing_plansRoute');
const getPricingPlanById = require('./routes/adminRoute/getplanidRoute');
const paymentsRoute = require('./routes/paymentsRoute/paymentsRoute');
const verifyPaymentsRoute = require('./routes/paymentsRoute/verifyPaymentsRoute');
const getplansRoute = require('./routes/paymentsRoute/getplansRoute');
const planverifyRoute = require('./routes/paymentsRoute/planverifyRoute');
const getjobeligibilitysRoute = require('./routes/recruitr/eligibilitysRoute/getjobeligibilitysRoute')
const getresumeeligibilitysRoute = require('./routes/recruitr/eligibilitysRoute/getresumeeligibilitysRoute');
const resumeViewRoute = require('./routes/resumeviewRoute/resume_viewRoute');
const resumeDownloadRoute = require('./routes/resumeviewRoute/resume_downloadRoute');
const getshortlistRoute = require('./routes/shortlistroute/getshortlistRoute');
const getwalletRoute = require('./routes/wallet-balance-route/getwalletRoute');
const getpackagesRoute = require('./routes/wallet-balance-route/getpackagesRoute');
const creditorderRoute = require('./routes/wallet-balance-route/creditorderRoute');
const verifyCreditesRoute = require('./routes/wallet-balance-route/verifyCreditesRoute');
const my_accountRoute = require('./routes/myAccountRoute/my_accountRoute');
const expirePlansCron = require('./cron/expirePlans');
const getActivePlanIDRoute = require('./routes/adminRoute/activePlanIDRoute');
const createRecruiterRoute = require('./routes/team-managementRoute/createRecruiterRoute');
const planRoutes = require('./routes/adminRoute/planRoutes');
const similarCandidatesRoute = require('./routes/searchRoute.js/similarCandidatesRoute');
const chatRoutes = require('./routes/chatRoute/charRoute');
const manual_shortlistRoute = require('./routes/shortlistroute/manual_shortlistRoute');
const shortlist_statusRoute = require('./routes/shortlistroute/shortlist_statusRoute');
const NotesRecruit = require('./routes/recruitr/notesRoute');
const getnotesRoute = require('./routes/recruitr/getnotesRoute');
const getteamRoute = require('./routes/team-managementRoute/getteamRoute');
const editRecruiterRoute = require('./routes/team-managementRoute/editRecruiterRoute');
const deleteRecruiterRoute = require('./routes/team-managementRoute/deleteRecruiterRoute');
const verifyCandidateRoute = require('./routes/verifyCandidateRoute');
const aijdRoute = require('./routes/searchRoute.js/aijdRoute');
const aiJdDocumentRoute = require('./routes/searchRoute.js/aiJdDocumentRoute');
const dashboarRoute = require('./routes/recruitr/dashboarRoute');
const recruiterAnalyticsRoute = require('./routes/recruitr/recruiterAnalyticsRoute');
const downloadInvoicRoute = require('./routes/paymentsRoute/downloadInvoicRoute');
const getRecruiterByIdRoute = require('./routes/getRecruiterByIdRoute');
const transferOwnershipRoute = require('./routes/team-managementRoute/transferOwnershipRoute');
const getCompanyRecruitersRoute = require('./routes/team-managementRoute/getCompanyRecruitersRoute');
const recruiterDatabaseRoute = require('./routes/recruitr/recruiterDatabaseRoute');
const allCompanyJobsRoute = require('./routes/recruitr/allCompanyJobsRoute');
const verifyRecruiterOtpRoute = require('./routes/recruitr/verifyRecruiterOtpRoute');
const getallCompaniesRoute = require('./routes/recruitr/getallCompaniesRoute');
const getcompanybyIDRoute = require('./routes/recruitr/getcompanybyIDRoute');
const aiResumeAnalyzerRoutes = require('./routes/aiTools/aiResumeAnalyzerRoutes');
const aiResumeAnalyzerwithloginRoute = require('./routes/aiTools/aiResumeAnalyzerwithloginRoute');
const skillGapRoute = require('./routes/aiTools/skillGapRoute');
const mockInterviewRoute = require('./routes/aiTools/mockInterviewRoute');
const careerRoadmapRoutes = require("./routes/aiTools/career-roadmapRoutes");



const { generateEmbedding } = require("./services/embeddingService");
(async () => {
  await generateEmbedding("startup warmup");
})();


app.use(express.json());
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// // Serve resume folder as static
// app.use('/api/resume', express.static(path.join(__dirname, 'uploads/resume')));

// 🔥 base directory (REQUIRED for controllers)
global.__basedir = path.resolve(__dirname);



// ✅ Allowed: user profile resume
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

global.__basedir = path.resolve(__dirname);

const io = socketIo(server, {
  cors: { origin: "*" }
});

global.io = io;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (userId) => {
    socket.join(`user_${userId}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

// Start cron job
expirePlansCron();

// Routes
app.use('/api', userRoutes);      
app.use('/api', userloginRoutes);  
app.use('/api', userLoginHistoryRoutes);
app.use('/api', basicDetailsRoutes);
app.use('/api', skillsDetailsRoutes);
app.use('/api', workExpRoutes);
app.use('/api', getbasicDetails);
app.use('/api', getskillRoutes);
app.use('/api', getworkExpRoutes);
app.use('/api', educationRoutes);
app.use('/api', geteduRoute);
app.use('/api', projectDetails);
app.use('/api', projectDetailsRoutes);
app.use('/api', certificationRoute);
app.use('/api', getcertificationRoute);
app.use('/api', profilecompletionRoute);
app.use('/api', updateBasicDetailsRoute);
app.use('/api', profilesummaryRoute);
app.use('/api', uploadResumeRoute);
app.use('/api', recruitSignup);
app.use('/api', getsignupRoute);
app.use('/api', posta_jobRoute);
app.use('/api/add-company', companyAddRoute);
app.use('/api', getCompanyRoute);
app.use('/api', getOnlyCompanyRoute);
app.use('/api', getPostJobRoute);
app.use('/api', getCurrentRoute);
app.use('/api', forgotPasswordRoute);
app.use('/api', resetPasswordRoute);
app.use('/api', keySkillsRoute);
app.use('/api', skillkeygetRoute);
app.use('/api', profileVideoRoute);
app.use('/api', getVideoProfileRoute);
app.use('/api', searchCanRoute);
app.use('/api', updateJobRoute);
app.use('/api', getJobbyIDRoute);
app.use('/api', jobDeleteRoute);
app.use('/api', updateSkillRoute);
app.use('/api', deleteSkillRoute);
app.use('/api', allJobsRoute);
app.use('/api', getJobIDRoute);
app.use('/api', jobApplyRoute);
app.use('/api', getAppliedJobs); 
app.use('/api', updateStatusRoute); 
app.use('/api', userAppliedJobsRoute);
app.use('/api', updateUserProfileRoute);
app.use('/api', updateworkExpController);
app.use('/api', deletewoekExpRoute);
app.use('/api', updateEduRoute);
app.use('/api', deleteEduRoute);
app.use('/api', languageRoute);
app.use('/api', getLanguageRoute);
app.use('/api', languageDetailsUpdate);
app.use('/api', deleteRoute);
app.use('/api', update_projectDetails);
app.use('/api', deleteProjectRoute);
app.use('/api', resumeRoutes); 
app.use('/api', resumeAIRoute);
app.use('/api', updateCompanyRoute);
app.use('/api/list', searchResultRoute);
app.use('/api', notesRoute);
app.use('/api/user', userlast_updateRoute);
app.use('/api', shortlistRoute);
app.use('/api/candidate', candidate_idRoute);
app.use('/api', getaishortlistRoute);
app.use('/api', resumesettingsRoute);
app.use('/api/threshold', getresumesettingRoute);
app.use('/api/short_list', getshortlistRoute);
app.use('/api/active-plan', getActivePlanIDRoute);
app.use('/api', similarCandidatesRoute);
app.use('/api', chatRoutes);
app.use('/api/manual', manual_shortlistRoute);
app.use('/api/ai-shortlist', shortlist_statusRoute);
app.use('/api', notesRoute);
app.use('/api/getnotes', getnotesRoute);
app.use('/api/getteam', getteamRoute);
app.use('/api/edit-recruiter', editRecruiterRoute);
app.use('/api/team-delete', deleteRecruiterRoute);
app.use('/api/verify', verifyCandidateRoute);
app.use('/api/ai-jd', aijdRoute);
app.use('/api/ai-jd-upload', aiJdDocumentRoute);
app.use('/api/dashboard', dashboarRoute);
app.use('/api/recruiter', recruiterAnalyticsRoute);
app.use('/api/invoice', downloadInvoicRoute);
app.use('/api/recurterDetails', getRecruiterByIdRoute);
app.use('/api/ownership', transferOwnershipRoute);
app.use('/api/company-recruiters', getCompanyRecruitersRoute);
app.use('/api/job-details', allCompanyJobsRoute);
app.use('/api', recruiterDatabaseRoute);
app.use('/api', verifyRecruiterOtpRoute);
app.use('/api/all-companies', getallCompaniesRoute);
app.use('/api/company-details', getcompanybyIDRoute);
app.use('/api/resume-analyzer', aiResumeAnalyzerRoutes);
app.use('/api/resume-analyzer-login', aiResumeAnalyzerwithloginRoute);
app.use('/api/skill-gap', skillGapRoute); // Skill Gap Route
app.use('/api/mock-interview', mockInterviewRoute);
app.use("/api/career-roadmap", careerRoadmapRoutes);




// admin related routes can be added here
app.use('/api', superadmin_signup)
app.use('/api', adminloginRoute);
app.use('/api', priceingPlansRoute);
app.use('/api/plans', getpricing_plansRoute);
app.use('/api/selected-plan', getPricingPlanById);
app.use('/api', createRecruiterRoute);
app.use('/api/plan', planRoutes);



//payments route
app.use('/api', paymentsRoute);
app.use('/api', verifyPaymentsRoute);
app.use('/api/getplans', getplansRoute);
app.use('/api/verify', planverifyRoute);
app.use('/api/job-eligibility', getjobeligibilitysRoute);
app.use('/api/resume-eligibility', getresumeeligibilitysRoute);

// resume view and download routes
app.use('/api/view', resumeViewRoute);
app.use('/api/resume-download', resumeDownloadRoute);

// creidts and wallet routes
app.use('/api/wallet', getwalletRoute);
app.use('/api/package', getpackagesRoute);
app.use('/api/credit-order', creditorderRoute);
app.use('/api/verify-credits', verifyCreditesRoute);
app.use('/api/account', my_accountRoute)
 


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
