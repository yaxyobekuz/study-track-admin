// Layouts
import DashboardLayout from "@/shared/layouts/DashboardLayout";

// Guards
import AuthGuard from "@/shared/components/guards/AuthGuard";
import GuestGuard from "@/shared/components/guards/GuestGuard";

// Pages - Auth
import LoginPage from "@/features/auth/pages/LoginPage";

// Pages - Dashboard
import DashboardPage from "@/features/dashboard/pages/DashboardPage";
import HomeLayout from "@/features/dashboard/layouts/HomeLayout";

// Pages - Profile
import ProfilePage from "@/features/profile/pages/ProfilePage";

// Pages - Users
import StaffPage from "@/features/users/pages/StaffPage";
import StudentsPage from "@/features/users/pages/StudentsPage";
import CreateUserPage from "@/features/users/pages/CreateUserPage";
import UserDetailPage from "@/features/users/pages/UserDetailPage";

// Pages - Branches (filiallar)
import BranchesPage from "@/features/branches/pages/BranchesPage";
import BranchTransfersPage from "@/features/branchTransfers/pages/BranchTransfersPage";

// Pages - AI yordamchi (faqat tizim egasi)
import AiAssistantPage from "@/features/aiAssistant/pages/AiAssistantPage";
import AiActionsPage from "@/features/aiAssistant/pages/AiActionsPage";
import AiUsagePage from "@/features/aiUsage/pages/AiUsagePage";

// Pages - Roles
import RolesPage from "@/features/roles/pages/RolesPage";

// Pages - Permissions
import PermissionsPage from "@/features/permissions/pages/PermissionsPage";

// CHIQIB KETGANLAR — yopilgan o'qish davrlari registri ("nega, qachon")
import DeparturesPage from "@/features/enrollment/pages/DeparturesPage";

// O'QUVCHILAR HARAKATI — "kimlar keldi, kimlar ketdi" hujjati
import StudentMovementPage from "@/features/enrollment/pages/StudentMovementPage";

// Pages - Classes
import ClassesPage from "@/features/classes/pages/ClassesPage";
import ClassDetailPage from "@/features/classes/pages/ClassDetailPage";
import ClassChangesPage from "@/features/classes/pages/ClassChangesPage";

// Pages - ERP va Kundalik.com (o'quvchi tashqi tizimlarda bormi)
import StudentSystemsPage from "@/features/studentSystems/pages/StudentSystemsPage";
import StudentSystemsReportPage from "@/features/studentSystems/pages/StudentSystemsReportPage";
import AttendanceStatsReportPage from "@/features/attendance/pages/AttendanceStatsReportPage";
import BotReportPage from "@/features/activityDashboard/pages/BotReportPage";

// YOTOQXONA DAVOMATI — kechqurun yotoqxonada kim qoldi (tarbiyachi belgilaydi)
import DormAttendancePage from "@/features/dormAttendance/pages/DormAttendancePage";
import DormClassPage from "@/features/dormAttendance/pages/DormClassPage";

// SERTIFIKAT REJALARI — kim qaysi sertifikatni qachon topshirmoqchi
import CertificatesPage from "@/features/certificates/pages/CertificatesPage";
import TutorGroupPage from "@/features/tutorGroups/pages/TutorGroupPage";

// Pages - Subjects
import SubjectsPage from "@/features/subjects/pages/SubjectsPage";
import TopicsPage from "@/features/subjects/pages/TopicsPage";
import SubjectTopicsPage from "@/features/subjects/pages/SubjectTopicsPage";
// GURUH ICHIDA — har o'quvchining mavzu o'rni va qadami
import ClassStudentTopicsPage from "@/features/studentTopics/pages/ClassStudentTopicsPage";

// Pages - Grades
import GradesPage from "@/features/grades/pages/GradesPage";
import MissingGradesPage from "@/features/grades/pages/MissingGradesPage";

// Pages - Schedules
import SchedulesPage from "@/features/schedules/pages/SchedulesPage";
import EditSchedulePage from "@/features/schedules/pages/EditSchedulePage";

// Pages - Dars jadvali Google Sheets orqali
import ScheduleSyncPage from "@/features/schedule-sync/pages/ScheduleSyncPage";

// Pages - Messages
import MessagesPage from "@/features/messages/pages/MessagesPage";

// Pages - Statistics
import StatisticsPage from "@/features/statistics/pages/StatisticsPage";

// Pages - Holidays
import HolidaysPage from "@/features/holidays/pages/HolidaysPage";

// Pages - Coin Settings
import CoinSettingsPage from "@/features/coin-settings/pages/CoinSettingsPage";

// Pages - Test Settings
import TestSettingsPage from "@/features/test-settings/pages/TestSettingsPage";

// Pages - Schedule Settings
import ScheduleSettingsPage from "@/features/schedule-settings/pages/ScheduleSettingsPage";

// Dars jadvalini rejalashtirish - layout & tab sahifalari
import SchedulePlannerLayout from "@/features/schedule-planner/layouts/SchedulePlannerLayout";
import PlannerLoadsPage from "@/features/schedule-planner/pages/PlannerLoadsPage";
import PlannerAvailabilityPage from "@/features/schedule-planner/pages/PlannerAvailabilityPage";
import PlannerGeneratePage from "@/features/schedule-planner/pages/PlannerGeneratePage";
import PlannerTimetablePage from "@/features/schedule-planner/pages/PlannerTimetablePage";
import PlannerSettingsPage from "@/features/schedule-planner/pages/PlannerSettingsPage";
import PlannerDistributionPage from "@/features/schedule-planner/pages/PlannerDistributionPage";

// Pages - Coin Distribution
import CoinDistributionPage from "@/features/coin-distribution/pages/CoinDistributionPage";
// TANGA CHEKLOVI — qarzdor o'quvchiga tanga berishni to'xtatish
import CoinBlocksPage from "@/features/coin-blocks/pages/CoinBlocksPage";

// Pages - Market
import MarketOrdersPage from "@/features/market/pages/MarketOrdersPage";
import MarketProductsPage from "@/features/market/pages/MarketProductsPage";
import MarketProductEditPage from "@/features/market/pages/MarketProductEditPage";
import MarketProductCreatePage from "@/features/market/pages/MarketProductCreatePage";

// Pages - Social Networks
import SocialNetworksPage from "@/features/social-networks/pages/SocialNetworksPage";

// Pages - Monitors
import MonitorsPage from "@/features/monitors/pages/MonitorsPage";

// Pages - Changelog
import ChangelogPage from "@/features/changelog/pages/ChangelogPage";

// Pages - Tasks
import TasksLayout from "@/features/tasks/layouts/TasksLayout";
import TasksPage from "@/features/tasks/pages/TasksPage";
import TaskDashboardPage from "@/features/tasks/pages/TaskDashboardPage";
import MyTasksPage from "@/features/myTasks/pages/MyTasksPage";
import SelfTasksPage from "@/features/tasks/pages/SelfTasksPage";
import SelfTaskDetailPage from "@/features/selfTasks/pages/SelfTaskDetailPage";
import TaskReportsPage from "@/features/tasks/pages/TaskReportsPage";
import StaffTasksReportPage from "@/features/tasks/pages/StaffTasksReportPage";
import TaskSchedulesPage from "@/features/tasks/pages/TaskSchedulesPage";
import TaskSettingsPage from "@/features/tasks/pages/TaskSettingsPage";
import TaskDetailPage from "@/features/tasks/pages/TaskDetailPage";

// Pages - Muammolar (botdan kelgan murojaatlar)
import IssuesLayout from "@/features/issues/layouts/IssuesLayout";
import IssuesPage from "@/features/issues/pages/IssuesPage";
import IssueReportsPage from "@/features/issues/pages/IssueReportsPage";
import IssueCategoriesPage from "@/features/issues/pages/IssueCategoriesPage";
import BotSettingsPage from "@/features/issues/pages/BotSettingsPage";
import GroupSignalsPage from "@/features/issues/pages/GroupSignalsPage";

// Pages - Penalties
import PenaltiesPage from "@/features/penalties/pages/PenaltiesPage";
import PenaltyDetailPage from "@/features/penalties/pages/PenaltyDetailPage";
import PenaltyCategoriesPage from "@/features/penalties/pages/PenaltyCategoriesPage";
import PenaltySettingsPage from "@/features/penalties/pages/PenaltySettingsPage";
import ReductionPackagesPage from "@/features/penalties/pages/ReductionPackagesPage";

// Pages - Premium
import PremiumSubscriptionsPage from "@/features/premium/pages/PremiumSubscriptionsPage";
import PremiumSettingsPage from "@/features/premium/pages/PremiumSettingsPage";
import PremiumEmojisPage from "@/features/premium/pages/PremiumEmojisPage";

// Davomat (Attendance) - layouts & route-level pages
// Mening davomatim — o'z davomatidan o'tish (ruxsatsiz, har bir xodim uchun)
import MyAttendancePage from "@/features/myAttendance/pages/MyAttendancePage";
import MySalaryPage from "@/features/mySalary/pages/MySalaryPage";

import AttendanceLayout from "@/features/attendance/layouts/AttendanceLayout";
import DailyAttendanceLayout from "@/features/attendance/layouts/DailyAttendanceLayout";
import MonthlyAttendanceLayout from "@/features/attendance/layouts/MonthlyAttendanceLayout";
import MarkAttendanceLayout from "@/features/attendance/layouts/MarkAttendanceLayout";
import ReportsLayout from "@/features/attendance/layouts/ReportsLayout";
import StudentDailyPage from "@/features/attendance/pages/StudentDailyPage";
import StaffDailyPage from "@/features/attendance/pages/StaffDailyPage";
import StudentMonthlyPage from "@/features/attendance/pages/StudentMonthlyPage";
import StaffMonthlyPage from "@/features/attendance/pages/StaffMonthlyPage";
import MarkStudentsPage from "@/features/attendance/pages/MarkStudentsPage";
import MarkStaffPage from "@/features/attendance/pages/MarkStaffPage";
import ExcuseRequestsPage from "@/features/attendance/pages/ExcuseRequestsPage";
import AbsenceReasonsPage from "@/features/attendance/pages/AbsenceReasonsPage";
import StudentReportsPage from "@/features/attendance/pages/StudentReportsPage";
import ClassAttendanceReportPage from "@/features/attendance/pages/ClassAttendanceReportPage";
import StaffReportsPage from "@/features/attendance/pages/StaffReportsPage";
import AttendanceSettingsPage from "@/features/attendance/pages/AttendanceSettingsPage";
import LessonAbsenteesPage from "@/features/attendance/pages/LessonAbsenteesPage";
import CheckoutRequestsPage from "@/features/attendance/pages/CheckoutRequestsPage";

// Moliya (Finance) - layout & route-level pages
import FinanceMainLayout from "@/features/finance/layouts/FinanceMainLayout";
import FinanceIndex from "@/features/finance/layouts/FinanceIndex";
import FinanceDashboardPage from "@/features/financeDashboard/pages/FinanceDashboardPage";
import AcademicDashboardPage from "@/features/academicDashboard/pages/AcademicDashboardPage";
import ClassCapacityPage from "@/features/academicDashboard/pages/ClassCapacityPage";
import GradeAnalysisPage from "@/features/gradeAnalysis/pages/GradeAnalysisPage";
import InventoryDashboardPage from "@/features/inventoryDashboard/pages/InventoryDashboardPage";

// Pages - Qurilma nazorati (o'quvchi telefoni)
import DevicesLayout from "@/features/devices/layouts/DevicesLayout";
import DevicesIndex from "@/features/devices/layouts/DevicesIndex";
import DevicesOverviewPage from "@/features/devices/pages/OverviewPage";
import DevicesListPage from "@/features/devices/pages/DevicesPage";
import DevicePoliciesPage from "@/features/devices/pages/PoliciesPage";
import DeviceAppsPage from "@/features/devices/pages/AppsPage";
import DeviceUnlocksPage from "@/features/devices/pages/UnlocksPage";
import DeviceReportsPage from "@/features/devices/pages/ReportsPage";
import DeviceSettingsPage from "@/features/devices/pages/SettingsPage";
// FACE ID — kiosk orqali yuz bilan davomatdan o'tish
// (`.claude/rules/face-id.md`). Davomatning O'ZI "Ta'lim → Davomat" da
// qoladi: kiosk unga uchinchi tetik bo'lib qo'shiladi, yangi davomat
// tizimi EMAS.
import FaceIdLayout from "@/features/faceId/layouts/FaceIdLayout";
import FaceIdIndex from "@/features/faceId/layouts/FaceIdIndex";
import FaceIdKiosksPage from "@/features/faceId/pages/KiosksPage";
import FaceIdEnrollPage from "@/features/faceId/pages/EnrollPage";
import FaceIdEventsPage from "@/features/faceId/pages/EventsPage";
import FaceIdSettingsPage from "@/features/faceId/pages/SettingsPage";

// Pages - Faollik va Xavfsizlik
import ActivityDashboardPage from "@/features/activityDashboard/pages/ActivityDashboardPage";
import SecurityPage from "@/features/security/pages/SecurityPage";
import OverviewPage from "@/features/finance/pages/OverviewPage";
import ClassFinancePage from "@/features/finance/pages/ClassFinancePage";
import ClassesCapacityPage from "@/features/financeDashboard/pages/ClassesCapacityPage";
import GrantsPage from "@/features/finance/pages/GrantsPage";
import DebtorsPage from "@/features/finance/pages/DebtorsPage";
import ReportsPage from "@/features/finance/pages/ReportsPage";
import PaymentsPage from "@/features/finance/pages/PaymentsPage";
import PaymentReceiptPage from "@/features/finance/pages/PaymentReceiptPage";
import AccountsPage from "@/features/finance/pages/AccountsPage";
import TariffsPage from "@/features/finance/pages/TariffsPage";
import TariffDetailPage from "@/features/finance/pages/TariffDetailPage";
import DiscountsPage from "@/features/finance/pages/DiscountsPage";
import ServicesPage from "@/features/finance/pages/ServicesPage";
import FinanceSettingsPage from "@/features/finance/pages/FinanceSettingsPage";
import ExternalIncomePage from "@/features/externalIncome/pages/ExternalIncomePage";
import PayrollPage from "@/features/payroll/pages/PayrollPage";
import PayrollDeductionsPage from "@/features/payroll/pages/PayrollDeductionsPage";
import PayrollSuspensionsPage from "@/features/payroll/pages/PayrollSuspensionsPage";

// Pages - Dars soatlari va o'rinbosarlik
import LessonHoursLayout from "@/features/lessonHours/layouts/LessonHoursLayout";
import LessonHoursIndex from "@/features/lessonHours/layouts/LessonHoursIndex";
import LessonHoursOverviewPage from "@/features/lessonHours/pages/LessonHoursOverviewPage";
import LessonHoursLedgerPage from "@/features/lessonHours/pages/LessonHoursLedgerPage";
import SubstitutionsPage from "@/features/lessonHours/pages/SubstitutionsPage";
import LessonLoadPage from "@/features/lessonHours/pages/LessonLoadPage";
import GradingAccessPage from "@/features/lessonHours/pages/GradingAccessPage";
import GradingGrantsPage from "@/features/lessonHours/pages/GradingGrantsPage";
import LessonCreditsPage from "@/features/lessonHours/pages/LessonCreditsPage";

// Pages - Oylik zayavkalari (o'qituvchi/xodim so'rovlari — paneldan tasdiqlash)
import PayrollRequestsPage from "@/features/payroll/pages/PayrollRequestsPage";

// Pages - Inventar (moddiy-texnik baza)
import InventoryLayout from "@/features/inventory/layouts/InventoryLayout";
import InventoryIndex from "@/features/inventory/layouts/InventoryIndex";
import InventoryOverviewPage from "@/features/inventory/pages/OverviewPage";
import InventoryStockPage from "@/features/inventory/pages/StockPage";
import InventoryChecksPage from "@/features/inventory/pages/ChecksPage";
import InventoryCheckDetailPage from "@/features/inventory/pages/CheckDetailPage";
import InventoryDamagesPage from "@/features/inventory/pages/DamagesPage";
import InventoryDebtorsPage from "@/features/inventory/pages/DebtorsPage";
import InventoryCatalogPage from "@/features/inventory/pages/CatalogPage";
import InventorySettingsPage from "@/features/inventory/pages/SettingsPage";
import ExpensesPage from "@/features/expenses/pages/ExpensesPage";

// Pages - Leads
import LeadDetailPage from "@/features/leads/pages/LeadDetailPage";
import LeadsListPage from "@/features/leads/pages/LeadsListPage";
import LeadAnalyticsPage from "@/features/leads/pages/LeadAnalyticsPage";

// Pages - Test Seasons
import TestSeasonsPage from "@/features/test-seasons/pages/TestSeasonsPage";
import SeasonAssignmentsPage from "@/features/test-seasons/pages/SeasonAssignmentsPage";
import CreateAssignmentsPage from "@/features/test-seasons/pages/CreateAssignmentsPage";
import SeasonRewardsPage from "@/features/test-seasons/pages/SeasonRewardsPage";
import StudentResultsPage from "@/features/test-seasons/pages/StudentResultsPage";
import ResultAnswersPage from "@/features/test-seasons/pages/ResultAnswersPage";

// Pages - Diagnostika
import DiagnosticsLayout from "@/features/diagnostics/layouts/DiagnosticsLayout";
// TESTNI KO'RIB CHIQISH VA TASDIQLASH — tasdiqsiz test chiqmaydi
import DiagnosticTestReviewPage from "@/features/diagnostics/pages/TestReviewPage";
import DiagnosticsOverviewPage from "@/features/diagnostics/pages/OverviewPage";
import DiagnosticQuestionsPage from "@/features/diagnostics/pages/QuestionsPage";
import DiagnosticTestsPage from "@/features/diagnostics/pages/TestsPage";
import DiagnosticBooksPage from "@/features/diagnostics/pages/BooksPage";
import DiagnosticAttemptsPage from "@/features/diagnostics/pages/AttemptsPage";
import DiagnosticAttemptDetailPage from "@/features/diagnostics/pages/AttemptDetailPage";
import DiagnosticClassesPage from "@/features/diagnostics/pages/ClassesPage";
import DiagnosticStudentsPage from "@/features/diagnostics/pages/StudentsPage";
import DiagnosticTeachersPage from "@/features/diagnostics/pages/TeachersPage";
import DiagnosticTopicsPage from "@/features/diagnostics/pages/TopicsPage";
import DiagnosticSubjectsPage from "@/features/diagnostics/pages/SubjectsPage";
import DiagnosticClassDetailPage from "@/features/diagnostics/pages/ClassDetailPage";
import DiagnosticStudentProfilePage from "@/features/diagnostics/pages/StudentProfilePage";

// Router
import { Routes as RoutesWrapper, Route, Navigate } from "react-router-dom";

// Data
import { SELF_PAYROLL_VISIBLE } from "@/shared/data/selfPayroll.data";

const Routes = () => {
  return (
    <RoutesWrapper>
      {/* Guest only routes */}
      <Route element={<GuestGuard />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected routes */}
      <Route element={<AuthGuard />}>
        <Route element={<DashboardLayout />}>
          {/* Bosh sahifa — ikki tab. Layout PATHSIZ: `path="/"` ni ota-route
              qilib qo'ysak, har bir yo'l uning tarmog'idan o'tishga urinardi. */}
          <Route element={<HomeLayout />}>
            <Route path="/" element={<DashboardPage />} />
            {/* Bosh sahifadagi "Moliya" tabi — moliya boʻlimidagi
                "Dashboard" tabi bilan AYNI sahifa. Ikki kirish nuqtasi,
                bitta ekran. */}
            <Route path="/reports" element={<FinanceDashboardPage />} />
            {/* Bosh sahifadagi "Ta'lim" tabi — o'quv bo'limining
                dashboardi. Moliya tabi bilan bir xil shakl. */}
            <Route path="/education" element={<AcademicDashboardPage />} />
            {/* "Sinflar sig'imi" kartasining to'liq ro'yxati — kartadagi
                havoladan ochiladi va AYNI so'rovdan o'qiydi (oy havolada
                uzatiladi, ya'ni keshdan darhol chiqadi).

                ⚠️ `HomeLayout` ICHIDA: "Ta'lim" tabi `exact: false` bilan
                yoqilgan, ya'ni bu sahifada ham faol qoladi — foydalanuvchi
                qaysi bo'limda turganini yo'qotmaydi (moliyadagi
                `/finance/main/classes-capacity` bilan ayni naqsh). */}
            <Route path="/education/classes-capacity" element={<ClassCapacityPage />} />
            {/* "Inventar" tabi — moddiy-texnik baza. Inventar
                bo'limidagi "Dashboard" tabi bilan AYNI sahifa: ikki
                kirish nuqtasi, bitta ekran (moliya bilan bir xil naqsh).

                ⚠️ YO'L NOMI `/assets` BO'LMAYDI va bu qattiq cheklov.
                Vite qurilmani `dist/assets/` ga yozadi, nginx esa shu
                papkani STATIK fayl sifatida beradi — ya'ni brauzerda
                `/assets` da turib "yangilash" bosilganda so'rov React
                routerga umuman yetib bormaydi: nginx haqiqiy papkani
                topadi, ro'yxatlash yopiq bo'lgani uchun **403
                Forbidden** qaytaradi. Sahifa ichida yurganda ishlab,
                faqat refreshda buziladi — shuning uchun buni topish
                qiyin. Xuddi shu sabab `/favicon.svg` yoki `/index.html`
                ham marshrut nomi bo'la olmaydi. */}
            <Route path="/equipment" element={<InventoryDashboardPage />} />
            {/* "Faollik" tabi — tizimdan kim foydalanyapti. Moliya,
                ta'lim va inventar "nima bo'lyapti" ni ko'rsatadi, bu esa
                "kim ishlatyapti" ni: rahbar uchun bu to'rtinchi savol.

                ⚠️ AYNI SAHIFA `/activity` da ham ochiladi (sidebar).
                Ikki kirish nuqtasi, bitta ekran — moliya
                (`/reports` + `/finance/main/dashboard`) va inventar
                (`/equipment` + `/inventory/dashboard`) bilan bir xil
                naqsh. Yo'l ikkita, chunki tab HomeLayout ICHIDA
                bo'lishi kerak, sidebar havolasi esa undan tashqarida. */}
            <Route path="/pulse" element={<ActivityDashboardPage />} />
            {/* "Xavfsizlik" tabi — sidebardagi `/security` bilan AYNI
                sahifa. Ikki yo'l, bitta ekran (Faollik bilan bir xil
                sabab: tab HomeLayout ichida bo'lishi shart). */}
            {/* Bosh sahifadagi "Dars soatlari" tabi — bo'limdagi
                "Ko'rsatkichlar" sahifasi bilan AYNI ekran (moliya va
                inventar bilan bir xil naqsh: ikki kirish nuqtasi, bitta
                sahifa). */}
            <Route path="/lesson-load" element={<LessonLoadPage />} />
            <Route path="/watch" element={<SecurityPage />} />
          </Route>

          {/* Profile */}
          <Route path="/profile" element={<ProfilePage />} />

          {/* Xodimlar va O'quvchilar - ikkita mustaqil sahifa (sidebarda ham
              alohida). Har birining ichida "Asosiy / Arxivlangan" tabi bor. */}
          <Route
            path="/users"
            element={<Navigate to="/users/staff" replace />}
          />
          <Route path="/users/staff" element={<StaffPage />} />
          <Route path="/users/students" element={<StudentsPage />} />

          <Route path="/users/new" element={<CreateUserPage />} />
          <Route path="/users/:userId" element={<UserDetailPage />} />
          {/* Tyutor guruhi manzarasi — xodim sahifasidagi kartadan ochiladi */}
          <Route path="/tutor-groups/:groupId" element={<TutorGroupPage />} />

          {/* Eski yo'l (backward-compat) */}
          <Route
            path="/users/:userId/edit"
            element={<Navigate to=".." relative="path" replace />}
          />

          {/* Filiallar */}
          <Route path="/branches" element={<BranchesPage />} />
          {/* Filiallararo ko'chirish (`transfers.view`) */}
          <Route path="/transfers" element={<BranchTransfersPage />} />

          {/* FAOLLIK — sidebar kirish nuqtasi (bosh sahifadagi
              "Faollik" tabi bilan AYNI sahifa). */}
          <Route path="/activity" element={<ActivityDashboardPage />} />

          {/* QURILMA NAZORATI — o'quvchi telefonidagi ilovalar va ekran
              vaqti. Bitta sahifa, ichida tablar (moliya va inventar bilan
              bir xil shakl).

              ⚠️ Yashirin kuzatuv EMAS: o'quvchi o'ziga qo'llangan qoidani
              o'z panelida to'liq ko'radi (`.claude/rules/devices.md` §0). */}
          <Route path="/devices" element={<DevicesLayout />}>
            {/* Ruxsati bor birinchi tab — faqat `devices.apps` bor xodim
                ham "Ruxsat yo'q" ekraniga tushmaydi */}
            <Route index element={<DevicesIndex />} />
            <Route path="overview" element={<DevicesOverviewPage />} />
            <Route path="list" element={<DevicesListPage />} />
            <Route path="policies" element={<DevicePoliciesPage />} />
            <Route path="unlocks" element={<DeviceUnlocksPage />} />
            <Route path="apps" element={<DeviceAppsPage />} />
            <Route path="reports" element={<DeviceReportsPage />} />
            <Route path="settings" element={<DeviceSettingsPage />} />
          </Route>

          {/* FACE ID — kiosk davomati.
              ⚠️ Tablar ruxsat bo'yicha `FaceIdLayout` ichida filtrlanadi va
              `FaceIdIndex` ruxsati bor BIRINCHI tabga yo'naltiradi: faqat
              `faceId.events` bor xodim "Ruxsat yo'q" ekraniga tushmasligi
              kerak. */}
          <Route path="/face-id" element={<FaceIdLayout />}>
            <Route index element={<FaceIdIndex />} />
            <Route path="kiosks" element={<FaceIdKiosksPage />} />
            <Route path="enroll" element={<FaceIdEnrollPage />} />
            <Route path="events" element={<FaceIdEventsPage />} />
            <Route path="settings" element={<FaceIdSettingsPage />} />
          </Route>

          {/* XAVFSIZLIK — seanslar, kirish urinishlari, ogohlantirishlar.
              Faollikdan ALOHIDA bo'lim: u "kim foydalanyapti" ni,
              bu "hisobga kim kirdi" ni ko'rsatadi va shaxsiy ma'lumot
              (IP, qurilma) bilan ishlaydi. */}
          <Route path="/security" element={<SecurityPage />} />

          {/* AI YORDAMCHI — faqat tizim egasi (`ROUTE_PERMISSIONS` dagi
              berilmaydigan `aiAssistant` kaliti + sahifadagi `isOwner`).
              ⚠️ `/actions` statik yo'li `:conversationId?` dan OLDIN yoziladi.
              ⚠️ Suhbat — BITTA marshrut, ixtiyoriy parametr bilan: yangi
              suhbat birinchi javobda `/ai-assistant/<id>` ga o'tganda sahifa
              qayta o'rnatilmasin (yozilayotgan javob oqimi yo'qolardi). */}
          <Route path="/ai-assistant/actions" element={<AiActionsPage />} />
          {/* AI XARAJATI — faqat tizim egasi (yordamchi bilan AYNI kalit). */}
          <Route path="/ai-usage" element={<AiUsagePage />} />
          <Route path="/ai-assistant/:conversationId?" element={<AiAssistantPage />} />

          {/* Roles */}
          <Route path="/roles" element={<RolesPage />} />

          {/* Permissions */}
          <Route path="/permissions" element={<PermissionsPage />} />

          {/* CHIQIB KETGAN O'QUVCHILAR (`enrollment.view`) — kim, qachon va
              nega ketdi. Manba: yopilgan o'qish davrlari, alohida jadval
              emas (`studentDeparture.service.js`). Bosh sahifadagi
              "Batafsil" aynan shu yo'lga olib keladi. */}
          <Route path="/departures" element={<DeparturesPage />} />

          {/* O'QUVCHILAR HARAKATI (`enrollment.view`) — o'sish va tushish
              foizlari, kelganlar va ketganlar ro'yxati, hujjat
              ko'rinishida. Bosh sahifadagi "O'quvchilar" kartasidagi
              belgi aynan shu yo'lga olib keladi (yangi tab EMAS). */}
          <Route path="/student-movement" element={<StudentMovementPage />} />

          {/* Classes */}
          <Route path="/classes" element={<ClassesPage />} />
          {/* Sinf o'zgarishlari jurnali (`classes.history`). ⚠️ `:classId` dan OLDIN */}
          <Route path="/classes/changes" element={<ClassChangesPage />} />
          <Route path="/classes/:classId" element={<ClassDetailPage />} />

          {/* ERP va Kundalik.com (`studentSystems.view`) */}
          <Route path="/student-systems" element={<StudentSystemsPage />} />
          {/* AYNI bo'limning hujjat ko'rinishi: ko'rsatkichlar, sinflar
              kesimi va kiritilmaganlar ro'yxati — chop etish va Word uchun.
              Bosh sahifadagi "ERP va Kundalik.com" kartasidagi belgi aynan
              shu yo'lga olib keladi (yangi tab EMAS). */}
          <Route
            path="/student-systems/report"
            element={<StudentSystemsReportPage />}
          />

          {/* DAVOMAT HISOBOTLARI (`attendance.reports`) — hujjat
              ko'rinishida: ko'rsatkichlar, oldingi davr bilan taqqoslash,
              dinamika va kesimlar. Bosh sahifadagi "O'quvchilar davomati"
              va "O'qituvchilar davomati" kartalaridagi belgi aynan shu
              yo'llarga olib keladi (yangi tab EMAS).

              ⚠️ Yo'l `/attendance/...` EMAS: `/attendance` — tabli layout
              (`AttendanceLayout`) va hujjat uning ichiga tushib qolardi.
              Kalit `attendanceStats.data.js` dagi
              `ATTENDANCE_REPORT_PATHS` da. */}
          <Route
            path="/attendance-report/students"
            element={<AttendanceStatsReportPage kind="students" />}
          />
          <Route
            path="/attendance-report/teachers"
            element={<AttendanceStatsReportPage kind="teachers" />}
          />

          {/* BOT FOYDALANUVCHILARI (`activity.view`) — qamrov, foydalanish,
              sinflar kesimi va ulanmaganlar ro'yxati, hujjat ko'rinishida.
              Bosh sahifadagi "Bot foydalanuvchilar" kartasidagi belgi aynan
              shu yo'lga olib keladi (yangi tab EMAS).

              ⚠️ Faqat "Umumiy — barcha filiallar" ko'rinishida: darvoza
              sahifaning o'zida ham, SERVERDA ham bor
              (`activity.controller.js` → 403). */}
          <Route path="/bot-report" element={<BotReportPage />} />

          {/* YOTOQXONA DAVOMATI (`dormAttendance.view`) — kunlik ro'yxat,
              sinflar kesimi va Excel */}
          <Route path="/dorm-attendance" element={<DormAttendancePage />} />
          {/* Sinf sahifasi — "guruh ichiga kirish": belgilash + o'quvchining
              oxirgi kunlari + sinfning kunlar kesimi */}
          <Route path="/dorm-attendance/:classId" element={<DormClassPage />} />

          {/* SERTIFIKAT REJALARI (`certificates.view`) — ro'yxat, statistika,
              yo'nalishlar katalogi va fayldan ommaviy yuklash */}
          <Route path="/certificates" element={<CertificatesPage />} />

          {/* Subjects & Topics */}
          <Route path="/subjects" element={<SubjectsPage />} />
          <Route path="/topics" element={<TopicsPage />} />
          <Route
            path="/subjects/:subjectId/topics"
            element={<SubjectTopicsPage />}
          />
          {/* GURUH ICHIGA KIRISH — har o'quvchiga alohida mavzu o'rni va
              "bitta darsda nechta mavzu" qadami (`topics.view` /
              `topics.assign`). Diagnostika testining qamrovi aynan shu
              raqamdan quriladi. */}
          <Route
            path="/subjects/:subjectId/topics/:classId"
            element={<ClassStudentTopicsPage />}
          />

          {/* Grades */}
          <Route path="/grades" element={<GradesPage />} />
          <Route path="/grades/missing" element={<MissingGradesPage />} />
          {/* BAHOLAR TAHLILI — o'quvchilar bilimi: fan, mavzu, sabab, tavsiya */}
          <Route path="/grade-analysis" element={<GradeAnalysisPage />} />

          {/* Schedules */}
          <Route path="/schedules" element={<SchedulesPage />} />
          {/* ⚠️ Statik bo'g'in `:classId` dan oldin turadi (router uni baribir
              yuqoriroq baholaydi, sinf id si esa 24 belgili hex). Ruxsat —
              `scheduleSync.*` (`ROUTE_PERMISSIONS`). */}
          <Route path="/schedules/sheets" element={<ScheduleSyncPage />} />
          <Route path="/schedules/:classId" element={<SchedulesPage />} />
          <Route
            path="/schedules/:classId/edit"
            element={<EditSchedulePage />}
          />

          {/* Messages */}
          <Route path="/messages" element={<MessagesPage />} />

          {/* Statistics */}
          <Route path="/statistics" element={<StatisticsPage />} />

          {/* Holidays */}
          <Route path="/holidays" element={<HolidaysPage />} />

          {/* Coin Settings */}
          <Route path="/coin-settings" element={<CoinSettingsPage />} />

          {/* Coin Distribution */}
          <Route path="/coin-distribution" element={<CoinDistributionPage />} />

          {/* Coin Blocks (qarzdorga tanga berilmaydi) */}
          <Route path="/coin-blocks" element={<CoinBlocksPage />} />

          {/* Market */}
          <Route path="/market/products" element={<MarketProductsPage />} />
          <Route
            path="/market/products/new"
            element={<MarketProductCreatePage />}
          />
          <Route
            path="/market/products/:productId/edit"
            element={<MarketProductEditPage />}
          />
          <Route path="/market/orders" element={<MarketOrdersPage />} />

          {/* Social Networks */}
          <Route path="/social-networks" element={<SocialNetworksPage />} />

          {/* Monitors */}
          <Route path="/monitors" element={<MonitorsPage />} />

          {/* Changelog */}
          <Route path="/changelog" element={<ChangelogPage />} />

          {/* Lavozimlar markazi */}
          {/* Dashboard / Topshiriqlar / Hisobotlar / Sozlamalar — bitta
              layout ostida. Detal sahifa layoutdan TASHQARIDA (o'z
              sarlavhasi bor); statik yo'llar `:taskId` dan ustun.
              ⚠️ Yo'l `/tasks` bo'lib qoladi: ruxsat kalitlari va saqlangan
              havolalar shunga bog'langan, bo'lim nomi esa o'zgardi. */}
          <Route path="/tasks" element={<TasksLayout />}>
            <Route index element={<TaskDashboardPage />} />
            <Route path="list" element={<TasksPage />} />
            {/* Xodimlar o'ziga belgilagan topshiriqlar — dashboard + ro'yxat
                bitta sahifada (`tasks.self`) */}
            <Route path="self" element={<SelfTasksPage />} />
            <Route path="schedules" element={<TaskSchedulesPage />} />
            <Route path="reports" element={<TaskReportsPage />} />
            <Route path="settings" element={<TaskSettingsPage />} />
          </Route>
          {/* ⚠️ `/tasks/self/:taskId` — `/tasks/:taskId` DAN OLDIN: aks
              holda "self" ning o'zi id deb o'qilib, boshqaruvchi ro'yxatdagi
              qatorni ochganda "topshiriq topilmadi" chiqardi. Rejim FAQAT
              KO'RISH: birovning shaxsiy rejasini rahbar tahrirlamaydi. */}
          <Route path="/tasks/self/:taskId" element={<SelfTaskDetailPage readOnly />} />
          <Route path="/tasks/:taskId" element={<TaskDetailPage />} />

          {/* XODIMLAR TOPSHIRIQLARI (`tasks.reports`) — butun tarmoq
              bo'yicha hujjat ko'rinishidagi hisobot: ko'rsatkichlar,
              filiallar va xodimlar kesimi, chop etish va Word uchun.
              Bosh sahifadagi "Xodimlar topshiriqlari" kartasidagi belgi
              aynan shu yo'lga olib keladi (yangi tab EMAS).

              ⚠️ Yo'l `/tasks/...` EMAS: yuqoridagi `/tasks/:taskId`
              istalgan bo'lakni topshiriq id si deb oladi va hujjat
              "topshiriq topilmadi" bo'lib ochilardi. Kalit
              `STAFF_TASKS_REPORT_PATH` da (`tasks.data.js`).

              ⚠️ Faqat "Umumiy — barcha filiallar" ko'rinishida ochiladi:
              darvoza sahifaning o'zida ham, SERVERDA ham bor
              (`task.controller.js` → 403). */}
          <Route path="/staff-tasks" element={<StaffTasksReportPage />} />

          {/* Muammolar */}
          {/* Muammolar / Hisobotlar / Kategoriyalar / Bot sozlamalari —
              bitta layout ostida (topshiriqlar bo'limi bilan ayni naqsh). */}
          <Route path="/issues" element={<IssuesLayout />}>
            <Route index element={<IssuesPage />} />
            <Route path="reports" element={<IssueReportsPage />} />
            <Route path="categories" element={<IssueCategoriesPage />} />
            <Route path="signals" element={<GroupSignalsPage />} />
            <Route path="bot-settings" element={<BotSettingsPage />} />
          </Route>

          {/* Penalties */}
          <Route path="/penalties" element={<PenaltiesPage />} />
          <Route
            path="/penalties/categories"
            element={<PenaltyCategoriesPage />}
          />
          <Route path="/penalties/settings" element={<PenaltySettingsPage />} />
          <Route
            path="/penalties/reduction-packages"
            element={<ReductionPackagesPage />}
          />
          <Route path="/penalties/:penaltyId" element={<PenaltyDetailPage />} />

          {/* Premium */}
          <Route path="/premium" element={<PremiumSubscriptionsPage />} />
          <Route path="/premium/emojis" element={<PremiumEmojisPage />} />
          <Route path="/premium/settings" element={<PremiumSettingsPage />} />

          {/* SHAXSIY — ruxsat talab qilmaydi (ikkalasi ham tokendagi odam
              haqida, server ham ularni faqat `protect` bilan himoyalaydi).

              Ma'muriy bo'limlardan ATAYLAB ajratilgan: `/attendance` "kim
              keldi" va `attendance.view` ortida, `/finance/main/payroll`
              esa butun shtatning oyligi va `payroll.view` ortida. Bu
              yerdagilar — "men keldim" va "mening oyligim": har bir
              xodimning o'z ishi. Admin panelga kiradigan rahbar/ma'mur
              ham xuddi o'qituvchi kabi ishga keladi va oylik oladi. */}
          <Route path="/my-attendance" element={<MyAttendancePage />} />
          {/* Topshiriqlarim — RUXSATSIZ: topshiriq istalgan roldagi
              odamga berilishi mumkin (`/my-attendance` bilan ayni qaror) */}
          <Route path="/my-tasks" element={<MyTasksPage />} />
          {/* ⚠️ O'Z topshirig'ining tafsiloti SHU yo'ldan ochiladi:
              `/tasks/:taskId` bo'lim prefiksiga tushadi va `tasks.view`
              talab qiladi, ya'ni oddiy xodim o'ziga berilgan ishning
              tavsifi, fayllari va havolalarini umuman ocha olmasdi.
              Server baribir faqat ijrochi yoki boshqaruvchini o'tkazadi. */}
          {/* ⚠️ `/my-tasks/self/:taskId` — `/my-tasks/:taskId` DAN OLDIN
              (yuqoridagi bilan ayni sabab). Bu yerda xodim O'Z shaxsiy
              ishining hamma amalini bajaradi: yakunlash, tahrirlash,
              muddatni surish, to'xtatish, o'chirish. */}
          <Route path="/my-tasks/self/:taskId" element={<SelfTaskDetailPage />} />
          <Route path="/my-tasks/:taskId" element={<TaskDetailPage />} />
          {/* ⚠️ Oylik xodimga YOPIQ (`selfPayroll.data.js`): eski havola va
              saqlangan zakladka bosh sahifaga qaytaradi — "sahifa topilmadi"
              emas (o'quvchi panelidagi `/finance` bilan AYNI naqsh). */}
          {SELF_PAYROLL_VISIBLE ? (
            <Route path="/my-salary" element={<MySalaryPage />} />
          ) : (
            <Route path="/my-salary" element={<Navigate to="/" replace />} />
          )}

          {/* Davomat - yagona layout + route-darajali sahifalar */}
          <Route path="/attendance" element={<AttendanceLayout />}>
            <Route
              index
              element={<Navigate to="/attendance/daily" replace />}
            />

            {/* Kunlik davomat (O'quvchilar / Xodimlar) */}
            <Route path="daily" element={<DailyAttendanceLayout />}>
              <Route
                index
                element={<Navigate to="/attendance/daily/students" replace />}
              />
              <Route path="students" element={<StudentDailyPage />} />
              <Route path="staff" element={<StaffDailyPage />} />
            </Route>

            {/* Oylik davomat (O'quvchilar / Xodimlar) */}
            <Route path="monthly" element={<MonthlyAttendanceLayout />}>
              <Route
                index
                element={<Navigate to="/attendance/monthly/students" replace />}
              />
              <Route path="students" element={<StudentMonthlyPage />} />
              <Route path="staff" element={<StaffMonthlyPage />} />
            </Route>

            {/* Davomat belgilash (O'quvchilar / Xodimlar) */}
            <Route path="mark" element={<MarkAttendanceLayout />}>
              <Route
                index
                element={<Navigate to="/attendance/mark/students" replace />}
              />
              <Route path="students" element={<MarkStudentsPage />} />
              <Route path="staff" element={<MarkStaffPage />} />
            </Route>

            {/* Hisobotlar (O'quvchilar / Xodimlar) */}
            <Route path="reports" element={<ReportsLayout />}>
              <Route
                index
                element={<Navigate to="/attendance/reports/students" replace />}
              />
              <Route path="students" element={<StudentReportsPage />} />
              <Route path="staff" element={<StaffReportsPage />} />
            </Route>

            {/* Bitta sinf hisoboti — ReportsLayout'dan TASHQARIDA: uning oy/yil
                filtri bu sahifaga tegishli emas (davr sahifaning o'zida) */}
            <Route
              path="reports/students/classes/:classId"
              element={<ClassAttendanceReportPage />}
            />

            {/* Uzrli so'rovlar */}
            <Route path="excuses" element={<ExcuseRequestsPage />} />

            {/* Ketish so'rovlari — ishlar tugamay ketishga rahbariyat ruxsati */}
            <Route path="checkout-requests" element={<CheckoutRequestsPage />} />

            {/* Kelmaslik sabablari */}
            <Route path="reasons" element={<AbsenceReasonsPage />} />

            {/* Sozlamalar */}
            <Route path="settings" element={<AttendanceSettingsPage />} />
            <Route path="lessons" element={<LessonAbsenteesPage />} />
          </Route>

          {/* Eski yo'llardan yangi yo'llarga yo'naltirish (backward-compat) */}
          <Route
            path="/attendance/today"
            element={<Navigate to="/attendance/daily/staff" replace />}
          />
          <Route
            path="/student-attendance"
            element={<Navigate to="/attendance/monthly/students" replace />}
          />
          <Route
            path="/student-attendance/today"
            element={<Navigate to="/attendance/daily/students" replace />}
          />

          {/* Dars soatlari — soat, maosh rejimi va o'rinbosarlik */}
          <Route path="/lesson-hours" element={<LessonHoursLayout />}>
            {/* Ruxsati bor birinchi tab — faqat o'rinbosarlik huquqi
                bo'lgan xodim "Ruxsat yo'q" ekraniga tushmaydi */}
            <Route index element={<LessonHoursIndex />} />
            <Route path="overview" element={<LessonHoursOverviewPage />} />
            <Route path="ledger" element={<LessonHoursLedgerPage />} />
            <Route path="substitutions" element={<SubstitutionsPage />} />
            <Route path="grading-access" element={<GradingAccessPage />} />
            <Route path="grading-grants" element={<GradingGrantsPage />} />
            <Route path="missed" element={<LessonCreditsPage />} />
          </Route>

          {/* Moliya bo'limi - bitta sahifa, ichida tablar */}
          <Route path="/finance" element={<Navigate to="/finance/main" replace />} />

          {/* Asosiy sahifa + uning tablari */}
          <Route path="/finance/main" element={<FinanceMainLayout />}>
            {/* Ruxsati bor birinchi tab — kassir dashboardga tushib qolmaydi */}
            <Route index element={<FinanceIndex />} />
            {/* Rahbar dashboardi — moliya bo'limining bosh ekrani */}
            <Route path="dashboard" element={<FinanceDashboardPage />} />
            <Route path="overview" element={<OverviewPage />} />
            {/* Sinf moliyaviy sahifasi — overview'dagi sinf qatoridan ochiladi */}
            <Route path="classes/:classId" element={<ClassFinancePage />} />
            {/* Grant o'quvchilar — overview'dagi "Grant" kartasi/belgisidan ochiladi */}
            <Route path="grants" element={<GrantsPage />} />
            {/* Sinflar bo'yicha sig'im/qarz — dashboarddagi "Ko'proq" dan ochiladi */}
            <Route path="classes-capacity" element={<ClassesCapacityPage />} />
            <Route path="debtors" element={<DebtorsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="payments" element={<PaymentsPage />} />
            <Route path="accounts" element={<AccountsPage />} />
            <Route path="income" element={<ExternalIncomePage />} />
            <Route path="payroll" element={<PayrollPage />} />
            <Route path="deductions" element={<PayrollDeductionsPage />} />
            <Route path="suspensions" element={<PayrollSuspensionsPage />} />
            <Route path="salary-requests" element={<PayrollRequestsPage />} />
            <Route path="expenses" element={<ExpensesPage />} />
            <Route path="tariffs" element={<TariffsPage />} />
            <Route path="discounts" element={<DiscountsPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="settings" element={<FinanceSettingsPage />} />
            {/* Eski havolalar uchun */}
            <Route
              path="invoices"
              element={<Navigate to="/finance/main/overview" replace />}
            />
            <Route
              path="students"
              element={<Navigate to="/finance/main/overview" replace />}
            />
          </Route>

          {/* INVENTAR — moddiy-texnik baza. Bitta sahifa, ichida tablar
              (moliya bo'limi bilan bir xil shakl). */}
          <Route path="/inventory" element={<InventoryLayout />}>
            {/* Ruxsati bor birinchi tab — monitoring-only xodim ham kiradi */}
            <Route index element={<InventoryIndex />} />
            {/* Rahbar dashboardi — bo'limning tahliliy ekrani */}
            <Route path="dashboard" element={<InventoryDashboardPage />} />
            <Route path="overview" element={<InventoryOverviewPage />} />
            <Route path="checks" element={<InventoryChecksPage />} />
            {/* Varaq — tab ichida, chunki u ham monitoring oqimining qismi */}
            <Route path="checks/:id" element={<InventoryCheckDetailPage />} />
            <Route path="damages" element={<InventoryDamagesPage />} />
            <Route path="debtors" element={<InventoryDebtorsPage />} />
            <Route path="stock" element={<InventoryStockPage />} />
            <Route path="catalog" element={<InventoryCatalogPage />} />
            <Route path="settings" element={<InventorySettingsPage />} />
          </Route>

          {/* Hisobotlar bosh sahifaga ko'chdi — eski havola yo'naltiriladi */}
          <Route
            path="/finance/reports"
            element={<Navigate to="/finance/main/dashboard" replace />}
          />

          {/* Tarif detali - layoutdan tashqarida: contentga to'liq egalik qiladi */}
          <Route
            path="/finance/main/tariffs/:id"
            element={<TariffDetailPage />}
          />

          {/* Leads */}
          <Route path="/leads" element={<LeadsListPage />} />
          <Route path="/leads/analytics" element={<LeadAnalyticsPage />} />
          <Route path="/leads/:leadId" element={<LeadDetailPage />} />

          {/* Test Settings */}
          <Route path="/test-settings" element={<TestSettingsPage />} />

          {/* Schedule Settings */}
          <Route
            path="/schedule-settings"
            element={<ScheduleSettingsPage />}
          />

          {/* Dars jadvalini rejalashtirish - bitta sahifa, ichida tablar.
              Bu bo'lim AMALDAGI jadvalga (/schedules) tegmaydi. */}
          <Route path="/schedule-planner" element={<SchedulePlannerLayout />}>
            <Route
              index
              element={<Navigate to="/schedule-planner/loads" replace />}
            />
            <Route path="loads" element={<PlannerLoadsPage />} />
            <Route path="availability" element={<PlannerAvailabilityPage />} />
            <Route path="generate" element={<PlannerGeneratePage />} />
            <Route path="timetable" element={<PlannerTimetablePage />} />
            <Route path="distribution" element={<PlannerDistributionPage />} />
            <Route path="settings" element={<PlannerSettingsPage />} />
          </Route>

          {/* Test Seasons */}
          <Route path="/test-seasons" element={<TestSeasonsPage />} />
          <Route
            path="/test-seasons/:id/assignments"
            element={<SeasonAssignmentsPage />}
          />
          <Route
            path="/test-seasons/:id/assignments/create"
            element={<CreateAssignmentsPage />}
          />
          <Route
            path="/test-seasons/:id/rewards"
            element={<SeasonRewardsPage />}
          />
          <Route
            path="/test-seasons/results/:resultId"
            element={<ResultAnswersPage />}
          />
          <Route
            path="/test-seasons/:seasonId/students/:studentId/results"
            element={<StudentResultsPage />}
          />

          {/* DIAGNOSTIKA — mavjud test tizimidan ALOHIDA bo'lim.
              "Testlar" mavsum bo'yicha baho qo'yadi, diagnostika esa
              o'quvchi QAYERDA turganini o'lchaydi va reja beradi
              (`features/diagnostics/data/diagnostics.data.js` izohi). */}
          <Route element={<DiagnosticsLayout />}>
            <Route path="/diagnostics" element={<DiagnosticsOverviewPage />} />
            <Route
              path="/diagnostics/questions"
              element={<DiagnosticQuestionsPage />}
            />
            {/* KITOB VA TEST MANBALARI — AI savol yozganda birinchi
                manba (serverda `.claude/rules/education.md` §16). */}
            <Route path="/diagnostics/books" element={<DiagnosticBooksPage />} />
            <Route path="/diagnostics/tests" element={<DiagnosticTestsPage />} />
            <Route path="/diagnostics/classes" element={<DiagnosticClassesPage />} />
            <Route path="/diagnostics/subjects" element={<DiagnosticSubjectsPage />} />
            <Route path="/diagnostics/topics" element={<DiagnosticTopicsPage />} />
            <Route path="/diagnostics/students" element={<DiagnosticStudentsPage />} />
            <Route
              path="/diagnostics/teachers"
              element={<DiagnosticTeachersPage />}
            />
            <Route
              path="/diagnostics/attempts"
              element={<DiagnosticAttemptsPage />}
            />
          </Route>

          {/* Natija va o'quvchi profili — LAYOUTDAN TASHQARIDA: ular
              bo'lim tablari ostidagi ro'yxat emas, alohida ekran va
              o'z "orqaga" havolasiga ega. */}
          {/* ⚠️ KO'RIB CHIQISH EKRANI HAM LAYOUTDAN TASHQARIDA va ataylab:
              u ro'yxat emas, bitta testning TO'LIQ tarkibi (har o'quvchining
              savollari, to'g'ri javoblari bilan). Ruxsat — `diagnostics.view`
              (ko'rish), tasdiqlash tugmasi esa `diagnostics.publish` ortida. */}
          <Route
            path="/diagnostics/tests/:id/review"
            element={<DiagnosticTestReviewPage />}
          />
          <Route
            path="/diagnostics/attempts/:attemptId"
            element={<DiagnosticAttemptDetailPage />}
          />
          <Route
            path="/diagnostics/classes/:classId"
            element={<DiagnosticClassDetailPage />}
          />
          <Route
            path="/diagnostics/students/:studentId"
            element={<DiagnosticStudentProfilePage />}
          />
        </Route>

        {/* Chek — `DashboardLayout` dan TASHQARIDA: chop etilganda yon menyu
            va yuqori panel qog'ozga tushmasligi kerak. Yangi oynada
            ochiladi, shuning uchun kassirning to'lovlar ro'yxati joyida
            qoladi. */}
        <Route
          path="/finance/receipt/:paymentId"
          element={<PaymentReceiptPage />}
        />
      </Route>

      {/* 404 */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </RoutesWrapper>
  );
};

export default Routes;
