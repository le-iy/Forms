
window.PandoraQuizzes.register({
  id: "IT0049-M04-S02",
  subject: "IT0049",
  module: 4,
  assessmentGroup: "assessment-2",
  title: "Summative Assessment 2",
  kind: "summative",
  version: 1,
  description: "50-item assessment covering CodeIgniter 4 CRUD, validation, file uploads, sessions, authentication, logout, access control, and secure form processing. Original score: 50/50.",
  createdAt: "2026-11-28T19:39:00+08:00",
  showOnHome: true,
  questions: [
    {
      id: "q1",
      type: "true_false",
      question: "old() helps preserve submitted values when a form is redisplayed after validation failure.",
      correctAnswer: true,
      explanation: "CodeIgniter's old() helper retrieves previously submitted form values, allowing users to correct validation errors without retyping everything. It is commonly used after redirect()->back()->withInput(), which makes submitted values available on the next request.",
      reference: "IT0049 — CodeIgniter 4 Forms and Validation; Form Helper"
    },
    {
      id: "q2",
      type: "multiple_choice",
      question: "Which form attribute is required when a CodeIgniter page must upload a file?",
      options: [
        "autocomplete=\"off\"",
        "enctype=\"multipart/form-data\"",
        "method=\"GET\"",
        "target=\"_blank\""
      ],
      correctAnswer: 1,
      explanation: "The enctype=\"multipart/form-data\" attribute tells the browser to encode form fields and uploaded file contents as multipart data. File uploads normally use POST. Without multipart encoding, the server will not receive the file using the expected upload mechanism.",
      reference: "IT0049 — File Uploads; CodeIgniter 4 Uploaded Files"
    },
    {
      id: "q3",
      type: "multiple_choice",
      question: "A team wants every protected controller method to repeat the same session-check code. What is a better long-term approach?",
      options: [
        "Use GET links for logout only.",
        "Remove authentication entirely.",
        "Use a reusable check, filter, or shared helper pattern.",
        "Store login code in each view."
      ],
      correctAnswer: 2,
      explanation: "Centralizing authentication checks in a filter or reusable component avoids duplicating session-validation logic across controllers. A CodeIgniter filter can execute before protected routes, allowing unauthorized requests to be rejected or redirected consistently. This also makes future security changes easier to maintain.",
      reference: "IT0049 — Authentication and Access Control; CodeIgniter 4 Filters"
    },
    {
      id: "q4",
      type: "true_false",
      question: "File type and file size restrictions help reduce unsafe upload behavior.",
      correctAnswer: true,
      explanation: "Restricting upload size and allowed file types helps prevent oversized files and unexpected content from being accepted. For images, applications can check upload validity, size, MIME type, and other relevant properties. File validation should be combined with safe storage and generated filenames.",
      reference: "IT0049 — Secure File Uploads; CodeIgniter 4 File Validation"
    },
    {
      id: "q5",
      type: "multiple_choice",
      question: "Which line moves an uploaded file object named $file into the public uploads folder using a generated name?",
      options: [
        "$file->saveAsRoute($newName);",
        "$file->move(FCPATH . 'uploads', $newName);",
        "$file->copyToDatabase($newName);",
        "$file->render('uploads');"
      ],
      correctAnswer: 1,
      explanation: "CodeIgniter's UploadedFile move() method transfers an accepted upload into a destination directory. FCPATH points to the public front-controller directory, so FCPATH . 'uploads' identifies the public/uploads destination. The $newName variable should already hold a generated filename, commonly obtained using $file->getRandomName(). The move() method does not generate that name merely because a variable is supplied.",
      reference: "IT0049 — File Uploads; CodeIgniter 4 UploadedFile::move()"
    },
    {
      id: "q6",
      type: "multiple_choice",
      question: "A controller receives a submitted title field. Which line safely reads the posted value through CodeIgniter's request object?",
      options: [
        "$_TITLE['title'];",
        "$routes->post('title');",
        "$this->request->getPost('title');",
        "$this->view->title();"
      ],
      correctAnswer: 2,
      explanation: "The getPost('title') method retrieves the submitted POST field named title from CodeIgniter's request object. This is the framework-supported way to access POST input. The returned value still needs validation before saving and appropriate escaping when displayed; retrieving it through getPost() does not automatically make the content safe.",
      reference: "IT0049 — Forms and Controllers; CodeIgniter 4 IncomingRequest::getPost()"
    },
    {
      id: "q7",
      type: "multiple_choice",
      question: "Which approach is best when a real system should avoid permanently deleting user accounts?",
      options: [
        "Remove validation rules for delete routes.",
        "Run delete() through a GET link.",
        "Store deleted records in the view file.",
        "Use an archive or deactivation status when possible."
      ],
      correctAnswer: 3,
      explanation: "Archiving or deactivating accounts allows a system to disable access while retaining relevant records for recovery, auditing, or legitimate retention purposes. A permanent database deletion may be inappropriate when records must remain recoverable. Protected administrative actions should also use authorization checks and safe HTTP methods.",
      reference: "IT0049 — CRUD Design and Safe Account Management"
    },
    {
      id: "q8",
      type: "true_false",
      question: "Hiding a menu link is enough to secure a protected page even if the route remains accessible.",
      correctAnswer: false,
      explanation: "Hiding navigation links only changes what users see in the browser. Someone can still enter a route's URL manually or send an HTTP request directly. Protected routes require server-side authentication and authorization checks, commonly enforced through CodeIgniter filters.",
      reference: "IT0049 — Protected Routes and Access Control"
    },
    {
      id: "q9",
      type: "multiple_choice",
      question: "A protected page relies only on hiding menu links, but the route can still be opened manually. What is the main weakness?",
      options: [
        "The server-side access check is missing or incomplete.",
        "The .env file is too short.",
        "The controller has a comment.",
        "The HTML table has too many rows."
      ],
      correctAnswer: 0,
      explanation: "A route that remains accessible without checking the user's authenticated and authorized state has a server-side access-control weakness. UI visibility is not a security boundary. The application should verify permissions before returning restricted information or performing protected actions.",
      reference: "IT0049 — Authentication Filters and Server-Side Authorization"
    },
    {
      id: "q10",
      type: "multiple_choice",
      question: "Which CodeIgniter helper function is commonly placed inside a form to include CSRF protection?",
      options: [
        "csrf_token()",
        "csrf_input_only()",
        "csrf_field()",
        "protect_form()"
      ],
      correctAnswer: 2,
      explanation: "The csrf_field() helper produces a hidden form field containing the CSRF token expected by CodeIgniter's CSRF protection. When the CSRF filter is enabled, the submitted token is checked to help prevent unauthorized cross-site form submissions. Generating the field alone does not replace server-side CSRF validation.",
      reference: "IT0049 — Secure Forms; CodeIgniter 4 Cross-Site Request Forgery Protection"
    },
    {
      id: "q11",
      type: "true_false",
      question: "Logout should leave the authenticated session values untouched.",
      correctAnswer: false,
      explanation: "Logging out should invalidate the authenticated state by clearing the appropriate session values or destroying the session. Otherwise, protected routes may continue treating the user as logged in. A secure logout should also prevent previously authenticated content from remaining accessible through ordinary navigation.",
      reference: "IT0049 — Sessions, Authentication and Logout"
    },
    {
      id: "q12",
      type: "multiple_choice",
      question: "What should be saved in the database after a successful public image upload?",
      options: [
        "The user's original computer folder path.",
        "The entire binary file inside a text column.",
        "The contents of $_FILES without checking it.",
        "Only the generated filename or path needed to display the file."
      ],
      correctAnswer: 3,
      explanation: "In the course's file-based upload design, the accepted image is stored in a controlled directory, while its generated filename or relative path is saved in the database. This keeps database records lightweight and lets the application locate the image later. Storing the original user's local path or an unchecked upload payload is unnecessary and potentially unsafe.",
      reference: "IT0049 — Image Upload Storage and Database Records"
    },
    {
      id: "q13",
      type: "multiple_choice",
      question: "Which logout design is stronger?",
      options: [
        "Leave the session active and hide the logout link.",
        "Destroy the session and redirect to login with a short message.",
        "Display the dashboard again without clearing data.",
        "Store the password in flash data."
      ],
      correctAnswer: 1,
      explanation: "Destroying the session removes the stored authenticated state, preventing subsequent requests from automatically remaining logged in. Redirecting to the login page completes the logout flow, and a short confirmation message can inform the user that logout succeeded. Passwords should never be stored in flash data.",
      reference: "IT0049 — Session Destruction and Secure Logout"
    },
    {
      id: "q14",
      type: "multiple_choice",
      question: "A login page shows 'Invalid credentials' only after a failed attempt and then the message disappears. What feature most likely supports this?",
      options: [
        "Seeder classes",
        "File upload rules",
        "Flash data",
        "Route placeholders"
      ],
      correctAnswer: 2,
      explanation: "Flash data is temporary session information intended to remain available for the next request, after which it is removed. It is useful for short messages such as 'Invalid credentials' after a login redirect or 'Record saved successfully' after a form submission.",
      reference: "IT0049 — CodeIgniter 4 Sessions and Flashdata"
    },
    {
      id: "q15",
      type: "multiple_choice",
      question: "Why should access-control checks happen before displaying protected content?",
      options: [
        "To make CSS files load faster.",
        "To prevent unauthorized users from seeing restricted pages.",
        "To avoid using routes.",
        "To remove the need for HTML."
      ],
      correctAnswer: 1,
      explanation: "Authentication and authorization checks must occur before restricted content is returned. Otherwise, a user may receive confidential information even if the interface later hides it. Server-side filters and controller checks help ensure that only permitted users can access protected resources.",
      reference: "IT0049 — Authentication and Protected Content"
    },
    {
      id: "q16",
      type: "identification",
      question: "What CodeIgniter feature is used for temporary messages such as 'Login successful'?",
      correctAnswer: "flash data",
      explanation: "Flash data, also called flashdata, stores a temporary session value for use in a subsequent request. It is commonly used after redirecting users following login, logout, successful form processing, or validation failure. In CodeIgniter 4, session flashdata can be set using setFlashdata().",
      reference: "IT0049 — Sessions and Flashdata"
    },
    {
      id: "q17",
      type: "true_false",
      question: "A Model can be used by a controller to insert, update, retrieve, or delete records.",
      correctAnswer: true,
      explanation: "CodeIgniter Models provide methods for common database operations, including find(), findAll(), insert(), update(), and delete(). Controllers can call these methods after performing necessary validation and authorization. This supports separation of application logic from database operations.",
      reference: "IT0049 — CRUD and CodeIgniter 4 Models"
    },
    {
      id: "q18",
      type: "multiple_choice",
      question: "Why is a random server filename safer than using the uploaded file's original name?",
      options: [
        "It makes images larger.",
        "It removes the need for file validation.",
        "It automatically compresses the file.",
        "It reduces name collisions and avoids trusting user-supplied filenames."
      ],
      correctAnswer: 3,
      explanation: "A random filename reduces the chance that two uploads overwrite one another and avoids blindly trusting filenames supplied by clients. CodeIgniter's getRandomName() generates a name that can be passed to move(). A random name does not automatically validate, resize, or compress a file.",
      reference: "IT0049 — Safe File Uploads; CodeIgniter 4 getRandomName()"
    },
    {
      id: "q19",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nFlash data",
      options: [
        "Stores a short message for the next request",
        "Stores small user-related data across requests",
        "Verifies that a user is who they claim to be",
        "Restores previously submitted input on a redisplayed form",
        "Describes what submitted input must satisfy before saving"
      ],
      correctAnswer: 0,
      explanation: "Flash data is a temporary session value designed to be available for a subsequent request, typically after a redirect. Examples include one-time login notifications, successful-save messages, and validation notices. Unlike ordinary session data, it is not intended to persist throughout an entire login session.",
      reference: "IT0049 — Sessions and Flashdata"
    },
    {
      id: "q20",
      type: "multiple_choice",
      question: "What is the safest general description of authentication?",
      options: [
        "Confirming a user's identity before allowing access.",
        "Styling a login button.",
        "Changing all routes to POST.",
        "Rendering a database table."
      ],
      correctAnswer: 0,
      explanation: "Authentication is the process of establishing whether a user is who they claim to be, commonly through a password, passkey, or other credential. It differs from authorization, which determines what an authenticated user is allowed to access or perform.",
      reference: "IT0049 — Authentication Fundamentals"
    },
    {
      id: "q21",
      type: "multiple_choice",
      question: "Which session value would be reasonable to store after login?",
      options: [
        "The logged-in user's id or username.",
        "The user's plaintext password.",
        "The Composer executable file.",
        "The complete database dump."
      ],
      correctAnswer: 0,
      explanation: "Sessions can retain minimal information needed to recognize a signed-in user, such as a user ID or username. Plaintext passwords and entire database backups should never be stored as session values. Sensitive user records should remain in properly protected application storage.",
      reference: "IT0049 — Secure Session Management"
    },
    {
      id: "q22",
      type: "multiple_choice",
      question: "What is the main purpose of redisplaying old input after validation fails?",
      options: [
        "To let users correct mistakes without retyping every field.",
        "To bypass validation on the second submission.",
        "To delete the failed record automatically.",
        "To show the database password."
      ],
      correctAnswer: 0,
      explanation: "Restoring old input improves the user experience after validation errors. Valid fields can remain populated while the user fixes only the incorrect values. The new submission must still undergo validation. Sensitive fields such as passwords should generally not be repopulated.",
      reference: "IT0049 — Form Validation and old()"
    },
    {
      id: "q23",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nValidation rule",
      options: [
        "Stores a short message for the next request",
        "Stores small user-related data across requests",
        "Verifies that a user is who they claim to be",
        "Restores previously submitted input on a redisplayed form",
        "Describes what submitted input must satisfy before saving"
      ],
      correctAnswer: 4,
      explanation: "Validation rules define conditions that submitted information must meet before it is accepted. Examples include required, valid_email, max_length, uploaded, and max_size. In CodeIgniter, these rules help reject invalid form data before insert() or update() operations.",
      reference: "IT0049 — CodeIgniter 4 Validation Rules"
    },
    {
      id: "q24",
      type: "multiple_choice",
      question: "A developer allows any uploaded file type because only images are expected. What is the best correction?",
      options: [
        "Disable the upload form.",
        "Use file validation rules for allowed image MIME types and maximum size.",
        "Trust the original filename extension.",
        "Move every file first, then decide later."
      ],
      correctAnswer: 1,
      explanation: "An application should enforce restrictions rather than assuming users will upload only expected images. File-validation rules can require an uploaded file, restrict acceptable MIME types, and set maximum size. Validation should occur before the file is moved into permanent storage.",
      reference: "IT0049 — File Upload Validation and Security"
    },
    {
      id: "q25",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nSession",
      options: [
        "Stores a short message for the next request",
        "Stores small user-related data across requests",
        "Verifies that a user is who they claim to be",
        "Restores previously submitted input on a redisplayed form",
        "Describes what submitted input must satisfy before saving"
      ],
      correctAnswer: 1,
      explanation: "A session allows a web application to maintain a user's state across otherwise separate HTTP requests. It commonly stores a user identifier, authentication state, or other limited information needed during an active visit. Session data should not contain plaintext passwords or unnecessary sensitive records.",
      reference: "IT0049 — CodeIgniter 4 Session Library"
    },
    {
      id: "q26",
      type: "multiple_choice",
      question: "What is flash data best used for?",
      options: [
        "A message that should be available only for the next request.",
        "A database backup.",
        "A permanent user role table.",
        "Long-term password storage."
      ],
      correctAnswer: 0,
      explanation: "Flashdata is well suited to short-lived messages after a redirect, such as a successful update or failed login notification. Ordinary sessions can persist longer, while database backups and permanent roles belong in other storage mechanisms. Passwords should not be retained in flashdata.",
      reference: "IT0049 — Flashdata and Temporary Messages"
    },
    {
      id: "q27",
      type: "multiple_choice",
      question: "A user logs in successfully, but protected pages still redirect to login. What should be checked first?",
      options: [
        "Whether the expected session key is set and read consistently.",
        "Whether the public folder contains images.",
        "Whether the database table has a title column.",
        "Whether the CSS file is minified."
      ],
      correctAnswer: 0,
      explanation: "If a user passes login validation but cannot access protected routes, the application may be writing one session key and checking a different key in its authentication filter. Developers should verify that the session is set, available on subsequent requests, and interpreted consistently by protected controllers and filters.",
      reference: "IT0049 — Session-Based Authentication and Debugging"
    },
    {
      id: "q28",
      type: "true_false",
      question: "Validation should normally run after saving the submitted data.",
      correctAnswer: false,
      explanation: "Input validation should happen before database insertion or updating. Saving data first can allow invalid records to enter persistent storage. The usual flow is to receive input, validate it, handle errors if necessary, and only then perform the authorized database operation.",
      reference: "IT0049 — Form Validation and CRUD"
    },
    {
      id: "q29",
      type: "true_false",
      question: "The uploaded file's original name should always be trusted as the final server filename.",
      correctAnswer: false,
      explanation: "The uploaded filename is supplied by the client and may be unsafe, misleading, or identical to an existing file. Applications should generate controlled server filenames and validate the file before storing it. CodeIgniter's getRandomName() is commonly used for this purpose.",
      reference: "IT0049 — Secure File Handling"
    },
    {
      id: "q30",
      type: "multiple_choice",
      question: "Which validation rule set best restricts an uploaded avatar to JPG or PNG images no larger than 2 MB?",
      options: [
        "valid_email|permit_empty",
        "uploaded[avatar]|max_size[avatar,2048]|mime_in[avatar,image/jpg,image/jpeg,image/png]",
        "is_unique[avatar]",
        "required|min_length[2]"
      ],
      correctAnswer: 1,
      explanation: "The uploaded[avatar] rule requires an uploaded file under the avatar field. max_size[avatar,2048] limits its size to 2,048 KB, commonly equivalent to 2 MB in upload validation. mime_in restricts accepted MIME types to the listed JPEG and PNG types. The alternatives validate text values or uniqueness rather than file uploads. The MIME types should match the deployment's actual file-validation requirements.",
      reference: "IT0049 — File Validation; CodeIgniter 4 Rules for Files"
    },
    {
      id: "q31",
      type: "true_false",
      question: "A CodeIgniter form that uploads files must use multipart/form-data.",
      correctAnswer: true,
      explanation: "The multipart/form-data encoding is required for HTML forms that submit uploaded files through standard browser file inputs. It allows the server to receive both ordinary fields and file contents. File-upload forms normally use the POST method.",
      reference: "IT0049 — HTML File Upload Forms"
    },
    {
      id: "q32",
      type: "true_false",
      question: "A view should normally decide by itself which database record to delete.",
      correctAnswer: false,
      explanation: "A view is responsible for presenting information and collecting user input. The controller and model should handle requests to delete records, including validation, authorization, and database operations. Allowing views to decide or perform deletion directly breaks separation of concerns and weakens control over destructive actions.",
      reference: "IT0049 — MVC and CRUD Separation of Concerns"
    },
    {
      id: "q33",
      type: "multiple_choice",
      question: "Why should passwords be verified using a password-checking function rather than comparing plain text?",
      options: [
        "It turns sessions into database tables.",
        "Plain text comparison is slower in every case.",
        "Secure verification works with hashed passwords instead of exposing raw passwords.",
        "It removes the need for login forms."
      ],
      correctAnswer: 2,
      explanation: "Passwords should be stored as secure password hashes rather than plaintext. PHP's password_verify() can compare a submitted password against a stored hash without requiring the original password to be saved. This protects passwords if database contents are exposed. Password hashing does not eliminate the need for login forms or other authentication safeguards.",
      reference: "IT0049 — Password Hashing and Authentication; PHP password_verify()"
    },
    {
      id: "q34",
      type: "true_false",
      question: "Flash data is intended to last permanently until manually deleted from the database.",
      correctAnswer: false,
      explanation: "Flashdata is temporary session information intended for the next request, after which it is removed under the framework's flashdata lifecycle. It is not intended as permanent database storage. Persistent records must be stored through appropriate application storage.",
      reference: "IT0049 — Session Flashdata"
    },
    {
      id: "q35",
      type: "multiple_choice",
      question: "Which CodeIgniter UploadedFile method generates a safer unique filename before moving the file?",
      options: [
        "makeSafe()",
        "newFilename()",
        "escapeName()",
        "getRandomName()"
      ],
      correctAnswer: 3,
      explanation: "The getRandomName() method creates a randomized filename for an uploaded file. Developers can then supply that filename to move() so the upload uses a controlled name on the server. The file should still be checked for upload errors, allowed content types, and size.",
      reference: "IT0049 — CodeIgniter UploadedFile::getRandomName()"
    },
    {
      id: "q36",
      type: "multiple_choice",
      question: "A student saves uploaded avatars before checking file type and size. What is the main risk?",
      options: [
        "The database cannot store filenames.",
        "The controller will always skip routing.",
        "The browser will not display HTML.",
        "Unsafe or unexpected files may already be stored before rejection."
      ],
      correctAnswer: 3,
      explanation: "Moving uploads into storage before validating them can allow unexpected files, oversized content, or potentially dangerous content to reach the server. Validation should occur first, followed by controlled filename generation and storage. Rejecting a file after it is already saved can leave unnecessary security exposure.",
      reference: "IT0049 — Secure File Upload Processing"
    },
    {
      id: "q37",
      type: "true_false",
      question: "A protected page should verify the user's authenticated state before showing restricted content.",
      correctAnswer: true,
      explanation: "Authentication checks should take place before protected information is returned. In CodeIgniter, filters can enforce these requirements across specified routes, preventing direct URL access by unauthenticated users. Additional authorization checks may be needed for role-specific content.",
      reference: "IT0049 — Authentication Filters and Protected Routes"
    },
    {
      id: "q38",
      type: "true_false",
      question: "Deleting records through a normal GET link is a safe default for production systems.",
      correctAnswer: false,
      explanation: "GET requests are intended to retrieve resources without causing destructive side effects. A deletion operation should normally use an appropriate state-changing HTTP method with authentication, authorization, CSRF protection where relevant, and confirmation when needed. Ordinary GET links can be followed unintentionally or by automated agents.",
      reference: "IT0049 — Safe CRUD Routing and HTTP Methods"
    },
    {
      id: "q39",
      type: "multiple_choice",
      question: "What is the primary purpose of a session in a web application?",
      options: [
        "To store small user-related data across multiple requests.",
        "To create routes automatically.",
        "To permanently replace the database.",
        "To write CSS rules into views."
      ],
      correctAnswer: 0,
      explanation: "HTTP requests are ordinarily stateless, meaning one request does not inherently remember another. Sessions provide a mechanism for maintaining limited user-related information across requests, such as a logged-in user identifier. Sessions do not replace database storage, application routing, or stylesheets.",
      reference: "IT0049 — CodeIgniter Sessions and State Management"
    },
    {
      id: "q40",
      type: "multiple_choice",
      question: "A developer stores the full password hash and user role in session after login. What should be evaluated?",
      options: [
        "Whether only necessary, non-sensitive session data is stored.",
        "Whether the public folder should store controllers.",
        "Whether views can run without controllers.",
        "Whether sessions can replace all database queries."
      ],
      correctAnswer: 0,
      explanation: "Session contents should be minimized to what the application actually needs. A user ID and carefully managed authentication state are common choices. Retaining password hashes in sessions unnecessarily expands exposure if a session is compromised. Roles may be stored when justified, but the system must consider privilege changes and avoid relying on stale authorization data.",
      reference: "IT0049 — Session Security and Data Minimization"
    },
    {
      id: "q41",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nAuthentication",
      options: [
        "Stores a short message for the next request",
        "Stores small user-related data across requests",
        "Verifies that a user is who they claim to be",
        "Restores previously submitted input on a redisplayed form",
        "Describes what submitted input must satisfy before saving"
      ],
      correctAnswer: 2,
      explanation: "Authentication verifies a claimed identity using appropriate evidence, such as a password, passkey, or another authentication factor. After successful verification, the application can create an authenticated session. Authentication is distinct from authorization, which determines what the user can access.",
      reference: "IT0049 — Authentication and Session-Based Login"
    },
    {
      id: "q42",
      type: "identification",
      question: "What term refers to the process of verifying a user's identity?",
      correctAnswer: "authentication",
      explanation: "Authentication is the process of verifying that a user is who they claim to be. It commonly precedes access to restricted pages or functions. Authorization is a separate step that determines permitted actions after the identity has been established.",
      reference: "IT0049 — Authentication Fundamentals"
    },
    {
      id: "q43",
      type: "multiple_choice",
      question: "Why should validation run before insert() or update() in a CodeIgniter controller?",
      options: [
        "It makes the view load before the controller.",
        "It removes the need for routes.",
        "It prevents invalid or unsafe input from being saved.",
        "It automatically creates the database table."
      ],
      correctAnswer: 2,
      explanation: "Validation checks whether the submitted values meet rules before they are inserted into or updated in the database. This reduces the likelihood of saving missing, malformed, or otherwise unacceptable data. Validation should be combined with appropriate authorization and database constraints.",
      reference: "IT0049 — CodeIgniter Validation and CRUD"
    },
    {
      id: "q44",
      type: "multiple_choice",
      question: "What is a common reason to redirect after processing login?",
      options: [
        "It disables validation.",
        "It changes the PHP version.",
        "It prevents the same form submission from being repeated by browser refresh.",
        "It deletes the controller."
      ],
      correctAnswer: 2,
      explanation: "Redirecting after processing a POST request implements the Post/Redirect/Get pattern. The browser subsequently displays a GET page, reducing the chance of repeating the same POST when the user refreshes. This approach is useful after login and many form submissions.",
      reference: "IT0049 — Login Flow and Post/Redirect/Get"
    },
    {
      id: "q45",
      type: "multiple_choice",
      question: "What is the main purpose of logout?",
      options: [
        "To insert a database row.",
        "To change the public folder.",
        "To remove the user's authenticated session state.",
        "To create a new user record."
      ],
      correctAnswer: 2,
      explanation: "Logout ends the user's authenticated state so protected routes no longer treat the session as signed in. An implementation can clear authentication session keys or destroy the session. It should not require creating a user record or changing the application directory.",
      reference: "IT0049 — Secure Logout and Session Invalidation"
    },
    {
      id: "q46",
      type: "identification",
      question: "What CodeIgniter constant points to the public front-controller path, often used when saving files under public/uploads?",
      correctAnswer: "FCPATH",
      explanation: "FCPATH is a CodeIgniter directory constant representing the location of the front controller, commonly the public directory. A developer can construct a target path such as FCPATH . 'uploads/' when the application needs to save publicly served files. Security restrictions are important because files in the public directory may be directly accessible.",
      reference: "IT0049 — CodeIgniter Directory Constants and File Uploads"
    },
    {
      id: "q47",
      type: "multiple_choice",
      question: "Why should a Delete action normally be submitted using POST rather than a normal GET link?",
      options: [
        "Destructive actions should not be triggered by simple page visits or crawlers.",
        "GET cannot open pages.",
        "POST is required for all routes.",
        "GET routes cannot use controllers."
      ],
      correctAnswer: 0,
      explanation: "A GET request should generally be safe to repeat without changing application data. If deletion is triggered by visiting a link, crawlers, prefetching, or accidental navigation could delete records. A POST-based submission is safer than a plain GET link, particularly when combined with CSRF protection, authentication, and authorization. Dedicated DELETE requests may also be used.",
      reference: "IT0049 — HTTP Methods, CSRF and Safe Delete Operations"
    },
    {
      id: "q48",
      type: "multiple_choice",
      question: "What does validation_show_error('title') display in a CodeIgniter view?",
      options: [
        "The controller class name.",
        "The validation message for the title field.",
        "The current route name.",
        "The uploaded file size."
      ],
      correctAnswer: 1,
      explanation: "The validation_show_error('title') helper retrieves the relevant validation error message for the input field named title, allowing the View to explain what needs correction. It does not report the controller's name, the route, or file size unless that information is specifically part of a validation message.",
      reference: "IT0049 — CodeIgniter Form Validation and Error Display"
    },
    {
      id: "q49",
      type: "identification",
      question: "What acronym refers to Create, Read, Update, and Delete operations?",
      correctAnswer: "CRUD",
      explanation: "CRUD stands for Create, Read, Update, and Delete. These are the four fundamental operations applied to stored application records. They commonly correspond to adding new data, viewing records, editing existing data, and deleting records.",
      reference: "IT0049 — CRUD Fundamentals"
    },
    {
      id: "q50",
      type: "multiple_choice",
      display: "dropdown",
      question: "Matching type. Match the term with the correct description.\n\nold()",
      options: [
        "Stores a short message for the next request",
        "Stores small user-related data across requests",
        "Verifies that a user is who they claim to be",
        "Restores previously submitted input on a redisplayed form",
        "Describes what submitted input must satisfy before saving"
      ],
      correctAnswer: 3,
      explanation: "The old() helper returns a previously submitted form value so that a user can correct validation errors without entering the entire form again. It is commonly combined with input preservation across redirects. It differs from flashdata, which is typically used for short-lived status messages.",
      reference: "IT0049 — CodeIgniter Form Helper: old()"
    }
  ]
});
