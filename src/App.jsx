import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import { lazy, Suspense } from "react";

import AdminLayout from "./components/AdminLayout";
import StudentAcademicHistory from "./pages/Student/StudentAcademicHistory";

// Lazy-loaded pages

// Welcome
const WelcomePage = lazy(() => import("./pages/WelcomePage/WelcomePage"));

// Branch
const AddBranch = lazy(() => import("./pages/Branch/AddBranch"));
const BranchList = lazy(() => import("./pages/Branch/BranchList"));
const BranchEdit = lazy(() => import("./pages/Branch/BranchEdit"));

// Course
const AddCourse = lazy(() => import("./pages/Course/AddCourse"));
const CourseList = lazy(() => import("./pages/Course/CourseList"));
const CourseEdit = lazy(() => import("./pages/Course/CourseEdit"));

// Subject
const AddSubject = lazy(() => import("./pages/Subject/AddSubject"));
const SubjectList = lazy(() => import("./pages/Subject/SubjectList"));
const SubjectEdit = lazy(() => import("./pages/Subject/SubjectEdit"));

// Subject Mapping
const AddSubjectMapping = lazy(
  () => import("./pages/SubjectMapping/AddSubjectMapping"),
);
const SubjectMappingList = lazy(
  () => import("./pages/SubjectMapping/SubjectMappingList"),
);
const EditSubjectMapping = lazy(
  () => import("./pages/SubjectMapping/EditSubjectMapping"),
);

// Faculty
const AddFaculty = lazy(() => import("./pages/Faculty/AddFaculty"));
const FacultyList = lazy(() => import("./pages/Faculty/FacultyList"));
const FacultyEdit = lazy(() => import("./pages/Faculty/FacultyEdit"));
const FacultyProfile = lazy(() => import("./pages/Faculty/FacultyProfile"));

// Login
const AdminLogin = lazy(() => import("./pages/LoginSignupPages/AdminLogin"));

// Faculty Mapping
const FacultyMappingList = lazy(
  () => import("./pages/FacultyMapping/FacultyMappingList"),
);
const AddFacultyMapping = lazy(
  () => import("./pages/FacultyMapping/AddFacultyMapping"),
);
const EditFacultyMapping = lazy(
  () => import("./pages/FacultyMapping/EditFacultyMapping"),
);

// Student
const AddStudent = lazy(() => import("./pages/Student/AddStudent"));
const StudentList = lazy(() => import("./pages/Student/StudentList"));
const StudentEdit = lazy(() => import("./pages/Student/StudentEdit"));
const StudentProfile = lazy(() => import("./pages/Student/StudentProfile"));
const MyProfile = lazy(() => import("./pages/Student/MyProfile"));
const EditMyProfile = lazy(() => import("./pages/Student/EditMyProfile"));
const StudentFeeDues = lazy(() => import("./pages/Student/StudentFeeDues"));

// TimeSlots
const TimeSlotList = lazy(() => import("./pages/TimeSlots/TimeSlotsList"));
const AddTimeSlot = lazy(() => import("./pages/TimeSlots/AddTimeSlot"));
const EditTimeSlot = lazy(() => import("./pages/TimeSlots/EditTimeSot"));

// Attendance
const GetStudentForm = lazy(() => import("./pages/Attendance/GetStudentForm"));
const StudentsAttendance = lazy(
  () => import("./pages/Attendance/StudentsAttendance"),
);
const ViewAttendance = lazy(() => import("./pages/Attendance/ViewAttendance"));
const EditAttendance = lazy(() => import("./pages/Attendance/EditAttendance"));
const AttendanceRegister = lazy(
  () => import("./pages/Attendance/AttendanceRegister"),
);
const Eregister = lazy(() => import("./pages/Attendance/Eregister"));
const AttendanceSummary = lazy(
  () => import("./pages/Attendance/AttendanceSummary"),
);
const MyAttendance = lazy(() => import("./pages/Attendance/MyAttendance"));
const AttendanceRegisterView = lazy(
  () => import("./pages/Attendance/AttendanceRegisterView"),
);
const AttendanceRegisterForm = lazy(
  () => import("./pages/Attendance/AttendanceREgisterform"),
);
const TotalAttendanceRegister = lazy(
  () => import("./pages/Attendance/TotalAttendanceRegister"),
);
const TotalAttendanceForm = lazy(
  () => import("./pages/Attendance/TotalAttendanceForm"),
);

// Placement
const AddPlacementCoordinator = lazy(
  () => import("./pages/placements/AddPlacementCoordinator"),
);
const AddPlacementInformation = lazy(
  () => import("./pages/placements/AddPlacmentInformation"),
);
const PlacementCoordinatorList = lazy(
  () => import("./pages/placements/PlacementCoordinatorList"),
);

const CompanyListForPlacement = lazy(
  () => import("./pages/placements/CompanyListForPlacement"),
);

//accountant

const AcccountantFeeUpload = lazy(
  () => import("./pages/Accountant/AccountantFeeUpload"),
);

// Loading component
function PageLoader() {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "70vh" }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

function AppContent() {
  const location = useLocation();

  // Login page should NOT use AdminLayout
  if (location.pathname === "/") {
    return (
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<AdminLogin />} />
        </Routes>
      </Suspense>
    );
  }

  // All other pages use AdminLayout
  return (
    <AdminLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Dashboard */}
          <Route path="/dashboard" element={<WelcomePage />} />

          {/* Welcome */}
          <Route path="/welcome" element={<WelcomePage />} />

          {/* Courses */}
          <Route path="/courses" element={<CourseList />} />
          <Route path="/add/course" element={<AddCourse />} />
          <Route path="/edit/course/:id" element={<CourseEdit />} />

          {/* Branches */}
          <Route path="/branches" element={<BranchList />} />
          <Route path="/add/branch" element={<AddBranch />} />
          <Route path="/edit/branch/:id" element={<BranchEdit />} />

          {/* Subjects */}
          <Route path="/subjects" element={<SubjectList />} />
          <Route path="/add/subject" element={<AddSubject />} />
          <Route path="/edit/subject/:id" element={<SubjectEdit />} />

          {/* Subject Mapping */}
          <Route path="/subjectsmap" element={<SubjectMappingList />} />
          <Route path="/add/subjectmapping" element={<AddSubjectMapping />} />
          <Route
            path="/edit/subjectMapping/:id"
            element={<EditSubjectMapping />}
          />

          {/* Faculty */}
          <Route path="/faculties" element={<FacultyList />} />
          <Route path="/add/faculty" element={<AddFaculty />} />
          <Route path="/edit/faculty/:id" element={<FacultyEdit />} />
          <Route path="/faculty/profile/:id" element={<FacultyProfile />} />

          {/* Faculty Mapping */}
          <Route path="/facultymapping" element={<FacultyMappingList />} />
          <Route path="/add/facultymapping" element={<AddFacultyMapping />} />
          <Route
            path="/edit/facultymapping/:id"
            element={<EditFacultyMapping />}
          />

          {/* Students */}
          <Route path="/students" element={<StudentList />} />
          <Route path="/add/student" element={<AddStudent />} />
          <Route path="/edit/student/:id" element={<StudentEdit />} />
          <Route path="/student/profile/:id" element={<StudentProfile />} />
          <Route path="/my-profile" element={<MyProfile />}></Route>
          <Route
            path="/student/academic/history"
            element={<StudentAcademicHistory />}
          ></Route>
          <Route path="/edit-profile" element={<EditMyProfile />} />
          <Route path="/my-dues" element={<StudentFeeDues />}></Route>
          {/* TimeSlots */}
          <Route path="/timeslots" element={<TimeSlotList />} />
          <Route path="/add/timeslots" element={<AddTimeSlot />} />
          <Route path="/edit/timeslot/:id" element={<EditTimeSlot />} />

          {/* Attendance */}
          <Route path="/getstudents" element={<GetStudentForm />} />
          <Route path="/studentsattendance" element={<StudentsAttendance />} />
          <Route path="/viewattendance" element={<ViewAttendance />} />
          <Route
            path="/edit/attendance/:facultyMapId/:SingletimeSlot/:selectedDate"
            element={<EditAttendance />}
          />
          <Route path="/register" element={<AttendanceRegister />} />
          <Route path="/eregister" element={<Eregister />} />
          <Route path="/attendancesummary" element={<AttendanceSummary />} />
          <Route path="/student/attendance" element={<MyAttendance />} />
          <Route
            path="/attendance-register"
            element={<AttendanceRegisterForm />}
          />
          <Route
            path="/attendance-register/view"
            element={<AttendanceRegisterView />}
          />
          <Route
            path="/total-attendance-report"
            element={<TotalAttendanceRegister />}
          />
          <Route path="/total-attendance" element={<TotalAttendanceForm />} />

          {/* Placement */}
          <Route
            path="/add-placementcoordinator"
            element={<AddPlacementCoordinator />}
          />
          <Route
            path="/placmentcoordinatorlist"
            element={<PlacementCoordinatorList />}
          />
          <Route
            path="/add-placementinfo"
            element={<AddPlacementInformation />}
          />
          <Route
            path="/company-list"
            element={<CompanyListForPlacement />}
          ></Route>
          {/*acccountant*/}
          <Route path="/upload/dues" element={<AcccountantFeeUpload />}></Route>
        </Routes>
      </Suspense>
    </AdminLayout>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
